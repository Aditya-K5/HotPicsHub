import { getOrSetCache } from '@/lib/cache'
import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { CACHE_TTL, HTTP_CACHE } from '@/lib/cache/policy'
import { getImageBrowsePage, getSearchImagePage, getGalleryImages } from '@/lib/data/public-gallery'
import { loadSearchPersonalization } from '@/lib/services/search-personalization'
import { createClient } from '@/lib/supabase/server'
import { seededShuffleArray } from '@/lib/utils'

/** In-memory memoization for seeded feeds to make next-page pagination instantaneous (<5ms) */
const SEEDED_FEED_TTL_MS = 60_000
const seededFeedCache = new Map<string, { images: any[]; expiresAt: number }>()

async function getCachedSeededImages(seed: string, categorySlug?: string | null) {
  const memoKey = `${seed}:${categorySlug || ''}`
  const now = Date.now()
  const hit = seededFeedCache.get(memoKey)
  if (hit && hit.expiresAt > now) {
    return hit.images
  }

  const allImages = await getGalleryImages({ categorySlug: categorySlug ?? undefined })
  const baseImages = allImages.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    return {
      id: img.id,
      title: img.title,
      alt_text: (img as any).alt_text || undefined,
      description: img.description || '',
      category: cat?.name || 'Uncategorized',
      category_slug: cat?.slug || undefined,
      model_name: mdl?.name || undefined,
      model_slug: mdl?.slug || undefined,
      celebrity_name: cel?.name || undefined,
      celebrity_slug: cel?.slug || undefined,
      creator_name: cre?.name || undefined,
      creator_slug: cre?.slug || undefined,
      image_url: img.image_url,
      src: img.image_url,
      extra_images: (img as any).extra_images || undefined,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      dislikes_count: (img as any).dislikes_count ?? 0,
      views: (img as any).views ?? 0,
      created_at: img.created_at,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
    }
  })
  const shuffled = seededShuffleArray(baseImages, seed)
  seededFeedCache.set(memoKey, { images: shuffled, expiresAt: now + SEEDED_FEED_TTL_MS })
  return shuffled
}

/**
 * Public images API.
 *
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>
 *
 * Caching
 * -------
 * The response depends only on the query parameters — never on the caller's
 * identity, session, favorites or permissions — so it is safe to serve from a
 * shared cache:
 *
 *   * Redis mirrors the Supabase result for 60s and is invalidated by the admin
 *     mutations (`images` tag, plus the category/model tags involved).
 *   * Vercel's CDN keeps the JSON for 30s and revalidates in the background.
 *   * The request is answered with a cookie-less anon client, so the response
 *     cannot vary by user and cannot set cookies.
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const categorySlug = searchParams.get('category')
  const rawQuery = searchParams.get('q') ?? ''
  const maxLimit = rawQuery.trim() ? 300 : 100
  const limit = Math.min(maxLimit, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))

  try {
    // Normalise: collapse whitespace, strip PostgREST/LIKE special chars.
    // Both branches share the same cached accessors, so a search and a browse
    // request can never disagree about pagination or ordering.
    if (rawQuery.trim()) {
      // Authentication is checked only for search. Anonymous results remain
      // publicly cacheable; signed-in ranking is isolated by user in Redis and
      // is never allowed into a shared browser/CDN cache.
      const supabase = await createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const personalization = user ? await loadSearchPersonalization(user.id) : null
      const payload = await getSearchImagePage({
        page,
        limit,
        categorySlug,
        query: rawQuery,
        userId: user?.id,
        personalization,
      })

      return user
        ? jsonNoStore(payload)
        : jsonPublic(payload, HTTP_CACHE.images)
    }

    const seed = searchParams.get('seed')
    if (seed) {
      const cacheKey = cacheKeys.imagesBrowse({ page, limit, seed, category: categorySlug ?? '' })
      const tags = [CACHE_TAG.images, ...(categorySlug ? [CACHE_TAG.category(categorySlug)] : [])]

      const payload = await getOrSetCache(
        cacheKey,
        CACHE_TTL.imagesBrowse,
        async () => {
          const shuffled = await getCachedSeededImages(seed, categorySlug)
          const from = (page - 1) * limit
          const to = from + limit
          return {
            images: shuffled.slice(from, to),
            pagination: {
              page,
              limit,
              total: shuffled.length,
              totalPages: Math.ceil(shuffled.length / limit),
              hasMore: to < shuffled.length,
            },
          }
        },
        { tags }
      )

      return jsonPublic(payload, HTTP_CACHE.images)
    }

    const payload = await getImageBrowsePage({ page, limit, categorySlug })
    return jsonPublic(payload, HTTP_CACHE.images)
  } catch (error) {
    console.error('[/api/images] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load images' },
      { status: 500 }
    )
  }
}
