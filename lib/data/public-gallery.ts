import 'server-only'
import { unstable_cache } from 'next/cache'

import { getOrSetCache, getSearchVersion } from '@/lib/cache'
import { cacheKeys, CACHE_TAG, type CacheKeyFilters } from '@/lib/cache/keys'
import { CACHE_TTL } from '@/lib/cache/policy'
import { normalizeSearchTerm } from '@/lib/normalize'
import type { FormattedRecommendation } from '@/lib/recommendation/types'
import type { RecommendationProfile } from '@/lib/recommendation/types'
import type { GalleryImage } from '@/components/explore-app'
import * as queries from '@/lib/data/gallery-queries'

// ---------------------------------------------------------------------------
// Redis-backed public reads (phases 10, 12, 21, 23).
//
// Supabase stays the source of truth; Redis only mirrors what it is asked for.
// Every entry carries the tags needed to invalidate it from an admin mutation,
// every entry has a TTL, and nothing user-specific is ever cached here.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Models (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getModelsWithCounts(): Promise<queries.ModelListItem[]> {
  return getOrSetCache(
    cacheKeys.modelsList(),
    CACHE_TTL.modelsList,
    () => queries.fetchModelsWithCounts(),
    { tags: [CACHE_TAG.models] }
  )
}

export function getModelDetail(slug: string): Promise<queries.ModelDetailItem | null> {
  return getOrSetCache(
    cacheKeys.modelDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchModelBySlug(slug),
    { tags: [CACHE_TAG.models] }
  )
}

export function getModelImagesPage(
  slug: string,
  modelId: string,
  page: number,
  limit: number
): Promise<queries.PaginatedModelImages> {
  return getOrSetCache(
    cacheKeys.modelImages(slug, page, limit),
    CACHE_TTL.imagesBrowse,
    () => queries.fetchModelImagesPage(modelId, page, limit),
    { tags: [CACHE_TAG.model(slug), CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Celebrities (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCelebritiesWithCounts(): Promise<queries.CelebrityListItem[]> {
  return getOrSetCache(
    cacheKeys.celebritiesList(),
    CACHE_TTL.modelsList,
    () => queries.fetchCelebritiesWithCounts(),
    { tags: [CACHE_TAG.celebrities] }
  )
}

export function getCelebrityDetail(slug: string): Promise<queries.CelebrityDetailItem | null> {
  return getOrSetCache(
    cacheKeys.celebrityDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchCelebrityBySlug(slug),
    { tags: [CACHE_TAG.celebrities] }
  )
}

// ---------------------------------------------------------------------------
// Creators (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCreatorsWithCounts(): Promise<queries.CreatorListItem[]> {
  return getOrSetCache(
    cacheKeys.creatorsList(),
    CACHE_TTL.modelsList,
    () => queries.fetchPureCreatorsWithCounts(),
    { tags: [CACHE_TAG.creators] }
  )
}

export function getChannelsWithCounts(): Promise<queries.CreatorListItem[]> {
  return getOrSetCache(
    'channels:list',
    CACHE_TTL.modelsList,
    () => queries.fetchChannelsWithStats(),
    { tags: [CACHE_TAG.creators] }
  )
}

export function getCreatorDetail(slug: string): Promise<queries.CreatorDetailItem | null> {
  return getOrSetCache(
    cacheKeys.creatorDetail(slug),
    CACHE_TTL.modelDetail,
    () => queries.fetchCreatorBySlug(slug),
    { tags: [CACHE_TAG.creators] }
  )
}

export function getChannelFeaturedModels(creatorId: string): Promise<queries.ChannelFeaturedModel[]> {
  return getOrSetCache(
    `channel:featured-models:${creatorId}`,
    CACHE_TTL.modelDetail,
    () => queries.fetchChannelFeaturedModels(creatorId),
    { tags: [CACHE_TAG.creators, CACHE_TAG.models] }
  )
}

// ---------------------------------------------------------------------------
// Categories (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export function getCategoryList(): Promise<queries.CategoryListItem[]> {
  return getOrSetCache(
    cacheKeys.categoriesList(),
    CACHE_TTL.categories,
    () => queries.fetchCategoryList(),
    { tags: [CACHE_TAG.categories] }
  )
}

export function getCategoriesWithCounts(): Promise<queries.CategoryWithCounts[]> {
  return getOrSetCache(
    cacheKeys.categoriesWithCounts(),
    CACHE_TTL.categories,
    () => queries.fetchCategoriesWithCounts(),
    { tags: [CACHE_TAG.categories] }
  )
}

export function getCategoryBySlug(slug: string): Promise<queries.CategoryRef | null> {
  return getOrSetCache(
    cacheKeys.categoryDetail(slug),
    CACHE_TTL.categories,
    () => queries.fetchCategoryBySlug(slug),
    { tags: [CACHE_TAG.categories, CACHE_TAG.category(slug)] }
  )
}

export function getCategoryForSeo(slug: string): Promise<{
  name: string
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url: string | null
  last_uploaded_at?: string | null
} | null> {
  return getOrSetCache(
    cacheKeys.categorySeo(slug),
    CACHE_TTL.categories,
    () => queries.fetchCategoryForSeo(slug),
    { tags: [CACHE_TAG.categories] }
  )
}

// ---------------------------------------------------------------------------
// Tags (TTL: 10 minutes)
// ---------------------------------------------------------------------------

export const getTagsWithCounts = unstable_cache(
  (): Promise<queries.TagWithCounts[]> =>
    getOrSetCache(
      cacheKeys.tagsList(),
      CACHE_TTL.tagsList,
      () => queries.fetchTagsWithCounts(),
      { tags: [CACHE_TAG.tags] }
    ),
  ['tags-with-counts'],
  { revalidate: CACHE_TTL.tagsList, tags: [CACHE_TAG.tags] }
)

export function getTagBySlug(slug: string): Promise<queries.TagWithCounts | null> {
  return getOrSetCache(
    cacheKeys.tagDetail(slug),
    CACHE_TTL.tagDetail,
    () => queries.fetchTagBySlug(slug),
    { tags: [CACHE_TAG.tags, CACHE_TAG.tag(slug)] }
  )
}

export function getTagImages(tagId: string, tagSlug: string): Promise<queries.PublicImageRow[]> {
  return getOrSetCache(
    cacheKeys.imagesForTag(tagId),
    CACHE_TTL.imagesList,
    () => queries.fetchImagesForTag(tagId),
    { tags: [CACHE_TAG.images, CACHE_TAG.tag(tagSlug)] }
  )
}

export function getImageDetail(id: string): Promise<queries.ImageDetailData | null> {
  return getOrSetCache(
    `gallery:v1:image:detail:${id}`,
    CACHE_TTL.imagesBrowse,
    () => queries.fetchImageDetail(id),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Image lists (TTL: 60 seconds)
// ---------------------------------------------------------------------------

export interface GalleryImagesRequest {
  categoryId?: string
  modelId?: string
  celebrityId?: string
  creatorId?: string
  /** Used only to broaden invalidation, never as part of the payload. */
  categorySlug?: string
  modelSlug?: string
  celebritySlug?: string
  creatorSlug?: string
}

/**
 * The unscoped home feed, or all published images of one category/model.
 *
 * The payload is unbounded by design (the gallery renders everything), so the
 * cache store's size ceiling decides whether it can be parked in Redis: small
 * galleries get cached, a gallery that grows past the ceiling degrades to
 * querying Supabase on every request instead of failing.
 */
export function getGalleryImages(
  request: GalleryImagesRequest = {}
): Promise<queries.PublicImageRow[]> {
  const tags: string[] = [CACHE_TAG.images]
  if (request.categorySlug) tags.push(CACHE_TAG.category(request.categorySlug))
  if (request.modelSlug) tags.push(CACHE_TAG.model(request.modelSlug))
  if (request.celebritySlug) tags.push(CACHE_TAG.celebrity(request.celebritySlug))
  if (request.creatorSlug) tags.push(CACHE_TAG.creator(request.creatorSlug))

  const key = request.creatorId
    ? cacheKeys.imagesForCreator(request.creatorId)
    : request.celebrityId
      ? cacheKeys.imagesForCelebrity(request.celebrityId)
      : request.modelId
        ? cacheKeys.imagesForModel(request.modelId)
        : request.categoryId
          ? cacheKeys.imagesForCategory(request.categoryId)
          : cacheKeys.imagesHome()

  return getOrSetCache(
    key,
    CACHE_TTL.imagesList,
    () =>
      queries.fetchPublishedImages({
        categoryId: request.categoryId,
        modelId: request.modelId,
        celebrityId: request.celebrityId,
        creatorId: request.creatorId,
      }),
    { tags }
  )
}

/**
 * Total number of published images — the size of one full unscoped feed.
 *
 * Cached under the same `images` tag as the lists it describes, so an upload,
 * delete or publish flip invalidates it alongside them.
 */
export function getPublishedImageCount(): Promise<number> {
  return getOrSetCache(
    cacheKeys.imagesPublishedCount(),
    CACHE_TTL.imagesList,
    () => queries.fetchPublishedImageCount(),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Paginated public image API (TTL: 60 seconds)
// ---------------------------------------------------------------------------

export interface ImagePageRequest {
  page: number
  limit: number
  categorySlug?: string | null
}

export function getImageBrowsePage(request: ImagePageRequest): Promise<queries.PaginatedImages> {
  const filters: CacheKeyFilters = {
    page: request.page,
    limit: request.limit,
    category: request.categorySlug ?? '',
  }
  const tags: string[] = [CACHE_TAG.images]
  if (request.categorySlug) tags.push(CACHE_TAG.category(request.categorySlug))

  return getOrSetCache(
    cacheKeys.imagesBrowse(filters),
    CACHE_TTL.imagesBrowse,
    () => queries.fetchBrowseImages(request),
    { tags }
  )
}

// ---------------------------------------------------------------------------
// Search (TTL: 60 seconds, namespaced by a bump-able version)
// ---------------------------------------------------------------------------

export interface SearchPageRequest extends ImagePageRequest {
  query: string
  userId?: string | null
  personalization?: RecommendationProfile | null
}

export async function getSearchImagePage(
  request: SearchPageRequest
): Promise<queries.PaginatedImages> {
  const normalized = normalizeSearchTerm(request.query)
  if (!normalized) {
    return getImageBrowsePage(request)
  }

  const version = await getSearchVersion()
  const filters: CacheKeyFilters = {
    q: normalized,
    page: request.page,
    limit: request.limit,
    category: request.categorySlug ?? '',
  }

  const personalized = Boolean(request.userId && request.personalization)
  const key = personalized
    ? cacheKeys.personalizedSearchImages(version, request.userId!, filters)
    : cacheKeys.searchImages(version, filters)

  return getOrSetCache(
    key,
    personalized ? CACHE_TTL.personalizedSearchImages : CACHE_TTL.searchImages,
    () => queries.fetchSearchImages({
      ...request,
      query: normalized,
      personalization: request.personalization,
    }),
    { tags: [CACHE_TAG.images] }
  )
}

export async function getSearchSuggestions(term: string): Promise<string[]> {
  const normalized = normalizeSearchTerm(term)
  if (!normalized) return []

  const version = await getSearchVersion()
  return getOrSetCache(
    cacheKeys.searchSuggestions(version, normalized),
    CACHE_TTL.searchSuggestions,
    () => queries.fetchSearchSuggestions(normalized),
    { tags: [CACHE_TAG.images] }
  )
}

// ---------------------------------------------------------------------------
// Related images ("More like this") — TTL: 5 minutes
// ---------------------------------------------------------------------------

/**
 * Cache the *non-personalised* related-image result.
 *
 * `/api/images/related` ranks results with the caller's affinity, so the
 * authenticated variant must never be served from a shared cache: the fetcher
 * decides whether it is cacheable (anonymous → cache, personalised → bypass)
 * and this module stays responsible only for the key and the TTL.
 */
export function getRelatedImages(
  imageId: string,
  limit: number,
  fetcher: () => Promise<FormattedRecommendation[]>
): Promise<FormattedRecommendation[]> {
  return getOrSetCache(
    cacheKeys.relatedImages(imageId, limit),
    CACHE_TTL.relatedImages,
    fetcher,
    { tags: [CACHE_TAG.related] }
  )
}

/**
 * Standard mapper to convert PublicImageRow (from Supabase queries) into client-ready GalleryImage
 * with complete community uploader and comment counts.
 */
export function mapToGalleryImage(img: queries.PublicImageRow): GalleryImage {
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
    model_id: mdl?.id || (img as any).model_id || undefined,
    model_name: mdl?.name || undefined,
    model_slug: mdl?.slug || undefined,
    celebrity_name: cel?.name || undefined,
    celebrity_slug: cel?.slug || undefined,
    creator_name: cre?.name || undefined,
    creator_slug: cre?.slug || undefined,
    uploader_id: img.uploader?.id ?? null,
    uploader_name: img.uploader?.name ?? null,
    uploader_avatar: img.uploader?.avatar_url ?? null,
    uploader_rank_tier: img.uploader?.rank_tier ?? null,
    uploader_rank_title: img.uploader?.rank_title ?? null,
    comments_count: img.comments_count ?? 0,
    src: img.image_url,
    ratio: (img.width || 1) >= (img.height || 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    favorites_count: img.favorites_count ?? 0,
    dislikes_count: (img as any).dislikes_count ?? 0,
    views: (img as any).views ?? 0,
    created_at: img.created_at,
    width: img.width ?? undefined,
    height: img.height ?? undefined,
  }
}
