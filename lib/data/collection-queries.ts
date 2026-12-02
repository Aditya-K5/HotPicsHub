import { createPublicClient } from '@/lib/supabase/public'
import { createAdminClient } from '@/lib/supabase/server'

export type CollectionVisibility = 'public' | 'unlisted' | 'private'
export type CollectionItemType = 'link' | 'photo'

export type CollectionOwner = {
  id: string
  name: string | null
  avatar_url: string | null
}

export type CollectionSummary = {
  id: string
  user_id: string
  title: string
  description: string | null
  slug: string
  visibility: CollectionVisibility
  cover_image_url: string | null
  items_count: number
  views: number
  created_at: string
  updated_at: string
  owner?: CollectionOwner | null
}

export type CollectionItem = {
  id: string
  collection_id: string
  user_id: string
  item_type: CollectionItemType
  title: string | null
  note: string | null
  url: string | null
  image_id: string | null
  photo_url: string | null
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  position: number
  created_at: string
}

export type CollectionDetailData = CollectionSummary & {
  items: CollectionItem[]
  isOwner: boolean
}

function normalizeOwner(raw: unknown): CollectionOwner | null {
  if (!raw) return null
  const row = Array.isArray(raw) ? raw[0] : raw
  if (!row || typeof row !== 'object') return null
  const r = row as Record<string, unknown>
  if (!r.id) return null
  return {
    id: String(r.id),
    name: typeof r.name === 'string' ? r.name : null,
    avatar_url: typeof r.avatar_url === 'string' ? r.avatar_url : null,
  }
}

/**
 * Fetch public collections for the /collections directory.
 */
export async function getPublicCollections(options?: {
  query?: string
  limit?: number
  offset?: number
}): Promise<{ collections: CollectionSummary[]; error?: string }> {
  const limit = Math.min(Math.max(options?.limit ?? 40, 1), 100)
  const offset = Math.max(options?.offset ?? 0, 0)
  const q = options?.query?.trim()

  try {
    const supabase = createPublicClient()
    let req = supabase
      .from('collections')
      .select('id, user_id, title, description, slug, visibility, cover_image_url, items_count, views, created_at, updated_at, owner:profiles(id, name, avatar_url)')
      .eq('visibility', 'public')
      .order('updated_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (q) {
      req = req.or(`title.ilike.%${q}%,description.ilike.%${q}%`)
    }

    const { data, error } = await req
    if (error) {
      return { collections: [], error: error.message }
    }

    const collections: CollectionSummary[] = (data || []).map((row: Record<string, unknown>) => ({
      id: String(row.id),
      user_id: String(row.user_id),
      title: String(row.title),
      description: typeof row.description === 'string' ? row.description : null,
      slug: String(row.slug),
      visibility: (row.visibility as CollectionVisibility) || 'public',
      cover_image_url: typeof row.cover_image_url === 'string' ? row.cover_image_url : null,
      items_count: Number(row.items_count ?? 0),
      views: Number(row.views ?? 0),
      created_at: String(row.created_at),
      updated_at: String(row.updated_at),
      owner: normalizeOwner(row.owner),
    }))

    return { collections }
  } catch (err) {
    return {
      collections: [],
      error: err instanceof Error ? err.message : 'Failed to load collections',
    }
  }
}

/**
 * Fetch all collections owned by a specific user (includes private & unlisted for the owner).
 */
export async function getUserCollections(
  userId: string,
  includePrivate = false
): Promise<{ collections: CollectionSummary[]; error?: string }> {
  try {
    const supabaseAdmin = await createAdminClient()
    let req = supabaseAdmin
      .from('collections')
      .select('id, user_id, title, description, slug, visibility, cover_image_url, items_count, views, created_at, updated_at, owner:profiles(id, name, avatar_url)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (!includePrivate) {
      req = req.eq('visibility', 'public')
    }

    const { data, error } = await req
    if (error) {
      return { collections: [], error: error.message }
    }

    const collections: CollectionSummary[] = (data || []).map((row: Record<string, unknown>) => ({
      id: String(row.id),
      user_id: String(row.user_id),
      title: String(row.title),
      description: typeof row.description === 'string' ? row.description : null,
      slug: String(row.slug),
      visibility: (row.visibility as CollectionVisibility) || 'public',
      cover_image_url: typeof row.cover_image_url === 'string' ? row.cover_image_url : null,
      items_count: Number(row.items_count ?? 0),
      views: Number(row.views ?? 0),
      created_at: String(row.created_at),
      updated_at: String(row.updated_at),
      owner: normalizeOwner(row.owner),
    }))

    return { collections }
  } catch (err) {
    return {
      collections: [],
      error: err instanceof Error ? err.message : 'Failed to load user collections',
    }
  }
}

/**
 * Fetch a single collection by slug along with its link & photo items.
 * Enforces visibility: public & unlisted are readable by anyone with the link;
 * private is readable only by its owner.
 */
export async function getCollectionBySlug(
  slug: string,
  viewerUserId?: string | null
): Promise<{ data?: CollectionDetailData; error?: string; forbidden?: boolean }> {
  try {
    const supabaseAdmin = await createAdminClient()

    const { data: collection, error: colErr } = await supabaseAdmin
      .from('collections')
      .select('id, user_id, title, description, slug, visibility, cover_image_url, items_count, views, created_at, updated_at, owner:profiles(id, name, avatar_url)')
      .eq('slug', slug)
      .maybeSingle()

    if (colErr || !collection) {
      return { error: 'Collection not found' }
    }

    const isOwner = Boolean(viewerUserId && viewerUserId === collection.user_id)
    if (collection.visibility === 'private' && !isOwner) {
      return { error: 'This collection is private.', forbidden: true }
    }

    const { data: items, error: itemsErr } = await supabaseAdmin
      .from('collection_items')
      .select('*')
      .eq('collection_id', collection.id)
      .order('position', { ascending: true })
      .order('created_at', { ascending: false })

    if (itemsErr) {
      return { error: itemsErr.message }
    }

    if (!isOwner) {
      await supabaseAdmin
        .from('collections')
        .update({ views: Number(collection.views ?? 0) + 1 })
        .eq('id', collection.id)
    }

    return {
      data: {
        id: String(collection.id),
        user_id: String(collection.user_id),
        title: String(collection.title),
        description: typeof collection.description === 'string' ? collection.description : null,
        slug: String(collection.slug),
        visibility: (collection.visibility as CollectionVisibility) || 'public',
        cover_image_url: typeof collection.cover_image_url === 'string' ? collection.cover_image_url : null,
        items_count: Number(collection.items_count ?? 0),
        views: Number(collection.views ?? 0) + (isOwner ? 0 : 1),
        created_at: String(collection.created_at),
        updated_at: String(collection.updated_at),
        owner: normalizeOwner(collection.owner),
        items: (items || []) as CollectionItem[],
        isOwner,
      },
    }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Failed to load collection',
    }
  }
}
