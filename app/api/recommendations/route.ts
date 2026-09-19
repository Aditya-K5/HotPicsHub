import { createClient, createAdminClient } from '@/lib/supabase/server'
import { jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'
import { diversifyFeed } from '@/lib/recommendation/diversity'
import type { ScoredImage, FormattedRecommendation, RecommendationProfile } from '@/lib/recommendation/types'

/** How many minutes before a profile is considered stale */
const PROFILE_STALE_MINUTES = 30
/** Minimum events before we attempt personalization (spec §7: even 1 interaction helps) */
const MIN_EVENTS_FOR_PERSONALIZATION = 1
/** Cursor must be a valid UUID — anything else is ignored */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * GET /api/recommendations?cursor=<image_id>&limit=<n>
 *
 * Returns personalized image recommendations for the authenticated user.
 * Uses keyset (cursor) pagination — the cursor is the last image_id of the
 * previous page, guaranteeing no duplicates across pages.
 * Falls back to trending images for anonymous users or users without
 * enough engagement history (cold-start), and pads sparse personalized
 * results with trending images.
 */
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const url = new URL(request.url)
    const limit = Math.min(
      Math.max(1, parseInt(url.searchParams.get('limit') ?? '30', 10) || 30),
      60
    )
    const cursorParam = url.searchParams.get('cursor')
    const cursor = cursorParam && UUID_RE.test(cursorParam) ? cursorParam : null

    // ── Anonymous user → trending fallback ───────────────────────────
    if (!user) {
      return trendingFallback(limit)
    }

    const adminClient = await createAdminClient()

    // ── Cold-start check (spec §7) ───────────────────────────────────
    // 0 interactions → pure trending. ≥1 interaction → personalized feed
    // (padded with trending when the candidate pool is too small).
    const { count: eventCount } = await adminClient
      .from('user_events')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)

    if ((eventCount ?? 0) < MIN_EVENTS_FOR_PERSONALIZATION) {
      return trendingFallback(limit)
    }

    // ── Refresh profile if stale ─────────────────────────────────────
    const { data: profileRow } = await adminClient
      .from('profiles')
      .select('profile_updated_at, recommendation_profile')
      .eq('id', user.id)
      .single()

    const profileAge = profileRow?.profile_updated_at
      ? (Date.now() - new Date(profileRow.profile_updated_at).getTime()) / 60_000
      : Infinity

    const profile = (profileRow?.recommendation_profile ?? {}) as RecommendationProfile

    if (profileAge > PROFILE_STALE_MINUTES || !profile.categories) {
      // Rebuild the profile (lazy refresh)
      await adminClient.rpc('rebuild_user_profile', { p_user_id: user.id })

      // Re-read the freshly built profile
      const { data: freshRow } = await adminClient
        .from('profiles')
        .select('recommendation_profile')
        .eq('id', user.id)
        .single()

      Object.assign(profile, freshRow?.recommendation_profile ?? {})
    }

    // ── Get ranked candidates from the RPC (keyset paginated) ────────
    const { data: ranked, error: rankError } = await adminClient
      .rpc('rank_candidates', {
        p_user_id: user.id,
        p_cursor: cursor,
        p_limit: limit + 10, // fetch extra for diversity re-ranking
      })

    if (rankError || !ranked || ranked.length === 0) {
      console.error('[/api/recommendations] rank error:', rankError)
      return trendingFallback(limit)
    }

    // ── Apply diversity re-ranking ───────────────────────────────────
    const exploredCategories = new Set(Object.keys(profile.categories ?? {}))
    const scoredImages: ScoredImage[] = ranked.map((r: any) => ({
      image_id: r.image_id,
      final_score: r.final_score,
      category_id: r.category_id,
      model_id: r.model_id,
      title: r.title,
      image_url: r.image_url,
      width: r.width,
      height: r.height,
      category_name: r.category_name,
      category_slug: r.category_slug,
      model_name_out: r.model_name_out,
      model_slug: r.model_slug,
      favorites_count: r.favorites_count,
    }))

    const diversified = diversifyFeed(scoredImages, exploredCategories)
    const page = diversified.slice(0, limit)
    const hasMore = diversified.length > limit

    // ── Format for the client ────────────────────────────────────────
    const images: FormattedRecommendation[] = page.map(formatScoredImage)

    // ── Pad sparse personalized results with trending (spec §7) ──────
    // Users with few interactions produce a small candidate pool; fill the
    // rest of the page with trending images they haven't been shown.
    if (images.length < limit) {
      const seen = new Set(images.map((img) => img.id))
      const padding = await trendingPad(adminClient, limit - images.length, seen)
      images.push(...padding)
    }

    // ── Log impressions for quality metrics (spec §8, best-effort) ───
    try {
      await adminClient.from('recommendation_impressions').insert(
        images.map((img, i) => ({
          user_id: user.id,
          image_id: img.id,
          surface: 'for_you',
          position: i,
        }))
      )
    } catch (impErr) {
      console.warn('[/api/recommendations] impression logging failed:', impErr)
    }

    const nextCursor = hasMore ? page[page.length - 1].image_id : null

    // Personalised output: never cached anywhere (see header note above)
    return jsonNoStore({ images, nextCursor, hasMore })
  } catch (err: any) {
    console.error('[/api/recommendations] unexpected error:', err)
    return trendingFallback(30)
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatScoredImage(img: ScoredImage): FormattedRecommendation {
  return {
    id: img.image_id,
    title: img.title ?? '',
    category: img.category_name ?? 'Uncategorized',
    category_slug: img.category_slug ?? undefined,
    model_name: img.model_name_out ?? undefined,
    model_slug: img.model_slug ?? undefined,
    src: img.image_url,
    ratio:
      (img.width ?? 1) >= (img.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    width: img.width ?? undefined,
    height: img.height ?? undefined,
    favorites_count: img.favorites_count ?? 0,
  }
}

/**
 * Fetch trending images to pad a sparse personalized page (spec §7).
 * Excludes images already shown on the current page.
 */
async function trendingPad(
  adminClient: Awaited<ReturnType<typeof createAdminClient>>,
  count: number,
  excludeIds: Set<string>
): Promise<FormattedRecommendation[]> {
  if (count <= 0) return []
  try {
    const { data: trending } = await adminClient
      .from('images')
      .select(
        'id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .order('favorites_count', { ascending: false })
      .limit(count + excludeIds.size)

    const padding: FormattedRecommendation[] = []
    for (const img of trending ?? []) {
      if (padding.length >= count) break
      if (excludeIds.has(img.id)) continue
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      padding.push({
        id: img.id,
        title: img.title ?? '',
        category: cat?.name ?? 'Uncategorized',
        category_slug: cat?.slug ?? undefined,
        model_name: mdl?.name ?? undefined,
        model_slug: mdl?.slug ?? undefined,
        src: img.image_url,
        ratio:
          (img.width ?? 1) >= (img.height ?? 1)
            ? 'aspect-[4/3]'
            : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
      })
    }
    return padding
  } catch {
    return []
  }
}

async function trendingFallback(limit: number) {
  try {
    const adminClient = await createAdminClient()

    const { data: trending } = await adminClient
      .from('images')
      .select('id, title, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)')
      .eq('is_published', true)
      .order('favorites_count', { ascending: false })
      .limit(limit)

    const images: FormattedRecommendation[] = (trending ?? []).map((img: any) => {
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
        ratio:
          (img.width ?? 1) >= (img.height ?? 1)
            ? 'aspect-[4/3]'
            : 'aspect-[3/4]',
        width: img.width ?? undefined,
        height: img.height ?? undefined,
        favorites_count: img.favorites_count ?? 0,
      }
    })

    return jsonNoStore({ images, nextCursor: null, hasMore: false })
  } catch {
    return jsonNoStore({ images: [], nextCursor: null, hasMore: false })
  }
}
