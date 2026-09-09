import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * Public images API.
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 */
export async function GET(request: Request) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))
  const category = searchParams.get('category')
  const query = searchParams.get('q')?.trim()

  const from = (page - 1) * limit
  const to = from + limit - 1

  // The tags join is fetched internally for search scoring only — it is
  // stripped from the response in formatImage() below.
  const buildBaseQuery = () => {
    let query = supabase
      .from('images')
      .select(
        `
        id,
        title,
        description,
        image_url,
        cloudinary_public_id,
        width,
        height,
        category_id,
        creator_id,
        is_published,
        created_at,
        updated_at,
        category:categories (id, name, slug),
        tags:image_tags (tag:tags (id, name, slug))
      `,
        { count: 'exact' }
      )
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (category) {
      query = query.eq('category.slug', category)
    }

    return query
  }

  // Strip characters that have meaning in PostgREST's `or=(...)` filter
  // syntax — otherwise a search term containing them breaks the query.
  const sanitizedQuery = query?.replace(/[(),]/g, ' ').trim() || ''

  if (sanitizedQuery) {
    // Ranked search across title, description and hidden search tags.
    // Text matches and tag matches are queried separately (PostgREST does
    // not support multi-level embedded filters inside an or=() tree) and
    // merged here. Tags are used for matching/scoring server-side only and
    // never included in the response.
    const like = `%${sanitizedQuery}%`

    const [textRes, tagRes] = await Promise.all([
      buildBaseQuery().or(`title.ilike.${like},description.ilike.${like}`),
      supabase.from('tags').select('id').ilike('name', like),
    ])

    if (textRes.error) {
      return NextResponse.json({ error: textRes.error.message }, { status: 500 })
    }
    if (tagRes.error) {
      return NextResponse.json({ error: tagRes.error.message }, { status: 500 })
    }

    const tagIds = (tagRes.data || []).map((row: any) => row.id)
    let tagMatches: any[] = []
    if (tagIds.length > 0) {
      // Single-level embedded filter — safe for the or-free query param syntax
      const { data, error } = await buildBaseQuery().in('image_tags.tag_id', tagIds)
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }
      tagMatches = data || []
    }

    // Merge (dedupe by id — an image can match both text and tags)
    const byId = new Map<string, any>()
    for (const img of [...(textRes.data || []), ...tagMatches]) {
      if (!byId.has(img.id)) byId.set(img.id, img)
    }

    const q = sanitizedQuery.toLowerCase()

    // Rank: 1. exact title  2. partial title  3. exact tag  4. partial tag
    //       5. description  6. category (kept for backwards compatibility)
    const scored = Array.from(byId.values()).map((img: any) => {
      const title = (img.title || '').toLowerCase()
      const description = (img.description || '').toLowerCase()
      const categoryRow = Array.isArray(img.category) ? img.category[0] : img.category
      const categoryName = (categoryRow?.name || '').toLowerCase()
      const tagNames = (img.tags || [])
        .map((row: any) => (row?.tag?.name || '').toLowerCase())
        .filter(Boolean)

      let score = 0
      if (title === q) score = 100
      else if (title.includes(q)) score = 80
      else if (tagNames.includes(q)) score = 60
      else if (tagNames.some((t: string) => t.includes(q))) score = 40
      else if (description.includes(q)) score = 20
      else if (categoryName.includes(q)) score = 10

      return { img, score }
    })

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return new Date(b.img.created_at).getTime() - new Date(a.img.created_at).getTime()
    })

    const total = scored.length
    const paged = scored.slice(from, from + limit)

    return NextResponse.json({
      images: paged.map(({ img }) => formatImage(img)),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  }

  const { data: images, error, count } = await buildBaseQuery().range(from, to)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({
    images: (images || []).map((img: any) => formatImage(img)),
    pagination: {
      page,
      limit,
      total: count || 0,
      totalPages: Math.ceil((count || 0) / limit),
    },
  })
}

/**
 * Format a row for the public API. The tags join (used internally for search
 * scoring) is deliberately omitted so hidden search tags are never exposed.
 */
function formatImage(img: any) {
  // Supabase returns the joined category either as an object or a single-element array
  const category = Array.isArray(img.category) ? img.category[0] : img.category
  return {
    id: img.id,
    title: img.title,
    description: img.description,
    image_url: img.image_url,
    cloudinary_public_id: img.cloudinary_public_id,
    width: img.width,
    height: img.height,
    category: category?.name || 'Uncategorized',
    category_slug: category?.slug,
    ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    created_at: img.created_at,
  }
}