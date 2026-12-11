import { getOrSetCache } from '@/lib/cache'
import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { CACHE_TTL, HTTP_CACHE } from '@/lib/cache/policy'
import { getImageBrowsePage, getSearchImagePage, getGalleryImages } from '@/lib/data/public-gallery'
import { loadSearchPersonalization } from '@/lib/services/search-personalization'
import { createClient, hasSupabaseAuthCookie } from '@/lib/supabase/server'
import { seededShuffleArray } from '@/lib/utils'

interface SeededGalleryItem {
  id: string
  title: string
  alt_text?: string
  description: string
  category: string
  category_slug?: string
  model_name?: string
  model_slug?: string
  celebrity_name?: string
  celebrity_slug?: string
  creator_name?: string
  creator_slug?: string
  image_url: string
  src: string
  extra_images?: string[]
  ratio: 'aspect-[4/3]' | 'aspect-[3/4]'
  favorites_count: number
  dislikes_count: number
  views: number
  created_at: string
  width?: number
  height?: number
}

/** In-memory memoization for seeded feeds to make next-page pagination instantaneous (<5ms) */
const SEEDED_FEED_TTL_MS = 60_000
const seededFeedCache = new Map<string, { images: SeededGalleryItem[]; expiresAt: number }>()

async function getCachedSeededImages(
  seed: string,
  categorySlug?: string | null
): Promise<SeededGalleryItem[]> {
  const memoKey = `${seed}:${categorySlug || ''}`
  const now = Date.now()
  const hit = seededFeedCache.get(memoKey)
  if (hit && hit.expiresAt > now) {
    return hit.images
  }

  const allImages = await getGalleryImages({ categorySlug: categorySlug ?? undefined })
  const baseImages: SeededGalleryItem[] = allImages.map((img) => {
    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const cel = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const cre = Array.isArray(img.creator) ? img.creator[0] : img.creator
    const record = img as typeof img & {
      alt_text?: string | null
      extra_images?: string[] | null
      dislikes_count?: number | null
      views?: number | null
    }
    return {
      id: img.id,
      title: img.title,
      alt_text: record.alt_text || undefined,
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
      extra_images: record.extra_images || undefined,
      ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: img.favorites_count ?? 0,
      dislikes_count: record.dislikes_count ?? 0,
      views: record.views ?? 0,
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
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>&section=<pornstar|bollywood|creators>&model=<slug>&celebrity=<slug>&creator=<slug>
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const categorySlug = searchParams.get('category')
  const rawQuery = searchParams.get('q') ?? ''
  const maxLimit = rawQuery.trim() ? 300 : 100
  const limit = Math.min(maxLimit, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))

  const section = (searchParams.get('section') || '').trim().toLowerCase()
  const modelSlug = (searchParams.get('model') || '').trim().toLowerCase()
  const celebritySlug = (searchParams.get('celebrity') || '').trim().toLowerCase()
  const creatorSlug = (searchParams.get('creator') || '').trim().toLowerCase()
  const hasDiscoveryFilter = Boolean(section || modelSlug || celebritySlug || creatorSlug)

  try {
    if (rawQuery.trim()) {
      let user = null
      if (await hasSupabaseAuthCookie()) {
        const supabase = await createClient()
        const { data } = await supabase.auth.getUser()
        user = data.user
      }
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
    if (seed || hasDiscoveryFilter) {
      const effectiveSeed = seed || 'landing-feed'
      const cacheKey = cacheKeys.imagesBrowse({
        page,
        limit,
        seed: effectiveSeed,
        category: categorySlug ?? '',
        section,
        model: modelSlug,
        celebrity: celebritySlug,
        creator: creatorSlug,
      })
      const tags = [CACHE_TAG.images, ...(categorySlug ? [CACHE_TAG.category(categorySlug)] : [])]

      const payload = await getOrSetCache(
        cacheKey,
        CACHE_TTL.imagesBrowse,
        async () => {
          const shuffled = await getCachedSeededImages(effectiveSeed, categorySlug)
          const filtered = hasDiscoveryFilter
            ? shuffled.filter((img) => {
                if (modelSlug) return (img.model_slug || '').toLowerCase() === modelSlug
                if (celebritySlug) return (img.celebrity_slug || '').toLowerCase() === celebritySlug
                if (creatorSlug) return (img.creator_slug || '').toLowerCase() === creatorSlug
                if (section === 'pornstar') return Boolean(img.model_slug)
                if (section === 'bollywood') return Boolean(img.celebrity_slug)
                if (section === 'creators') return Boolean(img.creator_slug)
                return true
              })
            : shuffled

          const from = (page - 1) * limit
          const to = from + limit
          return {
            images: filtered.slice(from, to),
            pagination: {
              page,
              limit,
              total: filtered.length,
              totalPages: Math.ceil(filtered.length / limit),
              hasMore: to < filtered.length,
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
