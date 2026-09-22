import 'server-only'

// ---------------------------------------------------------------------------
// The recommendation engine's server-side entry point.
//
// Extracted from `/api/recommendations` so the same ranking path can serve two
// surfaces without drifting apart:
//   - the JSON endpoint (keyset-paginated, padded to `limit`), and
//   - the home feed's server component, which needs the ranked ids *before*
//     first paint so the HTML itself is personalized (Step 2).
//
// `rankUserFeed` returns `null` whenever there is no usable ranking signal
// (anonymous caller, cold-start user, empty profile, RPC failure, Redis/DB
// hiccup) and each caller decides what its own surface shows instead: trending
// for the API, the organic feed for the page.
// ---------------------------------------------------------------------------

import { getOrSetCache } from '@/lib/cache'
import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { CACHE_TTL } from '@/lib/cache/policy'
import { diversifyFeed } from '@/lib/recommendation/diversity'
import type {
  FormattedRecommendation,
  RecommendationProfile,
  ScoredImage,
} from '@/lib/recommendation/types'
import { createAdminClient } from '@/lib/supabase/server'

/** How many minutes before a profile is considered stale */
const PROFILE_STALE_MINUTES = 30
/** Minimum events before we attempt personalization (spec §7: even 1 interaction helps) */
const MIN_EVENTS_FOR_PERSONALIZATION = 1
/** Cursor must be a valid UUID — anything else is ignored */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
/** Surface label for this path (constrained by recommendation_impressions.surface) */
const SURFACE_FOR_YOU = 'for_you'
/** Extra candidates fetched so the diversity re-ranker has room to work */
const DIVERSITY_OVERFETCH = 10

type AdminClient = Awaited<ReturnType<typeof createAdminClient>>

export interface RankedFeedPage {
  images: FormattedRecommendation[]
  hasMore: boolean
  /** Keyset cursor: the last ranked image id of this page (null when exhausted). */
  nextCursor: string | null
}

export interface RankUserFeedOptions {
  limit: number
  /** Keyset cursor: the last image id of the previous page. */
  cursor?: string | null
  /**
   * Fill a short ranked page with trending images. The JSON endpoint pads so it
   * always returns `limit` items; the home page does not need it, because the
   * organic feed it merges into already contains every published image.
   */
  padWithTrending?: boolean
  /** Record the served positions in `recommendation_impressions` (spec §8). */
  logImpressions?: boolean
}

/** Row shape returned by the `rank_candidates` RPC. */
interface RankCandidateRow {
  image_id: string
  final_score: number
  category_id: string | null
  model_id: string | null
  title: string | null
  image_url: string
  width: number | null
  height: number | null
  category_name: string | null
  category_slug: string | null
  model_name_out: string | null
  model_slug: string | null
  favorites_count: number | null
}

/** Nested `category:categories(...)` / `model:models(...)` join shapes. */
interface NamedRef {
  name: string | null
  slug: string | null
}

/** Row shape of the trending fallback / padding query. */
interface TrendingImageRow {
  id: string
  title: string | null
  alt_text: string | null
  image_url: string
  width: number | null
  height: number | null
  favorites_count: number | null
  category: NamedRef | NamedRef[] | null
  model: NamedRef | NamedRef[] | null
}

/** Ignore anything that is not a well-formed image id. */
export function normalizeCursor(cursor: string | null | undefined): string | null {
  return cursor && UUID_RE.test(cursor) ? cursor : null
}

function firstRef(ref: NamedRef | NamedRef[] | null): NamedRef | null {
  return Array.isArray(ref) ? (ref[0] ?? null) : ref
}

/** Aspect ratio bucket used by the masonry grid. */
function ratioFor(width: number | null, height: number | null): string {
  return (width ?? 1) >= (height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]'
}

function formatScoredImage(img: ScoredImage): FormattedRecommendation {
  return {
    id: img.image_id,
    title: img.title ?? '',
    category: img.category_name ?? 'Uncategorized',
    category_slug: img.category_slug ?? undefined,
    model_name: img.model_name_out ?? undefined,
    model_slug: img.model_slug ?? undefined,
    src: img.image_url,
    ratio: ratioFor(img.width, img.height),
    width: img.width ?? undefined,
    height: img.height ?? undefined,
    favorites_count: img.favorites_count ?? 0,
  }
}

function toScoredImage(row: RankCandidateRow): ScoredImage {
  return {
    image_id: row.image_id,
    final_score: row.final_score,
    category_id: row.category_id,
    model_id: row.model_id,
    title: row.title ?? '',
    image_url: row.image_url,
    width: row.width,
    height: row.height,
    category_name: row.category_name,
    category_slug: row.category_slug,
    model_name_out: row.model_name_out,
    model_slug: row.model_slug,
    favorites_count: row.favorites_count ?? 0,
  }
}

function toFormattedTrending(row: TrendingImageRow): FormattedRecommendation {
  const category = firstRef(row.category)
  const model = firstRef(row.model)
  return {
    id: row.id,
    title: row.title ?? '',
    category: category?.name ?? 'Uncategorized',
    category_slug: category?.slug ?? undefined,
    model_name: model?.name ?? undefined,
    model_slug: model?.slug ?? undefined,
    src: row.image_url,
    ratio: ratioFor(row.width, row.height),
    alt_text: row.alt_text ?? undefined,
    width: row.width ?? undefined,
    height: row.height ?? undefined,
    favorites_count: row.favorites_count ?? 0,
  }
}

// ---------------------------------------------------------------------------
// Trending (cold-start fallback and page padding)
// ---------------------------------------------------------------------------

/**
 * Most-favorited published images — the documented cold-start fallback (§7).
 *
 * `excludeIds` lets the padding path skip images already served on the page.
 * Never throws: an unavailable database degrades to an empty list.
 */
export async function fetchTrendingImages(
  limit: number,
  excludeIds: Set<string> = new Set(),
  adminClient?: AdminClient
): Promise<FormattedRecommendation[]> {
  if (limit <= 0) return []

  // Canonical trending feed is cached in Redis to absorb anonymous traffic
  if (excludeIds.size === 0) {
    return getOrSetCache(
      cacheKeys.trendingImages(limit),
      CACHE_TTL.trendingImages,
      () => fetchTrendingFromDb(limit, excludeIds, adminClient),
      { tags: [CACHE_TAG.images] }
    )
  }

  return fetchTrendingFromDb(limit, excludeIds, adminClient)
}

async function fetchTrendingFromDb(
  limit: number,
  excludeIds: Set<string> = new Set(),
  adminClient?: AdminClient
): Promise<FormattedRecommendation[]> {
  try {
    const client = adminClient ?? (await createAdminClient())
    const { data } = await client
      .from('images')
      .select(
        'id, title, alt_text, image_url, width, height, favorites_count, category:categories(name, slug), model:models(name, slug)'
      )
      .eq('is_published', true)
      .order('favorites_count', { ascending: false })
      .limit(limit + excludeIds.size)

    const images: FormattedRecommendation[] = []
    for (const row of (data ?? []) as TrendingImageRow[]) {
      if (images.length >= limit) break
      if (excludeIds.has(row.id)) continue
      images.push(toFormattedTrending(row))
    }
    return images
  } catch {
    return []
  }
}

/**
 * Record what was served, in rank order (spec §8, best effort).
 *
 * `position` is the rank position, not the rendered one: the rendered position
 * depends on each surface's own interleave cadence.
 */
async function recordImpressions(
  adminClient: AdminClient,
  userId: string,
  images: FormattedRecommendation[]
): Promise<void> {
  if (images.length === 0) return
  try {
    await adminClient.from('recommendation_impressions').insert(
      images.map((img, i) => ({
        user_id: userId,
        image_id: img.id,
        surface: SURFACE_FOR_YOU,
        position: i,
      }))
    )
  } catch (err) {
    console.warn('[recommendation] impression logging failed:', err)
  }
}

// ---------------------------------------------------------------------------
// Ranking
// ---------------------------------------------------------------------------

/**
 * Rank one page of a user's feed.
 *
 * Pipeline (unchanged from the JSON endpoint, now shared by every surface):
 *   1. cold-start gate — no events at all → `null`
 *   2. lazy profile refresh when the cached profile is stale or missing
 *   3. `rank_candidates` RPC, over-fetched so diversity has room to re-rank
 *   4. rule-based diversity re-ranking
 *   5. optional trending padding, optional impression logging
 *
 * @returns the ranked page, or `null` when no ranked signal is available
 */
export async function rankUserFeed(
  userId: string,
  options: RankUserFeedOptions
): Promise<RankedFeedPage | null> {
  const { limit, cursor = null, padWithTrending = false, logImpressions = false } = options
  if (limit <= 0) return null

  try {
    const adminClient = await createAdminClient()

    // ── Cold-start gate (spec §7) ────────────────────────────────────
    // 0 interactions → no ranked signal at all; the caller shows its default.
    const { count: eventCount } = await adminClient
      .from('user_events')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)

    if ((eventCount ?? 0) < MIN_EVENTS_FOR_PERSONALIZATION) return null

    // ── Refresh the profile when stale or missing ────────────────────
    const { data: profileRow } = await adminClient
      .from('profiles')
      .select('profile_updated_at, recommendation_profile')
      .eq('id', userId)
      .single()

    const profileAge = profileRow?.profile_updated_at
      ? (Date.now() - new Date(profileRow.profile_updated_at).getTime()) / 60_000
      : Infinity

    const profile = (profileRow?.recommendation_profile ?? {}) as RecommendationProfile

    if (profileAge > PROFILE_STALE_MINUTES || !profile.categories) {
      await adminClient.rpc('rebuild_user_profile', { p_user_id: userId })

      const { data: freshRow } = await adminClient
        .from('profiles')
        .select('recommendation_profile')
        .eq('id', userId)
        .single()

      Object.assign(profile, freshRow?.recommendation_profile ?? {})
    }

    // ── Ranked candidates (keyset paginated) ─────────────────────────
    const { data: ranked, error: rankError } = await adminClient.rpc('rank_candidates', {
      p_user_id: userId,
      p_cursor: cursor,
      p_limit: limit + DIVERSITY_OVERFETCH,
    })

    if (rankError || !ranked || ranked.length === 0) {
      console.error('[recommendation] rank error:', rankError)
      return null
    }

    // ── Diversity re-ranking ─────────────────────────────────────────
    const exploredCategories = new Set(Object.keys(profile.categories ?? {}))
    const diversified = diversifyFeed(
      (ranked as RankCandidateRow[]).map(toScoredImage),
      exploredCategories
    )

    const page = diversified.slice(0, limit)
    const hasMore = diversified.length > limit
    const images = page.map(formatScoredImage)

    // The cursor tracks the last *ranked* image, so padding can never move it.
    const nextCursor = hasMore ? images[images.length - 1].id : null

    if (padWithTrending && images.length < limit) {
      const seen = new Set(images.map((img) => img.id))
      images.push(...(await fetchTrendingImages(limit - images.length, seen, adminClient)))
    }

    if (logImpressions) await recordImpressions(adminClient, userId, images)

    return { images, hasMore, nextCursor }
  } catch (err) {
    console.error('[recommendation] rankUserFeed failed:', err)
    return null
  }
}

// ---------------------------------------------------------------------------
// Server-component entry point (Step 2: personalized first paint)
// ---------------------------------------------------------------------------

/**
 * Ranked first page for a server-rendered feed.
 *
 * Unlike the JSON endpoint this runs on the render path, so the result is
 * parked in Redis for `CACHE_TTL.personalizedFeed` seconds under a per-user
 * key: navigating back to the feed, refreshing, or re-rendering does not re-run
 * candidate generation + ranking. The key is user-scoped and never shared, and
 * it carries the `images` tag so an upload/delete/publish flip drops it along
 * with the public lists.
 *
 * Impressions are recorded when the ranking is (re)computed — once per cache
 * window rather than once per render — so the SSR surface adds no write to
 * every page view.
 *
 * @returns the ranked images, or `null` when the user has no usable signal
 */
export async function getPersonalizedFirstPage(
  userId: string,
  limit: number
): Promise<FormattedRecommendation[] | null> {
  try {
    const page = await getOrSetCache(
      cacheKeys.personalizedFeed(userId, limit),
      CACHE_TTL.personalizedFeed,
      () => rankUserFeed(userId, { limit, logImpressions: true }),
      { tags: [CACHE_TAG.images] }
    )
    return page && page.images.length > 0 ? page.images : null
  } catch (err) {
    console.error('[recommendation] personalized first page failed:', err)
    return null
  }
}
