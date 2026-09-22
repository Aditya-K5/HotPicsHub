# API & Mutation Patterns

## 1. Route Handlers (`app/api/*`)
Route handlers handle standard HTTP requests. They are used for public feeds, bulk operations, streaming responses, and external cron tasks.

### Standard Public Read Handler
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getCachedPublicFeed } from '@/lib/data/public-gallery'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const cursor = searchParams.get('cursor')
    const limit = Math.min(parseInt(searchParams.get('limit') || '20', 10), 50)
    const category = searchParams.get('category') || undefined

    const data = await getCachedPublicFeed({ cursor, limit, category })

    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
      }
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve media feed' },
      { status: 500 }
    )
  }
}
```

---

## 2. Server Actions (`lib/actions/*`)
Server Actions manage interactive state changes initiated from UI components (like toggling favorites, editing metadata, or single-file uploads).

### Server Action Template
```typescript
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidateTag } from 'next/cache'

export async function toggleFavoriteAction(imageId: string) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Authentication required' }
  }

  const { data, error } = await supabase.rpc('toggle_favorite', {
    p_user_id: user.id,
    p_image_id: imageId
  })

  if (error) {
    return { success: false, error: error.message }
  }

  // Invalidate cache
  revalidateTag(`image-${imageId}`)
  return { success: true, isFavorited: data }
}
```

---

## 3. Compensating Rollback Pattern (Media Pipeline)
Because image upload operations bridge two distinct external systems (Cloudinary storage and Supabase PostgreSQL), any failure in the database step MUST trigger a compensating cleanup in the media storage service to avoid ghost assets:

```typescript
// 1. Upload asset to Cloudinary
const uploadResult = await cloudinary.uploader.upload(fileData, {
  folder: 'gallery/uploads',
  resource_type: 'image'
})

// 2. Insert record into Supabase
const { data: image, error: dbError } = await supabaseAdmin
  .from('images')
  .insert({
    title,
    cloudinary_public_id: uploadResult.public_id,
    secure_url: uploadResult.secure_url,
    width: uploadResult.width,
    height: uploadResult.height,
    format: uploadResult.format,
    is_published: true
  })
  .select()
  .single()

if (dbError) {
  // COMPENSATING ROLLBACK: Destroy the uploaded asset if DB write fails
  await cloudinary.uploader.destroy(uploadResult.public_id)
  throw new Error(`Database insert failed: ${dbError.message}`)
}
```

---

## 4. Keyset / Cursor Pagination Pattern
Avoid `OFFSET / LIMIT` pagination on large gallery collections. Deep offsets cause linear performance degradation in PostgreSQL:

- **Cursor Structure**: Base64-encoded tuple of `(created_at, id)`:
```typescript
interface PageCursor {
  createdAt: string
  id: string
}
```
- **Query Predicate**:
```sql
WHERE is_published = true
  AND (created_at, id) < (cursor_created_at, cursor_id)
ORDER BY created_at DESC, id DESC
LIMIT :limit;
```
