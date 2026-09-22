import { createHash } from 'node:crypto'

// ---------------------------------------------------------------------------
// Centralised cache keys, namespaces and invalidation tags (phases 8, 15, 16).
//
// Every Redis key the application writes is built here. Nothing else should
// concatenate cache keys by hand.
//
// Layout:  gallery:v1:<domain>:<subject>[:<qualifiers>]
//
// The `v1` segment is a namespace version: if the cached payload shape changes
// in a way that is not backwards compatible, bump it (v1 → v2) and the old
// entries simply become unreachable instead of having to be cleaned up.
// ---------------------------------------------------------------------------

export const CACHE_NAMESPACE = 'gallery:v1'

/**
 * Coarse invalidation tags. A cached entry can carry more than one; deleting a
 * tag deletes every key that registered under it.
 */
export const CACHE_TAG = {
  /** Models list + individual model detail pages. */
  models: 'models',
  /** Celebrities list + individual celebrity detail pages. */
  celebrities: 'celebrities',
  /** Creators list + individual creator detail pages. */
  creators: 'creators',
  /** Categories list (sidebar and the categories landing page). */
  categories: 'categories',
  /** Tags list and tag detail pages. */
  tags: 'tags',
  /** Any image list — image payloads embed category/model names and counts. */
  images: 'images',
  /** Related-image ("More like this") results. */
  related: 'related',
  /** One authenticated user's cached personalized feed pages. */
  personalizedFeed: (userId: string) => `personalized-feed:${userId}`,
  /** One model's cached pages. */
  model: (slug: string) => `model:${slug}`,
  /** One celebrity's cached pages. */
  celebrity: (slug: string) => `celebrity:${slug}`,
  /** One creator's cached pages. */
  creator: (slug: string) => `creator:${slug}`,
  /** One category's cached pages. */
  category: (slug: string) => `category:${slug}`,
  /** One tag's cached pages. */
  tag: (slug: string) => `tag:${slug}`,
} as const

/** Filters that participate in a cache key. Only primitives are allowed. */
export type CacheKeyFilters = Record<string, string | number | boolean | null | undefined>

/**
 * Deterministic serialisation.
 *
 * `JSON.stringify({ a: 1, b: 2 })` and `JSON.stringify({ b: 2, a: 1 })` differ,
 * which would produce two cache entries for the same logical query. Keys are
 * therefore sorted and empty values dropped, so
 * `{ page: 1, category: 'x', sort: 'y' }` always hashes to the same digest
 * regardless of property order.
 */
export function stableStringify(filters: CacheKeyFilters): string {
  return Object.keys(filters)
    .filter((key) => {
      const value = filters[key]
      return value !== undefined && value !== null && value !== ''
    })
    .sort()
    .map((key) => `${key}=${String(filters[key])}`)
    .join('&')
}

/** Short, collision-resistant digest used to keep cache keys a sane length. */
export function hashCacheInput(input: string): string {
  return createHash('sha256').update(input).digest('hex').slice(0, 32)
}

/** Hash a filter object deterministically. */
export function hashFilters(filters: CacheKeyFilters): string {
  return hashCacheInput(stableStringify(filters))
}

export const cacheKeys = {
  /** Set of cache keys registered under one invalidation tag. */
  tagSet: (tag: string) => `${CACHE_NAMESPACE}:tagset:${tag}`,
  /** Persistent counter that namespaces search entries (phase 22). */
  searchVersion: () => `${CACHE_NAMESPACE}:search:version`,

  modelsList: () => `${CACHE_NAMESPACE}:models:list`,
  modelDetail: (slug: string) => `${CACHE_NAMESPACE}:model:detail:${slug}`,
  modelImages: (slug: string, page: number, limit: number) =>
    `${CACHE_NAMESPACE}:model:${slug}:images:page:${page}:limit:${limit}`,

  celebritiesList: () => `${CACHE_NAMESPACE}:celebrities:list`,
  celebrityDetail: (slug: string) => `${CACHE_NAMESPACE}:celebrity:detail:${slug}`,
  celebrityImages: (slug: string, page: number, limit: number) =>
    `${CACHE_NAMESPACE}:celebrity:${slug}:images:page:${page}:limit:${limit}`,

  creatorsList: () => `${CACHE_NAMESPACE}:creators:list`,
  creatorDetail: (slug: string) => `${CACHE_NAMESPACE}:creator:detail:${slug}`,
  creatorImages: (slug: string, page: number, limit: number) =>
    `${CACHE_NAMESPACE}:creator:${slug}:images:page:${page}:limit:${limit}`,

  categoriesList: () => `${CACHE_NAMESPACE}:categories:list`,
  categoriesWithCounts: () => `${CACHE_NAMESPACE}:categories:counts`,
  categoryDetail: (slug: string) => `${CACHE_NAMESPACE}:category:detail:${slug}`,
  categorySeo: (slug: string) => `${CACHE_NAMESPACE}:category:seo:${slug}`,

  tagsList: () => `${CACHE_NAMESPACE}:tags:list`,
  tagDetail: (slug: string) => `${CACHE_NAMESPACE}:tag:detail:${slug}`,
  imagesForTag: (tagId: string) => `${CACHE_NAMESPACE}:images:tag:${tagId}`,

  imagesHome: () => `${CACHE_NAMESPACE}:images:home`,
  /** Total published image count — the size of one full unscoped feed. */
  imagesPublishedCount: () => `${CACHE_NAMESPACE}:images:published:count`,
  imagesForModel: (modelId: string) => `${CACHE_NAMESPACE}:images:model:${modelId}`,
  imagesForCelebrity: (celebrityId: string) => `${CACHE_NAMESPACE}:images:celebrity:${celebrityId}`,
  imagesForCreator: (creatorId: string) => `${CACHE_NAMESPACE}:images:creator:${creatorId}`,
  imagesForCategory: (categoryId: string) =>
    `${CACHE_NAMESPACE}:images:category:${categoryId}`,
  imagesBrowse: (filters: CacheKeyFilters) =>
    `${CACHE_NAMESPACE}:images:browse:${hashFilters(filters)}`,
  /** One user's ranked feed page — per-user key, never shared across visitors. */
  personalizedFeed: (userId: string, limit: number) =>
    `${CACHE_NAMESPACE}:feed:user:${userId}:limit:${limit}`,

  searchImages: (version: number, filters: CacheKeyFilters) =>
    `${CACHE_NAMESPACE}:search:v${version}:images:${hashFilters(filters)}`,
  /** Caller-specific search ordering. User id scopes the entry; query is hashed. */
  personalizedSearchImages: (version: number, userId: string, filters: CacheKeyFilters) =>
    `${CACHE_NAMESPACE}:search:v${version}:user:${userId}:images:${hashFilters(filters)}`,
  searchSuggestions: (version: number, normalizedQuery: string) =>
    `${CACHE_NAMESPACE}:search:v${version}:suggestions:${normalizedQuery}`,

  relatedImages: (imageId: string, limit: number) =>
    `${CACHE_NAMESPACE}:related:${imageId}:limit:${limit}`,

  /** Most popular / favorited images cold-start feed. */
  trendingImages: (limit: number) =>
    `${CACHE_NAMESPACE}:images:trending:limit:${limit}`,
} as const

// ---------------------------------------------------------------------------
// Invalidation rules (phase 14).
//
// These helpers are deliberately pure so the exact invalidation contract can be
// unit tested without Redis. They answer two questions:
//   * which tags must be dropped?
//   * does the search namespace need a version bump?
// ---------------------------------------------------------------------------

export interface ImageChangeContext {
  /** Slugs of every category touched by the change (old AND new). */
  categorySlugs?: Array<string | null | undefined>
  /** Slugs of every model touched by the change (old AND new). */
  modelSlugs?: Array<string | null | undefined>
  /** Slugs of every celebrity touched by the change (old AND new). */
  celebritySlugs?: Array<string | null | undefined>
  /** Slugs of every creator touched by the change (old AND new). */
  creatorSlugs?: Array<string | null | undefined>
  /**
   * The image similarity graph changed (image created, deleted, recategorised
   * or re-assigned to another model) — related-image results are affected.
   */
  relatedChanged?: boolean
  /**
   * Title / description / tags changed — search results and suggestions may
   * differ, so the search namespace is version-bumped.
   */
  searchChanged?: boolean
}

function compactSlugs(slugs?: Array<string | null | undefined>): string[] {
  return (slugs ?? []).filter(
    (slug): slug is string => typeof slug === 'string' && slug.trim().length > 0
  )
}

/**
 * Tags to drop after any image mutation.
 *
 * Image list payloads embed the category and model *names*, so a rename has to
 * invalidate the image lists too — hence the always-present `images` tag.
 */
export function imageChangeTags(context: ImageChangeContext): string[] {
  const tags = new Set<string>([CACHE_TAG.images])
  if (context.relatedChanged) tags.add(CACHE_TAG.related)
  for (const slug of compactSlugs(context.categorySlugs)) {
    tags.add(CACHE_TAG.category(slug))
  }
  for (const slug of compactSlugs(context.modelSlugs)) {
    tags.add(CACHE_TAG.model(slug))
  }
  for (const slug of compactSlugs(context.celebritySlugs)) {
    tags.add(CACHE_TAG.celebrity(slug))
  }
  for (const slug of compactSlugs(context.creatorSlugs)) {
    tags.add(CACHE_TAG.creator(slug))
  }
  return [...tags]
}

export function shouldBumpSearchVersion(context: ImageChangeContext): boolean {
  return context.searchChanged === true
}

/** Tags to drop after a model mutation. */
export function modelChangeTags(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean } = {}
): string[] {
  const tags = new Set<string>([CACHE_TAG.models, CACHE_TAG.images])
  if (options.relatedChanged) tags.add(CACHE_TAG.related)
  for (const slug of compactSlugs(slugs)) tags.add(CACHE_TAG.model(slug))
  return [...tags]
}

/** Tags to drop after a celebrity mutation. */
export function celebrityChangeTags(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean } = {}
): string[] {
  const tags = new Set<string>([CACHE_TAG.celebrities, CACHE_TAG.images])
  if (options.relatedChanged) tags.add(CACHE_TAG.related)
  for (const slug of compactSlugs(slugs)) tags.add(CACHE_TAG.celebrity(slug))
  return [...tags]
}

/** Tags to drop after a creator mutation. */
export function creatorChangeTags(
  slugs: Array<string | null | undefined>,
  options: { relatedChanged?: boolean } = {}
): string[] {
  const tags = new Set<string>([CACHE_TAG.creators, CACHE_TAG.images])
  if (options.relatedChanged) tags.add(CACHE_TAG.related)
  for (const slug of compactSlugs(slugs)) tags.add(CACHE_TAG.creator(slug))
  return [...tags]
}

/** Tags to drop after a category mutation. */
export function categoryChangeTags(slugs: Array<string | null | undefined>): string[] {
  const tags = new Set<string>([CACHE_TAG.categories, CACHE_TAG.images])
  for (const slug of compactSlugs(slugs)) tags.add(CACHE_TAG.category(slug))
  return [...tags]
}

/** Tags to drop after a tag/taxonomy mutation (tags feed search only). */
export function taxonomyChangeTags(): string[] {
  return [CACHE_TAG.categories, CACHE_TAG.images]
}
