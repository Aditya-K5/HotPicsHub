# Caching Strategy & Guidelines

## 1. Multi-Tier Caching Architecture
The system uses a tiered caching strategy to maximize throughput and minimize database queries:

```
[ Browser Cache ] 
      ↓
[ Edge / CDN Cache ] (Cache-Control headers: s-maxage=60, stale-while-revalidate=300)
      ↓
[ Upstash Redis ] (Sub-millisecond Server-Side Cache-Aside)
      ↓
[ Supabase PostgreSQL ] (Source of Truth)
```

---

## 2. Server-Side Cache-Aside with Upstash Redis
Public read queries check Redis before querying PostgreSQL:

```typescript
import 'server-only'
import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

export async function getWithCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = await redis.get<T>(key)
  if (cached !== null) {
    return cached
  }

  const fresh = await fetcher()
  if (fresh !== null && fresh !== undefined) {
    await redis.set(key, fresh, { ex: ttlSeconds })
  }
  return fresh
}
```

---

## 3. Versioned Cache Keys
All Redis keys use a prefix and schema version identifier to enable instant schema invalidation without clearing the entire cache database:

| Data Type | Key Format | Default TTL |
| :--- | :--- | :--- |
| **Public Feed Page** | `v1:feed:{category}:{cursor}:{limit}` | 60 seconds |
| **Model Metadata** | `v1:model:{slug}` | 1 hour |
| **Category List** | `v1:categories:all` | 1 day |
| **Search Autocomplete** | `v1:suggest:{normalizedQuery}` | 10 minutes |

---

## 4. Invalidation & Mutation Rules
Whenever an image is uploaded, edited, or deleted, corresponding caches must be invalidated:

1. **Delete Redis keys**:
   ```typescript
   await redis.del(`v1:feed:*`) // or specific keys
   ```
2. **Next.js Cache Tags**:
   ```typescript
   revalidateTag('public-feed')
   revalidateTag(`image-${imageId}`)
   ```

---

## 5. Caching Rules
- **Rule 1**: NEVER cache user-specific authentication tokens, user profiles, or personal favorite status in public Redis keys.
- **Rule 2**: NEVER expose Upstash Redis REST tokens to the client.
- **Rule 3**: Always set an explicit TTL (`ex`) on every Redis `SET` operation to prevent orphan key accumulation.
