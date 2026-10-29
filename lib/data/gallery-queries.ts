import { normalizeSearchTerm } from '@/lib/normalize'
import {
  rankSearchDocuments,
  rankSearchSuggestions,
  type SearchSuggestionCandidate,
} from '@/lib/services/search-ranking'
import type { RecommendationProfile } from '@/lib/recommendation/types'
import { createPublicClient } from '@/lib/supabase/public'
import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js'

let adminClientInstance: SupabaseClient | null = null

function getAdminClient(): SupabaseClient | null {
  if (adminClientInstance) return adminClientInstance
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !serviceKey) return null
  try {
    adminClientInstance = createSupabaseClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
    return adminClientInstance
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// Raw Supabase reads for the public gallery (phase 20).
//
// Two rules this module keeps:
//   1. Only metadata is fetched — Cloudinary owns the image bytes, so a wide
//      `select('*')` is never used on the hot paths.
//   2. Hidden search tags are fetched for scoring inside the query that owns the
//      `image_tags` join, but they are stripped by `formatPublicImage()` and
//      never leave the server.
//
// Caching lives one layer up, in `lib/data/public-gallery.ts`.
// ---------------------------------------------------------------------------

export interface CategoryRef {
  id: string
  name: string
  slug: string
  seo_title?: string | null
  seo_description?: string | null
  last_uploaded_at?: string | null
}

export interface ModelRef {
  id: string
  name: string
  slug: string
}

export interface CelebrityRef {
  id: string
  name: string
  slug: string
}

export interface CreatorRef {
  id: string
  name: string
  slug: string
}

export type JoinedTag =
  | { id: string; name: string }
  | Array<{ id: string; name: string }>
  | null

/** Shape of the nested `image_tags (tag:tags(...))` join used for scoring. */
export interface ImageTagJunction {
  tag: JoinedTag
}

export interface PublicImageRow {
  id: string
  title: string
  alt_text?: string | null
  description: string | null
  image_url: string
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  category_id: string | null
  model_id: string | null
  celebrity_id?: string | null
  creator_id?: string | null
  content_creator_id?: string | null
  is_published: boolean
  created_at: string
  favorites_count: number
  dislikes_count?: number | null
  views?: number | null
  category: CategoryRef | CategoryRef[] | null
  model: ModelRef | ModelRef[] | null
  celebrity?: CelebrityRef | CelebrityRef[] | null
  creator?: CreatorRef | CreatorRef[] | null
  image_tags?: ImageTagJunction[] | null
  uploader?: {
    id: string
    name: string
    avatar_url: string | null
    rank_tier?: number | null
    rank_title?: string | null
  } | null
  comments_count?: number
}

export interface FormattedPublicImage {
  id: string
  title: string
  alt_text?: string | null
  description: string | null
  image_url: string
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  category: string
  category_slug?: string
  model_id: string | null
  model_name: string | null
  model_slug: string | null
  celebrity_id?: string | null
  celebrity_name?: string | null
  celebrity_slug?: string | null
  creator_id?: string | null
  creator_name?: string | null
  creator_slug?: string | null
  uploader_id?: string | null
  uploader_name?: string | null
  uploader_avatar?: string | null
  uploader_rank_tier?: number | null
  uploader_rank_title?: string | null
  comments_count?: number
  ratio: string
  favorites_count: number
  dislikes_count?: number | null
  created_at: string
  views?: number | null
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedImages {
  images: FormattedPublicImage[]
  pagination: PaginationMeta
}

/** A model-page image row — the model page never needs its own model fields. */
export interface ModelPageImage {
  id: string
  title: string
  description: string | null
  image_url: string
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  category: string
  category_slug?: string
  ratio: string
  favorites_count: number
  dislikes_count?: number | null
  views?: number | null
}

export interface PaginatedModelImages {
  images: ModelPageImage[]
  pagination: PaginationMeta
}

export interface ModelListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  image_count: number
  last_uploaded_at?: string | null
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  rank_updated_at?: string | null
}

export interface ModelDetailItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  created_at: string | null
  last_uploaded_at?: string | null
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  rank_updated_at?: string | null
}

export interface CelebrityListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  image_count: number
  last_uploaded_at?: string | null
}

export interface CelebrityDetailItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  created_at: string | null
  last_uploaded_at?: string | null
}

export interface CreatorListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  image_count: number
  last_uploaded_at?: string | null
  models_count?: number
}

export interface ChannelFeaturedModel {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  pornhub_rank?: number | null
  photo_count: number
}

export interface CreatorDetailItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  created_at: string | null
  last_uploaded_at?: string | null
}

export interface CategoryListItem extends CategoryRef {
  thumbnail_url: string | null
  is_top_category: boolean
}

export interface CategoryWithCounts extends CategoryListItem {
  images?: Array<{ count: number }> | null
  last_uploaded_at?: string | null
}

/**
 * Metadata needed by every image grid. Deliberately excludes the tag join
 * (internal search metadata) and unused columns such as `views`.
 */
export const PUBLIC_IMAGE_LIST_SELECT = `
  id,
  title,
  alt_text,
  description,
  image_url,
  cloudinary_public_id,
  width,
  height,
  category_id,
  model_id,
  celebrity_id,
  creator_id,
  content_creator_id,
  is_published,
  created_at,
  favorites_count,
  dislikes_count,
  views,
  category:categories (id, name, slug),
  model:models (id, name, slug),
  celebrity:celebrities (id, name, slug),
  creator:creators (id, name, slug)
`

export const PUBLIC_IMAGE_LIST_SELECT_LEGACY = `
  id,
  title,
  alt_text,
  description,
  image_url,
  cloudinary_public_id,
  width,
  height,
  category_id,
  model_id,
  celebrity_id,
  creator_id,
  content_creator_id,
  is_published,
  created_at,
  favorites_count,
  views,
  category:categories (id, name, slug),
  model:models (id, name, slug),
  celebrity:celebrities (id, name, slug),
  creator:creators (id, name, slug)
`

/** The same list plus the hidden tag join — used by the search scorer only. */
export const SEARCH_IMAGE_SELECT = `
  id,
  title,
  alt_text,
  description,
  image_url,
  cloudinary_public_id,
  width,
  height,
  category_id,
  model_id,
  celebrity_id,
  creator_id,
  content_creator_id,
  is_published,
  created_at,
  favorites_count,
  dislikes_count,
  views,
  category:categories (id, name, slug),
  model:models (id, name, slug),
  celebrity:celebrities (id, name, slug),
  creator:creators (id, name, slug),
  image_tags (tag:tags (id, name))
`

function joinedOne<T>(rows: T | T[] | null | undefined): T | null {
  if (Array.isArray(rows)) return rows[0] ?? null
  return (rows as T) ?? null
}

/**
 * Format a raw row for the public API / the client gallery.
 * The `image_tags` join is deliberately omitted so hidden search tags are never
 * exposed to clients.
 */
export function formatPublicImage(row: PublicImageRow): FormattedPublicImage {
  const category = joinedOne(row.category)
  const model = joinedOne(row.model)
  const celebrity = joinedOne(row.celebrity)
  const creator = joinedOne(row.creator)
  return {
    id: row.id,
    title: row.title,
    alt_text: row.alt_text ?? null,
    description: row.description,
    image_url: row.image_url,
    cloudinary_public_id: row.cloudinary_public_id,
    width: row.width,
    height: row.height,
    category: category?.name ?? 'Uncategorized',
    category_slug: category?.slug,
    model_id: row.model_id ?? null,
    model_name: model?.name ?? null,
    model_slug: model?.slug ?? null,
    celebrity_id: row.celebrity_id ?? null,
    celebrity_name: celebrity?.name ?? null,
    celebrity_slug: celebrity?.slug ?? null,
    creator_id: row.content_creator_id ?? row.creator_id ?? null,
    creator_name: creator?.name ?? null,
    creator_slug: creator?.slug ?? null,
    uploader_id: row.uploader?.id ?? null,
    uploader_name: row.uploader?.name ?? null,
    uploader_avatar: row.uploader?.avatar_url ?? null,
    uploader_rank_tier: row.uploader?.rank_tier ?? null,
    uploader_rank_title: row.uploader?.rank_title ?? null,
    comments_count: row.comments_count ?? 0,
    ratio: (row.width ?? 1) >= (row.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    favorites_count: row.favorites_count ?? 0,
    dislikes_count: row.dislikes_count ?? 0,
    created_at: row.created_at,
    views: row.views ?? 0,
  }
}

/** Strip the LIKE / PostgREST metacharacters the search paths must not receive. */
export function sanitizeSearchInput(term: string): string {
  return (term ?? '')
    .replace(/[(),%_\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Candidate discovery is intentionally broader than final matching. A short
 * prefix lets the in-process ranker recover one- or two-character typos while
 * the final relevance threshold removes unrelated prefix matches.
 */
export function buildSearchCandidateSeeds(terms: string[]): string[] {
  const seeds = new Set<string>()
  for (const term of terms) {
    if (!term) continue
    seeds.add(term)
    if (term.length >= 4) seeds.add(term.slice(0, Math.min(3, term.length - 1)))
    if (term.length >= 5) seeds.add(term.slice(0, 2))
  }
  return Array.from(seeds)
}

export interface FetchPublishedImagesOptions {
  /** Only images whose category is this id. */
  categoryId?: string
  /** Only images whose model is this id. */
  modelId?: string
  /** Only images whose celebrity is this id. */
  celebrityId?: string
  /** Only images whose creator is this id. */
  creatorId?: string
}

export interface CommunityUploaderMeta {
  id: string
  name: string
  avatar_url: string | null
  rank_tier: number
  rank_title: string
}

/**
 * Batch-enriches a collection of public images with their uploader profiles
 * (name, avatar, rank tier) and comment counts with minimal database round-trips.
 */
export async function enrichImagesWithCommunityData(
  images: PublicImageRow[]
): Promise<void> {
  if (!images || images.length === 0) return

  const creatorIds = Array.from(
    new Set(images.map((img) => img.creator_id).filter(Boolean) as string[])
  )
  const imageIds = images.map((img) => img.id).filter(Boolean)

  const supabase = createPublicClient()
  const adminClient = getAdminClient()
  const dbClient = adminClient || supabase

  // 1. Fetch uploader profiles if any exist
  const uploaderMap = new Map<string, CommunityUploaderMeta>()
  if (creatorIds.length > 0) {
    try {
      const { data: profiles } = await dbClient
        .from('profiles')
        .select('id, name, email, avatar_url, role')
        .in('id', creatorIds)

      if (profiles) {
        for (const p of profiles) {
          const isAdmin = p.role === 'admin'
          const rawName = p.name?.trim()
          const emailPrefix = p.email ? p.email.split('@')[0] : null
          const displayName = rawName || emailPrefix || 'Contributor'
          const avatarUrl =
            p.avatar_url ||
            `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${encodeURIComponent(displayName)}`

          uploaderMap.set(p.id, {
            id: p.id,
            name: displayName,
            avatar_url: avatarUrl,
            rank_tier: isAdmin ? 6 : 1,
            rank_title: isAdmin ? 'Staff Admin' : 'Novice Contributor',
          })
        }
      }
    } catch (e) {
      console.warn('[enrichImagesWithCommunityData] Failed to load uploader profiles:', e)
    }
  }

  // 2. Fetch comment counts
  const commentCountMap = new Map<string, number>()
  if (imageIds.length > 0) {
    try {
      const { data: comments } = await supabase
        .from('comments')
        .select('image_id')
        .in('image_id', imageIds)

      if (comments) {
        for (const c of comments) {
          commentCountMap.set(c.image_id, (commentCountMap.get(c.image_id) || 0) + 1)
        }
      }
    } catch {
      // Ignore if comments table empty or inaccessible
    }
  }

  // 3. Attach community metadata to each image row
  for (const img of images) {
    if (img.creator_id && uploaderMap.has(img.creator_id)) {
      img.uploader = uploaderMap.get(img.creator_id) || null
    }
    img.comments_count = commentCountMap.get(img.id) || 0
  }
}

/** All published images, newest first — the unscoped gallery feed. */
export async function fetchPublishedImages(
  options: FetchPublishedImagesOptions = {}
): Promise<PublicImageRow[]> {
  const supabase = createPublicClient()
  let query = supabase
    .from('images')
    .select(PUBLIC_IMAGE_LIST_SELECT)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  if (options.categoryId) query = query.eq('category_id', options.categoryId)
  if (options.modelId) query = query.eq('model_id', options.modelId)
  if (options.celebrityId) query = query.eq('celebrity_id', options.celebrityId)
  if (options.creatorId) query = query.eq('content_creator_id', options.creatorId)

  let { data, error } = await query
  if (error && error.message && error.message.includes('dislikes_count')) {
    // Graceful fallback for environments before migration
    let fallbackQuery = supabase
      .from('images')
      .select(PUBLIC_IMAGE_LIST_SELECT_LEGACY)
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (options.categoryId) fallbackQuery = fallbackQuery.eq('category_id', options.categoryId)
    if (options.modelId) fallbackQuery = fallbackQuery.eq('model_id', options.modelId)
    if (options.celebrityId) fallbackQuery = fallbackQuery.eq('celebrity_id', options.celebrityId)
    if (options.creatorId) fallbackQuery = fallbackQuery.eq('content_creator_id', options.creatorId)

    const fallbackRes = await fallbackQuery
    data = fallbackRes.data as any
    error = fallbackRes.error
  }
  if (error) throw new Error(`Failed to load published images: ${error.message}`)
  const rows = (data ?? []) as PublicImageRow[]
  await enrichImagesWithCommunityData(rows)
  return rows
}

/**
 * How many images the unscoped feed renders in total.
 *
 * `fetchPublishedImages()` is deliberately unbounded, so this count is the only
 * way to tell whether one render of the feed already contains the entire
 * published catalog (see the recommendation guard in `app/(public)/page.tsx`).
 */
export async function fetchPublishedImageCount(): Promise<number> {
  const supabase = createPublicClient()
  const { count, error } = await supabase
    .from('images')
    .select('id', { count: 'exact', head: true })
    .eq('is_published', true)

  if (error) throw new Error(`Failed to count published images: ${error.message}`)
  return count ?? 0
}

export async function fetchModelsWithCounts(): Promise<ModelListItem[]> {
  const supabase = createPublicClient()

  const { data: models, error } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, description, pornhub_rank, pornhub_views, pornhub_slug, rank_updated_at')
    .order('name')
  if (error) throw new Error(`Failed to load models: ${error.message}`)
  if (!models || models.length === 0) return []

  const modelIds = models.map((model) => model.id)
  const countMap: Record<string, number> = {}
  const lastUploadedMap: Record<string, string> = {}

  const { data: imageRows } = await supabase
    .from('images')
    .select('model_id, created_at')
    .in('model_id', modelIds)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  for (const row of imageRows ?? []) {
    if (row.model_id) {
      countMap[row.model_id] = (countMap[row.model_id] ?? 0) + 1
      if (!lastUploadedMap[row.model_id] && row.created_at) {
        lastUploadedMap[row.model_id] = row.created_at
      }
    }
  }

  return models.map((model) => ({
    ...model,
    image_count: countMap[model.id] ?? 0,
    last_uploaded_at: lastUploadedMap[model.id] ?? null,
  }))
}

export async function fetchModelBySlug(slug: string): Promise<ModelDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, description, seo_title, seo_description, created_at, pornhub_rank, pornhub_views, pornhub_slug, rank_updated_at')
    .eq('slug', slug)
    .single()

  if (error) {
    // PGRST116 = "zero rows" — a normal 404 path, not a failure.
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load model: ${error.message}`)
  }
  if (!data) return null

  // Fetch the latest published image date for SEO freshness
  const { data: latestImg } = await supabase
    .from('images')
    .select('created_at')
    .eq('model_id', data.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    ...data,
    last_uploaded_at: latestImg?.created_at ?? null,
  } as ModelDetailItem
}

export async function fetchCelebritiesWithCounts(): Promise<CelebrityListItem[]> {
  const supabase = createPublicClient()

  const { data: celebrities, error } = await supabase
    .from('celebrities')
    .select('id, name, slug, thumbnail_url, description')
    .order('name')
  if (error) throw new Error(`Failed to load celebrities: ${error.message}`)
  if (!celebrities || celebrities.length === 0) return []

  const celebrityIds = celebrities.map((c) => c.id)
  const countMap: Record<string, number> = {}
  const lastUploadedMap: Record<string, string> = {}

  const { data: imageRows } = await supabase
    .from('images')
    .select('celebrity_id, created_at')
    .in('celebrity_id', celebrityIds)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  for (const row of imageRows ?? []) {
    if (row.celebrity_id) {
      countMap[row.celebrity_id] = (countMap[row.celebrity_id] ?? 0) + 1
      if (!lastUploadedMap[row.celebrity_id] && row.created_at) {
        lastUploadedMap[row.celebrity_id] = row.created_at
      }
    }
  }

  return celebrities.map((c) => ({
    ...c,
    image_count: countMap[c.id] ?? 0,
    last_uploaded_at: lastUploadedMap[c.id] ?? null,
  }))
}

export async function fetchCelebrityBySlug(slug: string): Promise<CelebrityDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('celebrities')
    .select('id, name, slug, thumbnail_url, description, seo_title, seo_description, created_at')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load celebrity: ${error.message}`)
  }
  if (!data) return null

  const { data: latestImg } = await supabase
    .from('images')
    .select('created_at')
    .eq('celebrity_id', data.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    ...data,
    last_uploaded_at: latestImg?.created_at ?? null,
  } as CelebrityDetailItem
}

export async function fetchCreatorsWithCounts(): Promise<CreatorListItem[]> {
  const supabase = createPublicClient()

  const { data: creators, error } = await supabase
    .from('creators')
    .select('id, name, slug, thumbnail_url, description')
    .order('name')
  if (error) throw new Error(`Failed to load creators: ${error.message}`)
  if (!creators || creators.length === 0) return []

  const creatorIds = creators.map((c) => c.id)
  const countMap: Record<string, number> = {}
  const lastUploadedMap: Record<string, string> = {}
  const channelModelsMap: Record<string, Set<string>> = {}

  const { data: imageRows } = await supabase
    .from('images')
    .select('content_creator_id, model_id, created_at')
    .in('content_creator_id', creatorIds)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  for (const row of imageRows ?? []) {
    if (row.content_creator_id) {
      countMap[row.content_creator_id] = (countMap[row.content_creator_id] ?? 0) + 1
      if (!lastUploadedMap[row.content_creator_id] && row.created_at) {
        lastUploadedMap[row.content_creator_id] = row.created_at
      }
      if (row.model_id) {
        if (!channelModelsMap[row.content_creator_id]) {
          channelModelsMap[row.content_creator_id] = new Set()
        }
        channelModelsMap[row.content_creator_id].add(row.model_id)
      }
    }
  }

  return creators.map((c) => ({
    ...c,
    image_count: countMap[c.id] ?? 0,
    models_count: channelModelsMap[c.id]?.size ?? 0,
    last_uploaded_at: lastUploadedMap[c.id] ?? null,
  }))
}

export function isChannelCreator(c: {
  seo_description?: string | null
  description?: string | null
  models_count?: number
}): boolean {
  if (c.seo_description && c.seo_description.toLowerCase().includes('[channel]')) return true
  if (c.description && /official\s+channel/i.test(c.description)) return true
  if (c.description && /studio\s+channel/i.test(c.description)) return true
  if (typeof c.models_count === 'number' && c.models_count > 0) return true
  return false
}

export async function fetchPureCreatorsWithCounts(): Promise<CreatorListItem[]> {
  const all = await fetchCreatorsWithCounts()
  return all.filter((c) => !isChannelCreator(c))
}

export async function fetchChannelsWithStats(): Promise<CreatorListItem[]> {
  const all = await fetchCreatorsWithCounts()
  return all.filter((c) => isChannelCreator(c))
}

export async function fetchChannelFeaturedModels(creatorId: string): Promise<ChannelFeaturedModel[]> {
  const supabase = createPublicClient()

  const { data: imageRows, error } = await supabase
    .from('images')
    .select('id, model_id, image_url')
    .eq('content_creator_id', creatorId)
    .eq('is_published', true)
    .not('model_id', 'is', null)

  if (error || !imageRows || imageRows.length === 0) return []

  const countMap: Record<string, number> = {}
  const fallbackThumbMap: Record<string, string> = {}

  for (const row of imageRows) {
    if (row.model_id) {
      countMap[row.model_id] = (countMap[row.model_id] || 0) + 1
      if (!fallbackThumbMap[row.model_id] && row.image_url) {
        fallbackThumbMap[row.model_id] = row.image_url
      }
    }
  }

  const modelIds = Object.keys(countMap)
  if (modelIds.length === 0) return []

  const { data: models, error: modelErr } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, pornhub_rank')
    .in('id', modelIds)

  if (modelErr || !models) return []

  const results: ChannelFeaturedModel[] = models.map((m) => ({
    id: m.id,
    name: m.name,
    slug: m.slug,
    thumbnail_url: m.thumbnail_url || fallbackThumbMap[m.id] || null,
    pornhub_rank: m.pornhub_rank ?? null,
    photo_count: countMap[m.id] || 0,
  }))

  results.sort((a, b) => b.photo_count - a.photo_count)
  return results
}

export async function fetchCreatorBySlug(slug: string): Promise<CreatorDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('creators')
    .select('id, name, slug, thumbnail_url, description, seo_title, seo_description, created_at')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load creator: ${error.message}`)
  }
  if (!data) return null

  const { data: latestImg } = await supabase
    .from('images')
    .select('created_at')
    .eq('content_creator_id', data.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    ...data,
    last_uploaded_at: latestImg?.created_at ?? null,
  } as CreatorDetailItem
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

const CATEGORY_LIST_SELECT = 'id, name, slug, thumbnail_url, is_top_category'

export async function fetchCategoryList(): Promise<CategoryListItem[]> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select(CATEGORY_LIST_SELECT)
    .order('name')
  if (error) throw new Error(`Failed to load categories: ${error.message}`)
  return (data ?? []) as CategoryListItem[]
}

/**
 * The categories landing page also shows an image count per category.
 * The `images(count)` aggregate matches the query this page used before, so the
 * rendered numbers do not change.
 */
export async function fetchCategoriesWithCounts(): Promise<CategoryWithCounts[]> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select(`${CATEGORY_LIST_SELECT}, images(count)`)
    .order('name')
  if (error) throw new Error(`Failed to load categories: ${error.message}`)
  if (!data || data.length === 0) return []

  const categoryIds = data.map((c) => c.id)
  const lastUploadedMap: Record<string, string> = {}
  const { data: imageRows } = await supabase
    .from('images')
    .select('category_id, created_at')
    .in('category_id', categoryIds)
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  for (const row of imageRows ?? []) {
    if (row.category_id && !lastUploadedMap[row.category_id] && row.created_at) {
      lastUploadedMap[row.category_id] = row.created_at
    }
  }

  return (data as any[]).map((cat) => ({
    ...cat,
    last_uploaded_at: lastUploadedMap[cat.id] ?? null,
  }))
}

export async function fetchCategoryBySlug(slug: string): Promise<CategoryRef | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, slug, seo_title, seo_description')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load category: ${error.message}`)
  }
  if (!data) return null

  const { data: latestImg } = await supabase
    .from('images')
    .select('created_at')
    .eq('category_id', data.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    ...data,
    last_uploaded_at: latestImg?.created_at ?? null,
  }
}

export async function fetchCategoryForSeo(slug: string): Promise<{
  name: string
  description: string | null
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url: string | null
  last_uploaded_at?: string | null
} | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, seo_title, seo_description, thumbnail_url')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load category: ${error.message}`)
  }
  if (!data) return null

  const { data: latestImg } = await supabase
    .from('images')
    .select('created_at')
    .eq('category_id', data.id)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return {
    name: data.name,
    description: (data as any).seo_description ?? null,
    seo_title: (data as any).seo_title ?? null,
    seo_description: (data as any).seo_description ?? null,
    thumbnail_url: data.thumbnail_url ?? null,
    last_uploaded_at: latestImg?.created_at ?? null,
  }
}

// ---------------------------------------------------------------------------
// Tags
// ---------------------------------------------------------------------------

export interface TagWithCounts {
  id: string
  name: string
  slug: string
  image_count: number
}

export async function fetchTagsWithCounts(): Promise<TagWithCounts[]> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('tags')
    .select('id, name, slug, image_tags(count)')
    .order('name')

  if (error) {
    // Fallback if foreign relation is unavailable
    const { data: fallbackTags, error: tagErr } = await supabase
      .from('tags')
      .select('id, name, slug')
      .order('name')
    if (tagErr) throw new Error(`Failed to load tags: ${tagErr.message}`)
    return (fallbackTags || []).map((t) => ({ ...t, image_count: 0 }))
  }

  return (data || []).map((t: any) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
    image_count: Array.isArray(t.image_tags)
      ? (t.image_tags[0]?.count ?? 0)
      : (t.image_tags?.count ?? 0),
  }))
}

export async function fetchTagBySlug(slug: string): Promise<TagWithCounts | null> {
  const supabase = createPublicClient()
  const { data: tag, error } = await supabase
    .from('tags')
    .select('id, name, slug')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load tag by slug: ${error.message}`)
  }
  if (!tag) return null

  const { count, error: countErr } = await supabase
    .from('image_tags')
    .select('image_id', { count: 'exact', head: true })
    .eq('tag_id', tag.id)

  return {
    id: tag.id,
    name: tag.name,
    slug: tag.slug,
    image_count: countErr ? 0 : count ?? 0,
  }
}

export async function fetchImagesForTag(tagId: string): Promise<PublicImageRow[]> {
  const supabase = createPublicClient()
  const { data: links, error: linkErr } = await supabase
    .from('image_tags')
    .select('image_id')
    .eq('tag_id', tagId)

  if (linkErr) throw new Error(`Failed to load tag image IDs: ${linkErr.message}`)
  if (!links || links.length === 0) return []

  const imageIds = links.map((l) => l.image_id)
  const { data, error } = await supabase
    .from('images')
    .select(PUBLIC_IMAGE_LIST_SELECT)
    .eq('is_published', true)
    .in('id', imageIds)
    .order('created_at', { ascending: false })

  if (error) throw new Error(`Failed to load images for tag: ${error.message}`)
  return (data ?? []) as PublicImageRow[]
}

// ---------------------------------------------------------------------------
// Single Image Detail
// ---------------------------------------------------------------------------

export interface ImageUploaderInfo {
  id: string
  name: string
  avatar_url: string | null
  rank_tier?: number
  rank_title?: string
  rank_badge_color?: string
}

export interface ImageDetailData {
  id: string
  title: string | null
  alt_text: string | null
  description: string | null
  image_url: string
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  created_at: string
  favorites_count: number
  dislikes_count?: number
  views?: number
  category: { id: string; name: string; slug: string } | null
  category_id?: string | null
  creator_id?: string | null
  model: { id: string; name: string; slug: string } | null
  celebrity?: { id: string; name: string; slug: string } | null
  creator?: { id: string; name: string; slug: string } | null
  uploader?: ImageUploaderInfo | null
  tags: Array<{ id: string; name: string; slug: string }>
  prevImageId: string | null
  nextImageId: string | null
}

export async function fetchImageDetail(id: string): Promise<ImageDetailData | null> {
  const supabase = createPublicClient()
  let { data, error } = await supabase
    .from('images')
    .select(`
      id,
      title,
      alt_text,
      description,
      image_url,
      cloudinary_public_id,
      width,
      height,
      created_at,
      creator_id,
      favorites_count,
      dislikes_count,
      views,
      category:categories (id, name, slug),
      model:models (id, name, slug),
      celebrity:celebrities (id, name, slug),
      creator:creators (id, name, slug),
      image_tags (tag:tags (id, name, slug))
    `)
    .eq('id', id)
    .eq('is_published', true)
    .single()

  if (error && error.message && error.message.includes('dislikes_count')) {
    const fallbackRes = await supabase
      .from('images')
      .select(`
        id,
        title,
        alt_text,
        description,
        image_url,
        cloudinary_public_id,
        width,
        height,
        created_at,
        creator_id,
        favorites_count,
        views,
        category:categories (id, name, slug),
        model:models (id, name, slug),
        celebrity:celebrities (id, name, slug),
        creator:creators (id, name, slug),
        image_tags (tag:tags (id, name, slug))
      `)
      .eq('id', id)
      .eq('is_published', true)
      .single()
    data = fallbackRes.data as any
    error = fallbackRes.error
  }

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load image: ${error.message}`)
  }
  if (!data) return null

  // Fetch adjacent images for crawl traversal
  const [{ data: prevData }, { data: nextData }] = await Promise.all([
    supabase
      .from('images')
      .select('id')
      .eq('is_published', true)
      .gt('created_at', data.created_at)
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('images')
      .select('id')
      .eq('is_published', true)
      .lt('created_at', data.created_at)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
  ])

  const category = joinedOne(data.category) as { id: string; name: string; slug: string } | null
  const model = joinedOne(data.model) as { id: string; name: string; slug: string } | null
  const celebrity = joinedOne((data as any).celebrity) as { id: string; name: string; slug: string } | null
  const creator = joinedOne((data as any).creator) as { id: string; name: string; slug: string } | null
  const rawTags = (data.image_tags as unknown as Array<{ tag: { id: string; name: string; slug: string } | { id: string; name: string; slug: string }[] | null }> | null) ?? []
  const tags: Array<{ id: string; name: string; slug: string }> = []

  for (const item of rawTags) {
    const t = joinedOne(item.tag)
    if (t && t.id && t.name) {
      tags.push({ id: t.id, name: t.name, slug: t.slug })
    }
  }

  // Fetch uploader info if creator_id exists
  let uploader: ImageUploaderInfo | null = null
  const uploaderId = (data as any).creator_id
  if (uploaderId) {
    const adminClient = getAdminClient()
    const dbClient = adminClient || supabase
    const { data: uploaderProfile } = await dbClient
      .from('profiles')
      .select('id, name, email, avatar_url, role')
      .eq('id', uploaderId)
      .maybeSingle()

    if (uploaderProfile) {
      const isAdmin = uploaderProfile.role === 'admin'
      const rawName = uploaderProfile.name?.trim()
      const emailPrefix = uploaderProfile.email ? uploaderProfile.email.split('@')[0] : null
      const displayName = rawName || emailPrefix || 'Contributor'
      const avatarUrl =
        uploaderProfile.avatar_url ||
        `https://api.dicebear.com/7.x/notionists-neutral/svg?seed=${encodeURIComponent(displayName)}`

      uploader = {
        id: uploaderProfile.id,
        name: displayName,
        avatar_url: avatarUrl,
        rank_tier: isAdmin ? 6 : 1,
        rank_title: isAdmin ? 'Staff Admin' : 'Novice Contributor',
      }
    }
  }

  return {
    id: data.id,
    title: data.title,
    alt_text: (data as any).alt_text ?? null,
    description: data.description,
    image_url: data.image_url,
    cloudinary_public_id: data.cloudinary_public_id,
    width: data.width,
    height: data.height,
    created_at: data.created_at,
    favorites_count: data.favorites_count ?? 0,
    dislikes_count: (data as any).dislikes_count ?? 0,
    views: (data as any).views ?? 0,
    category,
    category_id: (data as any).category_id ?? category?.id ?? null,
    creator_id: (data as any).creator_id ?? null,
    model,
    celebrity,
    creator,
    uploader,
    tags,
    prevImageId: prevData?.id ?? null,
    nextImageId: nextData?.id ?? null,
  }
}

// ---------------------------------------------------------------------------
// Paginated browse (was the "no search" branch of /api/images)
// ---------------------------------------------------------------------------

export interface BrowseImagesOptions {
  page: number
  limit: number
  categorySlug?: string | null
}

export async function fetchBrowseImages(options: BrowseImagesOptions): Promise<PaginatedImages> {
  const supabase = createPublicClient()
  const { page, limit, categorySlug } = options
  const from = (page - 1) * limit
  const to = from + limit - 1

  let query = supabase
    .from('images')
    .select(PUBLIC_IMAGE_LIST_SELECT, { count: 'exact' })
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  if (categorySlug) query = query.eq('category.slug', categorySlug)

  const { data, error, count } = await query.range(from, to)
  if (error) {
    if (error.code === 'PGRST103' || (error.message && error.message.includes('Requested range not satisfiable'))) {
      return {
        images: [],
        pagination: {
          page,
          limit,
          total: count ?? 0,
          totalPages: Math.ceil((count ?? 0) / limit),
        },
      }
    }
    throw new Error(`Failed to load images: ${error.message}`)
  }

  const total = count ?? 0
  const rows = (data ?? []) as PublicImageRow[]
  await enrichImagesWithCommunityData(rows)
  return {
    images: rows.map(formatPublicImage),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  }
}

/** Paginated images for one model page (`/api/models/[slug]`). */
export async function fetchModelImagesPage(
  modelId: string,
  page: number,
  limit: number
): Promise<PaginatedModelImages> {
  const supabase = createPublicClient()
  const from = (page - 1) * limit
  const to = from + limit - 1

  const { data, error, count } = await supabase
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
      favorites_count,
      category:categories(id, name, slug)
      `,
      { count: 'exact' }
    )
    .eq('model_id', modelId)
    .eq('is_published', true)
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) {
    if (error.code === 'PGRST103' || (error.message && error.message.includes('Requested range not satisfiable'))) {
      return {
        images: [],
        pagination: {
          page,
          limit,
          total: count ?? 0,
          totalPages: Math.ceil((count ?? 0) / limit),
        },
      }
    }
    throw new Error(`Failed to load model images: ${error.message}`)
  }

  const images = ((data ?? []) as PublicImageRow[]).map<ModelPageImage>((row) => {
    const category = joinedOne(row.category)
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      image_url: row.image_url,
      cloudinary_public_id: row.cloudinary_public_id,
      width: row.width,
      height: row.height,
      category: category?.name ?? 'Uncategorized',
      category_slug: category?.slug,
      ratio: (row.width ?? 1) >= (row.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
      favorites_count: row.favorites_count ?? 0,
    }
  })

  const total = count ?? 0
  return {
    images,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  }
}

// ---------------------------------------------------------------------------
// Ranked search (was the search branch of /api/images)
// ---------------------------------------------------------------------------
//
// Ranking signals, strongest first:
//   1. Exact / prefix / phrase matches (title, hidden tags, model, category)
//   2. Per-term coverage and edit-distance typo tolerance
//   3. Popularity (favorites + views) and freshness decay
//   4. Signed-in affinity (model, category, tags, recent search intent)
// ---------------------------------------------------------------------------

export interface SearchImagesOptions {
  page: number
  limit: number
  /** Raw user query — sanitised and normalised inside this function. */
  query: string
  categorySlug?: string | null
  /** Optional caller-specific affinity; never included in a shared cache. */
  personalization?: RecommendationProfile | null
}

export const SEARCH_MAX_QUERY_LENGTH = 120

export async function fetchSearchImages(options: SearchImagesOptions): Promise<PaginatedImages> {
  const supabase = createPublicClient()
  const { page, limit, categorySlug, query: rawQuery, personalization } = options
  const from = (page - 1) * limit

  const sanitizedQuery = sanitizeSearchInput(rawQuery)
  // Normalised (lowercase, whitespace-collapsed) phrase and term list.
  const normalized = normalizeSearchTerm(sanitizedQuery)

  if (normalized.length > SEARCH_MAX_QUERY_LENGTH) {
    return {
      images: [],
      pagination: { page, limit, total: 0, totalPages: 0 },
    }
  }

  // Split into individual terms; dedup; cap at 8 to bound URL length
  const terms = Array.from(new Set(normalized.split(/\s+/).filter(Boolean))).slice(0, 8)

  if (terms.length === 0) {
    return fetchBrowseImages({ page, limit, categorySlug })
  }

  const candidateSeeds = buildSearchCandidateSeeds(terms)
  const fuzzySeeds = candidateSeeds.filter((seed) => !terms.includes(seed))

  // ---------------------------------------------------------------------------
  // Base query builder — fetches the fields needed for display + scoring.
  // The tags join is fetched for scoring only; formatPublicImage() strips it.
  // ---------------------------------------------------------------------------
  const buildBaseQuery = () => {
    let q = supabase
      .from('images')
      .select(SEARCH_IMAGE_SELECT, { count: 'exact' })
      .eq('is_published', true)
      .order('created_at', { ascending: false })

    if (categorySlug) {
      // Filter by category slug via the joined category table
      q = q.eq('category.slug', categorySlug)
    }

    return q
  }

  // ------------------------------------------------------------------
  // 1. Text matches (title + description ILIKE per term)
  // ------------------------------------------------------------------
  const textFilter = terms
    .flatMap((t) => [`title.ilike.%${t}%`, `description.ilike.%${t}%`])
    .join(',')
  const fuzzyTextFilter = fuzzySeeds
    .flatMap((t) => [`title.ilike.%${t}%`, `description.ilike.%${t}%`])
    .join(',')

  // ------------------------------------------------------------------
  // 2. Tag-matched image IDs
  // ------------------------------------------------------------------
  const exactNameFilter = terms.map((t) => `name.ilike.%${t}%`).join(',')
  const fuzzyNameFilter = fuzzySeeds.map((t) => `name.ilike.%${t}%`).join(',')
  const nameFilter = candidateSeeds.map((t) => `name.ilike.%${t}%`).join(',')

  // 3. Model-matched image IDs — find models whose name matches the query,
  //    then fetch images belonging to those models.
  const [textRes, fuzzyTextRes, exactTagRes, fuzzyTagRes, modelRes, categoryRes] = await Promise.all([
    buildBaseQuery().or(textFilter).range(0, 499),
    fuzzyTextFilter
      ? buildBaseQuery().or(fuzzyTextFilter).range(0, 199)
      : Promise.resolve({ data: [] as PublicImageRow[], error: null }),
    supabase
      .from('tags')
      .select('id, name')
      .or(exactNameFilter)
      .limit(100),
    fuzzyNameFilter
      ? supabase
          .from('tags')
          .select('id, name')
          .or(fuzzyNameFilter)
          .limit(50)
      : Promise.resolve({ data: [], error: null }),
    supabase
      .from('models')
      .select('id, name, slug')
      .or(nameFilter)
      .limit(50),
    supabase
      .from('categories')
      .select('id, name, slug')
      .or(nameFilter)
      .limit(50),
  ])

  if (textRes.error) {
    throw new Error(`Image search failed: ${textRes.error.message}`)
  }
  if (exactTagRes.error) {
    throw new Error(`Image search tag lookup failed: ${exactTagRes.error.message}`)
  }

  const matchingTagIds = Array.from(new Set([
    ...(exactTagRes.data ?? []).map((row) => row.id as string),
    ...(fuzzyTagRes.error ? [] : (fuzzyTagRes.data ?? []).map((row) => row.id as string)),
  ]))
  const matchingModels = modelRes.error ? [] : (modelRes.data ?? [])
  const matchingModelIds = matchingModels.map((model) => model.id as string)
  const matchingCategories = categoryRes.error ? [] : (categoryRes.data ?? [])
  const matchingCategoryIds = matchingCategories.map((category) => category.id as string)

  // Fetch images that have at least one matching tag via image_tags junction
  let tagMatchedImages: PublicImageRow[] = []
  if (matchingTagIds.length > 0) {
    const { data: junctionRows, error: junctionErr } = await supabase
      .from('image_tags')
      .select('image_id')
      .in('tag_id', matchingTagIds)
      .limit(400)

    if (!junctionErr && junctionRows && junctionRows.length > 0) {
      const tagImageIds = [...new Set(junctionRows.map((row) => row.image_id as string))]

      const { data: tagImgs, error: tagImgErr } = await buildBaseQuery()
        .in('id', tagImageIds)
        .limit(400)

      if (!tagImgErr && tagImgs) {
        tagMatchedImages = tagImgs as PublicImageRow[]
      }
    }
  }

  // Fetch images belonging to model name matches
  let modelMatchedImages: PublicImageRow[] = []
  if (matchingModelIds.length > 0) {
    const { data: modelImgs, error: modelImgErr } = await buildBaseQuery()
      .in('model_id', matchingModelIds)
      .limit(400)
    if (!modelImgErr && modelImgs) {
      modelMatchedImages = modelImgs as PublicImageRow[]
    }
  }

  // Fetch images belonging to category-name matches.
  let categoryMatchedImages: PublicImageRow[] = []
  if (matchingCategoryIds.length > 0) {
    const { data: categoryImgs, error: categoryImgErr } = await buildBaseQuery()
      .in('category_id', matchingCategoryIds)
      .limit(400)
    if (!categoryImgErr && categoryImgs) {
      categoryMatchedImages = categoryImgs as PublicImageRow[]
    }
  }

  // Merge all candidate sources, deduplicating by id.
  const byId = new Map<string, PublicImageRow>()
  for (const row of [
    ...(textRes.data ?? []),
    ...(fuzzyTextRes.error ? [] : (fuzzyTextRes.data ?? [])),
    ...tagMatchedImages,
    ...modelMatchedImages,
    ...categoryMatchedImages,
  ]) {
    if (!byId.has(row.id)) byId.set(row.id, row)
  }

  const scored = rankSearchDocuments(Array.from(byId.values()).map((row) => {
    const categoryRow = joinedOne(row.category)
    const modelRow = joinedOne(row.model)
    const tagRefs = (row.image_tags ?? []).map((junctionRow) => {
      const tag = junctionRow?.tag
      return Array.isArray(tag) ? tag[0] : tag
    }).filter((tag): tag is { id: string; name: string } => Boolean(tag?.id && tag?.name))

    return {
      value: row,
      id: row.id,
      title: row.title ?? '',
      description: row.description ?? '',
      categoryId: row.category_id,
      categoryName: categoryRow?.name ?? '',
      modelId: row.model_id,
      modelName: modelRow?.name ?? '',
      tagIds: tagRefs.map((tag) => tag.id),
      tagNames: tagRefs.map((tag) => tag.name),
      favoritesCount: row.favorites_count ?? 0,
      views: row.views ?? 0,
      createdAt: row.created_at,
    }
  }), normalized, personalization)

  // Apply category filter after merge (for tag-matched images the join
  // filter may not have propagated correctly)
  const filtered = categorySlug
    ? scored.filter(({ value }) => joinedOne(value.category)?.slug === categorySlug)
    : scored

  const total = filtered.length
  const paged = filtered.slice(from, from + limit)

  return {
    images: paged.map(({ value }) => formatPublicImage(value)),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  }
}

// ---------------------------------------------------------------------------
// Search suggestions (was /api/search/suggestions)
// ---------------------------------------------------------------------------

export const SUGGESTION_LIMIT = 8

/**
 * Up to 8 ranked, deduplicated suggestion strings derived from image titles,
 * hidden search tags, models, and categories. Sources feed the list as plain
 * phrases and are never exposed as labelled fields.
 *
 * Uses the anon client so RLS applies (only published images) and so no tag ids
 * or slugs ever leave the server.
 */
export async function fetchSearchSuggestions(rawTerm: string): Promise<string[]> {
  const term = (rawTerm ?? '').replace(/\s+/g, ' ').trim()

  // Empty or absurdly long queries get an immediate empty response
  if (!term || term.length > SEARCH_MAX_QUERY_LENGTH) return []

  const safe = sanitizeSearchInput(term)
  if (!safe) return []

  const supabase = createPublicClient()
  const normalized = normalizeSearchTerm(safe)
  const terms = normalized.split(/\s+/).filter(Boolean)
  const seeds = buildSearchCandidateSeeds(terms)
  const fuzzySeeds = seeds.filter((seed) => !terms.includes(seed))
  const nameFilter = seeds.map((seed) => `name.ilike.%${seed}%`).join(',')
  const titleFilter = terms.map((term) => `title.ilike.%${term}%`).join(',')
  const fuzzyTitleFilter = fuzzySeeds.map((seed) => `title.ilike.%${seed}%`).join(',')

  // --- 1. Title suggestions -------------------------------------------------
  // A small set of published image titles containing the query term. We take
  // more than the final cap so there is room to deduplicate.
  const titlePromise = supabase
    .from('images')
    .select('title, favorites_count, views, created_at')
    .eq('is_published', true)
    .or(titleFilter)
    .not('title', 'eq', '')
    .limit(30)

  const fuzzyTitlePromise = fuzzyTitleFilter
    ? supabase
        .from('images')
        .select('title, favorites_count, views, created_at')
        .eq('is_published', true)
        .or(fuzzyTitleFilter)
        .not('title', 'eq', '')
        .limit(20)
    : Promise.resolve({ data: [], error: null })

  // --- 2. Tag-name suggestions ---------------------------------------------
  const tagPromise = supabase
    .from('tags')
    .select('name')
    .or(nameFilter)
    .limit(40)

  const modelPromise = supabase
    .from('models')
    .select('name, pornhub_rank, pornhub_views')
    .or(nameFilter)
    .limit(30)

  const categoryPromise = supabase
    .from('categories')
    .select('name')
    .or(nameFilter)
    .limit(30)

  const [titleRes, fuzzyTitleRes, tagRes, modelRes, categoryRes] = await Promise.all([
    titlePromise,
    fuzzyTitlePromise,
    tagPromise,
    modelPromise,
    categoryPromise,
  ])

  // Soft-fail: if both queries error, return empty rather than 500
  const candidates: SearchSuggestionCandidate[] = [
    ...(titleRes.data ?? []).map((row) => ({
      label: row.title as string,
      source: 'title' as const,
      popularity: Number(row.favorites_count ?? 0) * 5 + Number(row.views ?? 0),
      createdAt: row.created_at as string,
    })),
    ...(fuzzyTitleRes.data ?? []).map((row) => ({
      label: row.title as string,
      source: 'title' as const,
      popularity: Number(row.favorites_count ?? 0) * 5 + Number(row.views ?? 0),
      createdAt: row.created_at as string,
    })),
    ...(tagRes.data ?? []).map((row) => ({ label: row.name as string, source: 'tag' as const })),
    ...(modelRes.data ?? []).map((row) => ({
      label: row.name as string,
      source: 'model' as const,
      popularity: Number(row.pornhub_views ?? 0) + (row.pornhub_rank ? Math.max(0, 1_000 - Number(row.pornhub_rank)) : 0),
    })),
    ...(categoryRes.data ?? []).map((row) => ({ label: row.name as string, source: 'category' as const })),
  ].filter((candidate) => Boolean(candidate.label))

  return rankSearchSuggestions(candidates, normalized, SUGGESTION_LIMIT)
}
