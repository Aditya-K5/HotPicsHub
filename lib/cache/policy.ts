// ---------------------------------------------------------------------------
// Cache policy: TTLs + HTTP response caching (phases 3, 4, 5, 10, 15).
//
// One place to read "how long is X allowed to be stale", so the Redis TTLs and
// the HTTP `Cache-Control` headers stay in sync and are easy to review.
//
// Cloudinary keeps owning image bytes/CDN delivery — nothing here caches image
// binaries.
// ---------------------------------------------------------------------------

/** Redis entry lifetimes, in seconds. */
export const CACHE_TTL = {
  /** Models change rarely (phase 3: 5-15 min). */
  modelsList: 600,
  modelDetail: 600,
  /** Categories change rarely (phase 3: 5-15 min). */
  categories: 600,
  /** Tags change rarely */
  tagsList: 600,
  tagDetail: 600,
  /** New images can be uploaded at any time (phase 3: 30-120 s). */
  imagesList: 60,
  imagesBrowse: 60,
  searchImages: 60,
  /** Per-user search ordering; short enough to absorb preference changes quickly. */
  personalizedSearchImages: 60,
  /** Suggestions are cheap but typed constantly (phase 3: 30-60 s). */
  searchSuggestions: 60,
  /** Related images are stable for a while (phase 3: 5 min). */
  relatedImages: 300,
  /** Trending / popular images cold-start feed (5 min). */
  trendingImages: 300,
  /**
   * One user's ranked first page (server-side personalization).
   *
   * Deliberately short: the entry only has to absorb repeat renders (back
   * navigation, refresh) so candidate generation + ranking do not run on the
   * render path. A minute-old order is invisible, and the key is per user and
   * never shared — it never reaches a CDN or another visitor.
   */
  personalizedFeed: 60,
} as const

/**
 * Tag sets exist only to make invalidation cheap. They are refreshed on every
 * write and can safely outlive the entries they point at (deleting an expired
 * key is a no-op).
 */
export const CACHE_TAG_SET_TTL = 3600

/**
 * Search results are keyed by a bump-able version number instead of by tag
 * deletion (phase 22). The version is memoised in-process for a few seconds so
 * the hot path does not pay for an extra round trip; the trade-off is that a
 * version bump can take up to this long to be observed by an already-warm
 * instance.
 */
export const SEARCH_VERSION_MEMO_MS = 3_000

/**
 * Upstash REST accepts roughly 1 MB per request. Refuse to cache anything
 * larger so a growing gallery degrades into "query Supabase directly" instead
 * of failing (phase 21: never cache an enormous unbounded result set).
 */
export const MAX_CACHE_VALUE_BYTES = 512 * 1024

/** Tag-set keys pointing at more keys than this are compressed defensively. */
export const MAX_TAG_SET_MEMBERS = 500

export interface HttpCachePolicy {
  sMaxAge: number
  staleWhileRevalidate: number
}

/**
 * HTTP caching for genuinely public GET endpoints (phase 4).
 * `s-maxage` is what Vercel's CDN honours; the browser keeps revalidating.
 */
export const HTTP_CACHE = {
  models: { sMaxAge: 60, staleWhileRevalidate: 300 },
  modelDetail: { sMaxAge: 60, staleWhileRevalidate: 300 },
  images: { sMaxAge: 30, staleWhileRevalidate: 60 },
  searchSuggestions: { sMaxAge: 30, staleWhileRevalidate: 120 },
} as const

/**
 * Anything that depends on the caller's identity, session, favorites or admin
 * rights must never reach a shared cache (phases 5, 12, 13, 22).
 */
export const PRIVATE_NO_STORE = 'private, no-store'

export function buildPublicCacheControl(policy: HttpCachePolicy): string {
  return [
    'public',
    `s-maxage=${policy.sMaxAge}`,
    `stale-while-revalidate=${policy.staleWhileRevalidate}`,
  ].join(', ')
}
