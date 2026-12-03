import { createPublicClient } from '@/lib/supabase/public'
import { createAdminClient } from '@/lib/supabase/server'
import { parseRedgifsUrl } from '@/lib/utils/redgifs'

export type CollectionVisibility = 'public' | 'unlisted' | 'private'
export type CollectionPostType = 'collection' | 'text' | 'link' | 'photo' | 'redgif'
export type CollectionItemType = 'link' | 'photo' | 'text' | 'redgif'
export type CollectionScope = 'collections' | 'community' | 'all'

const COMMUNITY_POST_TYPES: CollectionPostType[] = ['text', 'link', 'photo', 'redgif']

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
  body: string | null
  post_type: CollectionPostType
  primary_url: string | null
  redgifs_id: string | null
  slug: string
  visibility: CollectionVisibility
  cover_image_url: string | null
  photo_urls?: string[]
  items_count: number
  views: number
  likes_count: number
  comments_count: number
  tags: string[]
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
  preview_image_url?: string | null
  domain?: string | null
  redgifs_id?: string | null
  image_id: string | null
  photo_url: string | null
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  position: number
  created_at: string
}

export type CollectionCommentItem = {
  id: string
  collection_id: string
  user_id: string
  content: string
  created_at: string
  author?: CollectionOwner | null
}

export type CollectionDetailData = CollectionSummary & {
  items: CollectionItem[]
  comments: CollectionCommentItem[]
  isOwner: boolean
  isLiked: boolean
  isFollowingOwner: boolean
  followerCount: number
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

function mapCollectionSummary(row: Record<string, unknown>): CollectionSummary {
  const primaryUrl = typeof row.primary_url === 'string' ? row.primary_url : null
  const rawRedgifsId = typeof row.redgifs_id === 'string' ? row.redgifs_id : null
  const parsedRedgif = rawRedgifsId ? { id: rawRedgifsId } : parseRedgifsUrl(primaryUrl)
  const rawPostType = typeof row.post_type === 'string' ? row.post_type : null

  let postType: CollectionPostType = 'collection'
  if (
    rawPostType === 'text' ||
    rawPostType === 'link' ||
    rawPostType === 'photo' ||
    rawPostType === 'redgif' ||
    rawPostType === 'collection'
  ) {
    postType = rawPostType
  } else if (parsedRedgif) {
    postType = 'redgif'
  }

  return {
    id: String(row.id),
    user_id: String(row.user_id),
    title: String(row.title),
    description: typeof row.description === 'string' ? row.description : null,
    body: typeof row.body === 'string' ? row.body : null,
    post_type: postType,
    primary_url: primaryUrl,
    redgifs_id: parsedRedgif?.id ?? null,
    slug: String(row.slug),
    visibility: (row.visibility as CollectionVisibility) || 'public',
    cover_image_url: typeof row.cover_image_url === 'string' ? row.cover_image_url : null,
    items_count: Number(row.items_count ?? 0),
    views: Number(row.views ?? 0),
    likes_count: Number(row.likes_count ?? 0),
    comments_count: Number(row.comments_count ?? 0),
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    owner: normalizeOwner(row.owner),
  }
}

async function attachPhotoUrls(collections: CollectionSummary[]): Promise<CollectionSummary[]> {
  if (collections.length === 0) return collections
  try {
    const supabase = createPublicClient()
    const ids = collections.map((c) => c.id)
    const { data } = await supabase
      .from('collection_items')
      .select('collection_id, photo_url')
      .in('collection_id', ids)
      .eq('item_type', 'photo')
      .not('photo_url', 'is', null)
      .order('position', { ascending: true })
      .order('created_at', { ascending: false })

    if (!data || data.length === 0) return collections

    const map = new Map<string, string[]>()
    for (const row of data) {
      const cid = String(row.collection_id)
      const url = typeof row.photo_url === 'string' ? row.photo_url : null
      if (!url) continue
      const arr = map.get(cid) || []
      if (!arr.includes(url)) arr.push(url)
      map.set(cid, arr)
    }

    return collections.map((c) => ({
      ...c,
      photo_urls: map.get(c.id) || (c.cover_image_url ? [c.cover_image_url] : []),
    }))
  } catch {
    return collections
  }
}

/**
 * Fetch public collections or community posts with optional scope, pagination & tag filter.
 */
export async function getPublicCollections(options?: {
  scope?: CollectionScope
  query?: string
  tag?: string
  limit?: number
  offset?: number
}): Promise<{ collections: CollectionSummary[]; totalCount: number; error?: string }> {
  const scope = options?.scope ?? 'all'
  const limit = Math.min(Math.max(options?.limit ?? 24, 1), 100)
  const offset = Math.max(options?.offset ?? 0, 0)
  const q = options?.query?.trim()
  const tag = options?.tag?.trim().toLowerCase()

  try {
    const supabase = createPublicClient()
    let req = supabase
      .from('collections')
      .select('*, owner:profiles!collections_user_id_fkey(id, name, avatar_url)', { count: 'exact' })
      .eq('visibility', 'public')
      .order('updated_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (scope === 'collections') {
      req = req.eq('post_type', 'collection')
    } else if (scope === 'community') {
      req = req.in('post_type', COMMUNITY_POST_TYPES)
    }

    if (q) {
      req = req.or(`title.ilike.%${q}%,description.ilike.%${q}%`)
    }

    if (tag) {
      req = req.contains('tags', [tag])
    }

    const { data, count, error } = await req
    if (error) {
      return { collections: [], totalCount: 0, error: error.message }
    }

    const rawCollections = (data || []).map((row) => mapCollectionSummary(row as Record<string, unknown>))
    const collections = await attachPhotoUrls(rawCollections)
    return { collections, totalCount: count ?? collections.length }
  } catch (err) {
    return {
      collections: [],
      totalCount: 0,
      error: err instanceof Error ? err.message : 'Failed to load collections',
    }
  }
}

/**
 * Fetch IDs of collections liked by a user (for highlighting upvotes on the feed).
 */
export async function getUserLikedCollectionIds(userId: string): Promise<string[]> {
  try {
    const supabaseAdmin = await createAdminClient()
    const { data } = await supabaseAdmin
      .from('collection_likes')
      .select('collection_id')
      .eq('user_id', userId)
      .limit(500)
    return (data || []).map((r) => String(r.collection_id))
  } catch {
    return []
  }
}

/**
 * Fetch public collections from creators the given user follows.
 */
export async function getFollowingCollections(
  userId: string,
  limit = 40,
  scope: CollectionScope = 'all'
): Promise<{ collections: CollectionSummary[]; followingIds: string[]; error?: string }> {
  try {
    const supabaseAdmin = await createAdminClient()
    const { data: followRows, error: followErr } = await supabaseAdmin
      .from('user_follows')
      .select('following_id')
      .eq('follower_id', userId)

    if (followErr || !followRows || followRows.length === 0) {
      return { collections: [], followingIds: [] }
    }

    const followingIds = followRows.map((r) => String(r.following_id))
    let req = supabaseAdmin
      .from('collections')
      .select('*, owner:profiles!collections_user_id_fkey(id, name, avatar_url)')
      .eq('visibility', 'public')
      .in('user_id', followingIds)
      .order('updated_at', { ascending: false })
      .limit(limit)

    if (scope === 'collections') {
      req = req.eq('post_type', 'collection')
    } else if (scope === 'community') {
      req = req.in('post_type', COMMUNITY_POST_TYPES)
    }

    const { data, error } = await req

    if (error) {
      return { collections: [], followingIds, error: error.message }
    }

    const rawCollections = (data || []).map((row) => mapCollectionSummary(row as Record<string, unknown>))
    const collections = await attachPhotoUrls(rawCollections)
    return {
      collections,
      followingIds,
    }
  } catch {
    return { collections: [], followingIds: [] }
  }
}

/**
 * Fetch all collections owned by a specific user (includes private & unlisted for the owner).
 */
export async function getUserCollections(
  userId: string,
  includePrivate = false,
  scope: CollectionScope = 'all'
): Promise<{ collections: CollectionSummary[]; error?: string }> {
  try {
    const supabaseAdmin = await createAdminClient()
    let req = supabaseAdmin
      .from('collections')
      .select('*, owner:profiles!collections_user_id_fkey(id, name, avatar_url)')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (!includePrivate) {
      req = req.eq('visibility', 'public')
    }

    if (scope === 'collections') {
      req = req.eq('post_type', 'collection')
    } else if (scope === 'community') {
      req = req.in('post_type', COMMUNITY_POST_TYPES)
    }

    const { data, error } = await req
    if (error) {
      return { collections: [], error: error.message }
    }

    const rawCollections = (data || []).map((row) => mapCollectionSummary(row as Record<string, unknown>))
    const collections = await attachPhotoUrls(rawCollections)
    return {
      collections,
    }
  } catch (err) {
    return {
      collections: [],
      error: err instanceof Error ? err.message : 'Failed to load user collections',
    }
  }
}

/**
 * Fetch a single collection by slug along with its link, photo, text, and RedGIFs items, comments, and social state.
 */
export async function getCollectionBySlug(
  slug: string,
  viewerUserId?: string | null
): Promise<{ data?: CollectionDetailData; error?: string; forbidden?: boolean }> {
  try {
    const supabaseAdmin = await createAdminClient()

    const { data: collection, error: colErr } = await supabaseAdmin
      .from('collections')
      .select('*, owner:profiles!collections_user_id_fkey(id, name, avatar_url)')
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

    let comments: CollectionCommentItem[] = []
    let isLiked = false
    let isFollowingOwner = false
    let followerCount = 0

    try {
      const { data: commentRows } = await supabaseAdmin
        .from('collection_comments')
        .select('id, collection_id, user_id, content, created_at, author:profiles(id, name, avatar_url)')
        .eq('collection_id', collection.id)
        .order('created_at', { ascending: false })
        .limit(100)

      if (commentRows) {
        comments = commentRows.map((c: Record<string, unknown>) => ({
          id: String(c.id),
          collection_id: String(c.collection_id),
          user_id: String(c.user_id),
          content: String(c.content),
          created_at: String(c.created_at),
          author: normalizeOwner(c.author),
        }))
      }
    } catch {}

    try {
      const { count } = await supabaseAdmin
        .from('user_follows')
        .select('*', { count: 'exact', head: true })
        .eq('following_id', collection.user_id)
      followerCount = count ?? 0
    } catch {}

    if (viewerUserId) {
      try {
        const [{ data: likeRow }, { data: followRow }] = await Promise.all([
          supabaseAdmin
            .from('collection_likes')
            .select('collection_id')
            .eq('collection_id', collection.id)
            .eq('user_id', viewerUserId)
            .maybeSingle(),
          viewerUserId !== collection.user_id
            ? supabaseAdmin
                .from('user_follows')
                .select('follower_id')
                .eq('follower_id', viewerUserId)
                .eq('following_id', collection.user_id)
                .maybeSingle()
            : Promise.resolve({ data: null }),
        ])
        isLiked = Boolean(likeRow)
        isFollowingOwner = Boolean(followRow)
      } catch {}
    }

    const summary = mapCollectionSummary(collection as Record<string, unknown>)
    const normalizedItems: CollectionItem[] = (items || []).map((it: Record<string, unknown>) => {
      const url = typeof it.url === 'string' ? it.url : null
      const parsedRedgif =
        typeof it.redgifs_id === 'string'
          ? { id: it.redgifs_id }
          : parseRedgifsUrl(url)
      return {
        ...(it as CollectionItem),
        redgifs_id: parsedRedgif?.id ?? null,
        item_type: parsedRedgif && it.item_type === 'link' ? 'redgif' : (it.item_type as CollectionItemType),
      }
    })

    return {
      data: {
        ...summary,
        comments_count: summary.comments_count || comments.length,
        items: normalizedItems,
        comments,
        isOwner,
        isLiked,
        isFollowingOwner,
        followerCount,
      },
    }
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Failed to load collection',
    }
  }
}

/**
 * Fetch public collections & community posts for sitemap generation.
 */
export async function getPublicCollectionsForSitemap(): Promise<
  Array<{ slug: string; post_type: CollectionPostType; updated_at: string; cover_image_url: string | null }>
> {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('collections')
      .select('slug, post_type, updated_at, cover_image_url')
      .eq('visibility', 'public')
      .order('updated_at', { ascending: false })
      .limit(500)

    if (error || !data) return []
    return data.map((row) => ({
      slug: String(row.slug),
      post_type: (row.post_type as CollectionPostType) || 'collection',
      updated_at: String(row.updated_at),
      cover_image_url: typeof row.cover_image_url === 'string' ? row.cover_image_url : null,
    }))
  } catch {
    return []
  }
}
