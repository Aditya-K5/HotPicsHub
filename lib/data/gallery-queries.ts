import { normalizeSearchTerm } from '@/lib/normalize'
import { createPublicClient } from '@/lib/supabase/public'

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
  category: CategoryRef | CategoryRef[] | null
  model: ModelRef | ModelRef[] | null
  celebrity?: CelebrityRef | CelebrityRef[] | null
  creator?: CreatorRef | CreatorRef[] | null
  image_tags?: ImageTagJunction[] | null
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
  ratio: string
  favorites_count: number
  created_at: string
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
  created_at: string | null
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
}

export interface CelebrityDetailItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  created_at: string | null
}

export interface CreatorListItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  image_count: number
}

export interface CreatorDetailItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  created_at: string | null
}

export interface CategoryListItem extends CategoryRef {
  thumbnail_url: string | null
  is_top_category: boolean
}

export interface CategoryWithCounts extends CategoryListItem {
  images?: Array<{ count: number }> | null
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
  content_creator_id,
  is_published,
  created_at,
  favorites_count,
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
  content_creator_id,
  is_published,
  created_at,
  favorites_count,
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
    ratio: (row.width ?? 1) >= (row.height ?? 1) ? 'aspect-[4/3]' : 'aspect-[3/4]',
    favorites_count: row.favorites_count ?? 0,
    created_at: row.created_at,
  }
}

/** Strip the LIKE / PostgREST metacharacters the search paths must not receive. */
export function sanitizeSearchInput(term: string): string {
  return (term ?? '')
    .replace(/[(),%_\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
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

  const { data, error } = await query
  if (error) throw new Error(`Failed to load published images: ${error.message}`)
  return (data ?? []) as PublicImageRow[]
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
  const { data: imageCounts } = await supabase
    .from('images')
    .select('model_id')
    .in('model_id', modelIds)
    .eq('is_published', true)

  for (const row of imageCounts ?? []) {
    if (row.model_id) countMap[row.model_id] = (countMap[row.model_id] ?? 0) + 1
  }

  return models.map((model) => ({ ...model, image_count: countMap[model.id] ?? 0 }))
}

export async function fetchModelBySlug(slug: string): Promise<ModelDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('models')
    .select('id, name, slug, thumbnail_url, description, created_at, pornhub_rank, pornhub_views, pornhub_slug, rank_updated_at')
    .eq('slug', slug)
    .single()

  if (error) {
    // PGRST116 = "zero rows" — a normal 404 path, not a failure.
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load model: ${error.message}`)
  }
  return (data ?? null) as ModelDetailItem | null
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
  const { data: imageCounts } = await supabase
    .from('images')
    .select('celebrity_id')
    .in('celebrity_id', celebrityIds)
    .eq('is_published', true)

  for (const row of imageCounts ?? []) {
    if (row.celebrity_id) countMap[row.celebrity_id] = (countMap[row.celebrity_id] ?? 0) + 1
  }

  return celebrities.map((c) => ({ ...c, image_count: countMap[c.id] ?? 0 }))
}

export async function fetchCelebrityBySlug(slug: string): Promise<CelebrityDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('celebrities')
    .select('id, name, slug, thumbnail_url, description, created_at')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load celebrity: ${error.message}`)
  }
  return (data ?? null) as CelebrityDetailItem | null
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
  const { data: imageCounts } = await supabase
    .from('images')
    .select('content_creator_id')
    .in('content_creator_id', creatorIds)
    .eq('is_published', true)

  for (const row of imageCounts ?? []) {
    if (row.content_creator_id) countMap[row.content_creator_id] = (countMap[row.content_creator_id] ?? 0) + 1
  }

  return creators.map((c) => ({ ...c, image_count: countMap[c.id] ?? 0 }))
}

export async function fetchCreatorBySlug(slug: string): Promise<CreatorDetailItem | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('creators')
    .select('id, name, slug, thumbnail_url, description, created_at')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load creator: ${error.message}`)
  }
  return (data ?? null) as CreatorDetailItem | null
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
  return (data ?? []) as CategoryWithCounts[]
}

export async function fetchCategoryBySlug(slug: string): Promise<CategoryRef | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, slug')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load category: ${error.message}`)
  }
  return (data ?? null) as CategoryRef | null
}

export async function fetchCategoryForSeo(slug: string): Promise<{
  name: string
  description: string | null
  thumbnail_url: string | null
} | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
    .from('categories')
    .select('name, thumbnail_url')
    .eq('slug', slug)
    .single()

  if (error) {
    if (error.code === 'PGRST116') return null
    throw new Error(`Failed to load category: ${error.message}`)
  }
  return data ? { name: data.name, description: null, thumbnail_url: data.thumbnail_url ?? null } : null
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
  const { data: tags, error } = await supabase
    .from('tags')
    .select('id, name, slug')
    .order('name')
  if (error) throw new Error(`Failed to load tags: ${error.message}`)
  if (!tags || tags.length === 0) return []

  const { data: tagLinks, error: linkErr } = await supabase
    .from('image_tags')
    .select('tag_id')

  if (linkErr) throw new Error(`Failed to load tag links: ${linkErr.message}`)

  const counts = new Map<string, number>()
  for (const link of tagLinks || []) {
    counts.set(link.tag_id, (counts.get(link.tag_id) || 0) + 1)
  }

  return tags.map((t) => ({
    id: t.id,
    name: t.name,
    slug: t.slug,
    image_count: counts.get(t.id) || 0,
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
  category: { id: string; name: string; slug: string } | null
  model: { id: string; name: string; slug: string } | null
  tags: Array<{ id: string; name: string; slug: string }>
  prevImageId: string | null
  nextImageId: string | null
}

export async function fetchImageDetail(id: string): Promise<ImageDetailData | null> {
  const supabase = createPublicClient()
  const { data, error } = await supabase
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
      favorites_count,
      category:categories (id, name, slug),
      model:models (id, name, slug),
      image_tags (tag:tags (id, name, slug))
    `)
    .eq('id', id)
    .eq('is_published', true)
    .single()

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
  const rawTags = (data.image_tags as unknown as Array<{ tag: { id: string; name: string; slug: string } | { id: string; name: string; slug: string }[] | null }> | null) ?? []
  const tags: Array<{ id: string; name: string; slug: string }> = []

  for (const item of rawTags) {
    const t = joinedOne(item.tag)
    if (t && t.id && t.name) {
      tags.push({ id: t.id, name: t.name, slug: t.slug })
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
    category,
    model,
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
  if (error) throw new Error(`Failed to load images: ${error.message}`)

  const total = count ?? 0
  return {
    images: ((data ?? []) as PublicImageRow[]).map(formatPublicImage),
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

  if (error) throw new Error(`Failed to load model images: ${error.message}`)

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
// Search ranking priority (unchanged):
//   1. Exact full-phrase title match           (+200)
//   2. Title starts with full phrase           (+100)
//   3. Title contains full phrase              (+60)
//   4. Exact single-term title match           (+80 per term)
//   5. Title contains single term              (+50 per term)
//   6. Exact tag == full phrase                (+70)
//   7. Exact tag == single term                (+55 per term)
//   8. Tag contains single term                (+35 per term)
//   9. Description contains full phrase        (+40)
//  10. Description contains single term        (+15 per term)
//  11. All terms matched anywhere              (+25 bonus)
// ---------------------------------------------------------------------------

export interface SearchImagesOptions {
  page: number
  limit: number
  /** Raw user query — sanitised and normalised inside this function. */
  query: string
  categorySlug?: string | null
}

export async function fetchSearchImages(options: SearchImagesOptions): Promise<PaginatedImages> {
  const supabase = createPublicClient()
  const { page, limit, categorySlug, query: rawQuery } = options
  const from = (page - 1) * limit
  const to = from + limit - 1

  const sanitizedQuery = sanitizeSearchInput(rawQuery)
  // Normalised (lowercase, whitespace-collapsed) phrase and term list.
  const normalized = normalizeSearchTerm(sanitizedQuery)

  // Split into individual terms; dedup; cap at 8 to bound URL length
  const terms = Array.from(new Set(normalized.split(/\s+/).filter(Boolean))).slice(0, 8)

  if (terms.length === 0) {
    return fetchBrowseImages({ page, limit, categorySlug })
  }

  const phrase = normalized // full normalised phrase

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

  // ------------------------------------------------------------------
  // 2. Tag-matched image IDs
  // ------------------------------------------------------------------
  const tagFilterStr = terms.map((t) => `name.ilike.%${t}%`).join(',')

  // 3. Model-matched image IDs — find models whose name matches the query,
  //    then fetch images belonging to those models.
  const modelFilterStr = terms.map((t) => `name.ilike.%${t}%`).join(',')

  const [textRes, tagRes, modelRes] = await Promise.all([
    buildBaseQuery().or(textFilter).range(0, 499),
    supabase
      .from('tags')
      .select('id, name')
      .or(tagFilterStr)
      .limit(100),
    supabase
      .from('models')
      .select('id, name, slug')
      .or(modelFilterStr)
      .limit(20),
  ])

  if (textRes.error) {
    throw new Error(`Image search failed: ${textRes.error.message}`)
  }
  if (tagRes.error) {
    throw new Error(`Image search tag lookup failed: ${tagRes.error.message}`)
  }

  const matchingTagIds = (tagRes.data ?? []).map((row) => row.id as string)
  const matchingModels = modelRes.error ? [] : (modelRes.data ?? [])
  const matchingModelIds = matchingModels.map((model) => model.id as string)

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

  // Merge text + tag + model matched images, deduplicating by id
  const byId = new Map<string, PublicImageRow>()
  for (const row of [...(textRes.data ?? []), ...tagMatchedImages, ...modelMatchedImages]) {
    if (!byId.has(row.id)) byId.set(row.id, row)
  }

  // ------------------------------------------------------------------
  // Per-image relevance scoring
  // ------------------------------------------------------------------
  const scored = Array.from(byId.values()).map((row) => {
    const title = (row.title ?? '').toLowerCase()
    const description = (row.description ?? '').toLowerCase()
    const categoryRow = joinedOne(row.category)
    const categoryName = (categoryRow?.name ?? '').toLowerCase()
    const modelRow = joinedOne(row.model)
    const modelName = (modelRow?.name ?? '').toLowerCase()

    // Collect tag names from the nested join result
    const tagNames: string[] = (row.image_tags ?? [])
      .map((junctionRow) => {
        const tag = junctionRow?.tag
        return (Array.isArray(tag) ? tag[0]?.name : tag?.name) ?? ''
      })
      .map((name) => name.toLowerCase())
      .filter(Boolean)

    let score = 0

    // ---- Phrase-level bonuses (the full query as a single string) ----------
    if (title === phrase) score += 200
    else if (title.startsWith(phrase)) score += 100
    else if (title.includes(phrase)) score += 60

    if (tagNames.some((t) => t === phrase)) score += 70
    if (description.includes(phrase)) score += 40
    if (modelName === phrase) score += 60
    else if (modelName.includes(phrase)) score += 35

    // ---- Per-term scoring --------------------------------------------------
    let matchedTerms = 0
    for (const term of terms) {
      let termMatched = false

      if (title === term) { score += 80; termMatched = true }
      else if (title.includes(term)) { score += 50; termMatched = true }

      if (tagNames.some((t) => t === term)) { score += 55; termMatched = true }
      else if (tagNames.some((t) => t.includes(term))) { score += 35; termMatched = true }

      if (description.includes(term)) { score += 15; termMatched = true }
      if (categoryName.includes(term)) { score += 5; termMatched = true }
      if (modelName === term) { score += 40; termMatched = true }
      else if (modelName.includes(term)) { score += 20; termMatched = true }

      if (termMatched) matchedTerms += 1
    }

    // Bonus for matching every query term (full-coverage match)
    if (matchedTerms === terms.length) score += 25

    return { row, score }
  })

  // Sort by relevance desc, then recency desc as tiebreaker
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    return new Date(b.row.created_at).getTime() - new Date(a.row.created_at).getTime()
  })

  // Apply category filter after merge (for tag-matched images the join
  // filter may not have propagated correctly)
  const filtered = categorySlug
    ? scored.filter(({ row }) => joinedOne(row.category)?.slug === categorySlug)
    : scored

  const total = filtered.length
  const paged = filtered.slice(from, from + limit)

  return {
    images: paged.map(({ row }) => formatPublicImage(row)),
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
const SUGGESTION_MAX_QUERY_LENGTH = 120

/**
 * Up to 8 deduplicated suggestion strings derived from image titles and hidden
 * search-tag names. Tag names feed the suggestion list as plain phrases — they
 * are never returned as a labelled field, so a user cannot tell whether a
 * suggestion came from a title or a tag.
 *
 * Uses the anon client so RLS applies (only published images) and so no tag ids
 * or slugs ever leave the server.
 */
export async function fetchSearchSuggestions(rawTerm: string): Promise<string[]> {
  const term = (rawTerm ?? '').replace(/\s+/g, ' ').trim()

  // Empty or absurdly long queries get an immediate empty response
  if (!term || term.length > SUGGESTION_MAX_QUERY_LENGTH) return []

  const safe = sanitizeSearchInput(term)
  if (!safe) return []

  const supabase = createPublicClient()

  // --- 1. Title suggestions -------------------------------------------------
  // A small set of published image titles containing the query term. We take
  // more than the final cap so there is room to deduplicate.
  const titlePromise = supabase
    .from('images')
    .select('title')
    .eq('is_published', true)
    .ilike('title', `%${safe}%`)
    .not('title', 'eq', '')
    .limit(20)

  // --- 2. Tag-name suggestions ---------------------------------------------
  const tagPromise = supabase
    .from('tags')
    .select('name')
    .ilike('name', `%${safe}%`)
    .limit(20)

  const [titleRes, tagRes] = await Promise.all([titlePromise, tagPromise])

  // Soft-fail: if both queries error, return empty rather than 500
  const titleRows: string[] = (titleRes.data ?? [])
    .map((row) => row.title as string)
    .filter(Boolean)
  const tagRows: string[] = (tagRes.data ?? [])
    .map((row) => row.name as string)
    .filter(Boolean)

  // Deduplicate case-insensitively while preserving the first-seen casing.
  const seen = new Set<string>()
  const suggestions: string[] = []
  const normalised = safe.toLowerCase()

  function push(label: string) {
    const key = label.trim().toLowerCase()
    if (!key || seen.has(key)) return
    seen.add(key)
    suggestions.push(label.trim())
  }

  // Titles that start with the query go first (stronger relevance signal)
  for (const title of titleRows) {
    if (title.toLowerCase().startsWith(normalised)) push(title)
  }
  // Tags that start with the query
  for (const tag of tagRows) {
    if (tag.toLowerCase().startsWith(normalised)) push(tag)
  }
  // Then titles that merely contain the query
  for (const title of titleRows) push(title)
  // Then tag names that merely contain the query
  for (const tag of tagRows) push(tag)

  return suggestions.slice(0, SUGGESTION_LIMIT)
}