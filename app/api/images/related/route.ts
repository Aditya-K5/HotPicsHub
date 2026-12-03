import { createAdminClient, createClient, hasSupabaseAuthCookie } from '@/lib/supabase/server'
import { jsonNoStore } from '@/lib/cache/http'
import { getRelatedImages } from '@/lib/data/public-gallery'
import type {
  FormattedRecommendation,
  RelatedImage,
} from '@/lib/recommendation/types'

/**
 * GET /api/images/related?imageId=<uuid>&limit=<n>
 *
 * Returns images similar to the specified image, using server-side
 * similarity scoring (model, category, tags, aspect ratio, popularity).
 * For authenticated users, results are personalized with user affinity.
 * Falls back to a simple same-category query if the RPC is unavailable.
 *
 * Caching policy (this is the important part)
 * -------------------------------------------
 * The result is *user-specific*: the RPC receives `p_user_id` and re-ranks with
 * that user's affinity. Therefore:
 *
 *   * authenticated requests are NEVER cached — neither in Redis nor at the
 *     CDN (`private, no-store`), so user A's ordering can never be served to
 *     user B;
 *   * anonymous requests share one Redis entry (`related:<id>:limit:<n>`, 5
 *     minutes) because the anonymous ranking is identical for everyone. The
 *     HTTP response still stays private: the URL carries no identity, so the
 *     CDN could not tell an anonymous hit from an authenticated one and a
 *     signed-in user would silently lose personalisation for the TTL window.
 *     Redis already gives the cross-instance saving we wanted.
 *
 * Exposure is measured client-side when an item actually reaches the viewport;
 * returning an item from this endpoint is not treated as positive engagement.
 */

/** Raised when the result is empty so the caller does not cache a failure. */
class EmptyRelatedResult extends Error {
  constructor() {
    super('no related images')
    this.name = 'EmptyRelatedResult'
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const imageId = url.searchParams.get('imageId')
    const limit = Math.min(
      Math.max(1, parseInt(url.searchParams.get('limit') ?? '48', 10) || 48),
      100
    )

    if (!imageId) {
      return jsonNoStore({ error: 'imageId is required' }, { status: 400 })
    }

    let user = null
    if (await hasSupabaseAuthCookie()) {
      const supabase = await createClient()
      const { data } = await supabase.auth.getUser()
      user = data.user
    }

    const adminClient = await createAdminClient()

    // ── Authenticated: personalised, never cached ────────────────────
    if (user) {
      const images = await loadRelatedImages(adminClient, imageId, limit, user.id)
      return jsonNoStore({ images })
    }

    // ── Anonymous: shared Redis entry, private HTTP response ─────────
    try {
      const images = await getRelatedImages(imageId, limit, async () => {
        const images = await loadRelatedImages(adminClient, imageId, limit, null)
        if (images.length === 0) {
          // Never cache an empty result: a transient Supabase hiccup would
          // otherwise be sticky for the whole TTL window.
          throw new EmptyRelatedResult()
        }
        return images
      })
      return jsonNoStore({ images })
    } catch (error) {
      if (error instanceof EmptyRelatedResult) {
        return jsonNoStore({ images: [] })
      }
      throw error
    }
  } catch (err) {
    console.error('[/api/images/related] unexpected error:', err)
    return jsonNoStore({ images: [] })
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type AdminClient = Awaited<ReturnType<typeof createAdminClient>>

/**
 * Call the get_related_images RPC (works for both anon and authenticated) and
 * fall back to a same-category query when it is unavailable or empty.
 */
async function loadRelatedImages(
  adminClient: AdminClient,
  imageId: string,
  limit: number,
  userId: string | null
): Promise<FormattedRecommendation[]> {
  try {
    const { data: related, error } = await adminClient.rpc('get_related_images', {
      p_image_id: imageId,
      p_user_id: userId,
      p_limit: limit,
    })

    if (error) {
      console.error('[/api/images/related] RPC error:', error)
      return categoryFallback(adminClient, imageId, limit)
    }

    const rows = (related ?? []) as RelatedImage[]
    if (rows.length === 0) {
      return categoryFallback(adminClient, imageId, limit)
    }

    const images: FormattedRecommendation[] = rows.map((img) => ({
      id: img.image_id,
      title: img.title ?? '',
      category: img.category_name ?? 'Uncategorized',
      category_slug: img.category_slug ?? undefined,
      model_name: img.model_name ?? undefined,
      model_slug: img.model_slug ?? undefined,
      src: img.image_url,
      ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      favorites_count: img.favorites_count ?? 0,
      is_recommended: true,
    }))

    return images
  } catch (err) {
    console.error('[/api/images/related] unexpected error:', err)
    return []
  }
}

/**
 * Fallback: if the RPC is not available, fetch images from the same category.
 */
async function categoryFallback(
  adminClient: AdminClient,
  imageId: string,
  limit: number
): Promise<FormattedRecommendation[]> {
  try {
    // Get the anchor image's category
    const { data: anchor } = await adminClient
      .from('images')
      .select('category_id')
      .eq('id', imageId)
      .single()

    if (!anchor?.category_id) return []

    const { data: sameCategory } = await adminClient
      .from('images')
      .select(
        'id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .eq('category_id', anchor.category_id)
      .neq('id', imageId)
      .order('favorites_count', { ascending: false })
      .limit(limit)

    const rows = (sameCategory ?? []) as Array<{
      id: string
      title: string | null
      image_url: string
      width: number | null
      height: number | null
      favorites_count: number | null
      category: { name: string | null; slug: string | null } | Array<{ name: string | null; slug: string | null }> | null
      model: { name: string | null; slug: string | null } | Array<{ name: string | null; slug: string | null }> | null
    }>

    return rows.map<FormattedRecommendation>((img) => {
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      return {
        id: img.id,
        title: img.title ?? '',
        category: cat?.name ?? 'Uncategorized',
        category_slug: cat?.slug ?? undefined,
        model_name: mdl?.name ?? undefined,
        model_slug: mdl?.slug ?? undefined,
        src: img.image_url,
        ratio: (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
        is_recommended: true,
      }
    })
  } catch {
    return []
  }
}
