'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import crypto from 'node:crypto'
import { parseRedgifsUrl } from '@/lib/utils/redgifs'
import {
  getPublicCollections,
  type CollectionScope,
  type CollectionVisibility,
  type CollectionPostType,
  type CollectionSummary,
  type CollectionItem,
  type CollectionCommentItem,
} from '@/lib/data/collection-queries'

const VALID_VISIBILITIES = new Set<CollectionVisibility>(['public', 'unlisted', 'private'])
const VALID_POST_TYPES = new Set<CollectionPostType>(['collection', 'text', 'link', 'photo', 'redgif'])
const VALID_REPORT_REASONS = new Set([
  'broken_link',
  'spam',
  'non_consensual',
  'underage',
  'copyright',
  'other',
])

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  const suffix = crypto.randomBytes(4).toString('hex')
  return `${base || 'post'}-${suffix}`
}

function normalizeTags(rawTags?: string[]): string[] {
  if (!Array.isArray(rawTags)) return []
  const cleaned = rawTags
    .map((t) =>
      t
        .trim()
        .toLowerCase()
        .replace(/^#+/, '')
        .replace(/[^a-z0-9-_ ]+/g, '')
        .slice(0, 28)
    )
    .filter(Boolean)
  return Array.from(new Set(cleaned)).slice(0, 5)
}

function isBlockedHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true
  }
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number)
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true
    }
  }
  return false
}

function validateHttpUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(withProto)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    if (isBlockedHostname(parsed.hostname)) return null
    return parsed.toString()
  } catch {
    return null
  }
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .trim()
}

async function fetchLinkMetadata(targetUrl: string): Promise<{
  title: string | null
  previewImageUrl: string | null
  domain: string
}> {
  let domain = 'link'
  try {
    domain = new URL(targetUrl).hostname.replace(/^www\./, '')
  } catch {}

  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)
    const res = await fetch(targetUrl, {
      method: 'GET',
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'user-agent': 'Mozilla/5.0 (compatible; HotPicsHubBot/1.0)',
        accept: 'text/html,application/xhtml+xml',
      },
    })
    clearTimeout(timer)

    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('text/html')) {
      return { title: null, previewImageUrl: null, domain }
    }

    const html = (await res.text()).slice(0, 64_000)

    const ogTitleMatch =
      html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i)
    const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)

    const ogImageMatch =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)

    const rawTitle = ogTitleMatch?.[1] || titleTagMatch?.[1] || null
    const title = rawTitle ? decodeHtmlEntities(rawTitle).slice(0, 160) : null

    let previewImageUrl: string | null = null
    if (ogImageMatch?.[1]) {
      try {
        const resolved = new URL(ogImageMatch[1].trim(), targetUrl)
        if ((resolved.protocol === 'http:' || resolved.protocol === 'https:') && !isBlockedHostname(resolved.hostname)) {
          previewImageUrl = resolved.toString()
        }
      } catch {}
    }

    return { title, previewImageUrl, domain }
  } catch {
    return { title: null, previewImageUrl: null, domain }
  }
}

export async function createCollection(input: {
  title: string
  description?: string
  body?: string
  postType?: CollectionPostType
  url?: string
  visibility?: CollectionVisibility
  tags?: string[]
}): Promise<{ data?: CollectionSummary; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Please log in to post.' }
  }

  const title = input.title.trim()
  if (!title || title.length > 120) {
    return { error: 'Title must be between 1 and 120 characters.' }
  }

  const rawBody = (input.body ?? input.description ?? '').trim()
  const body = rawBody || null
  if (body && body.length > 5000) {
    return { error: 'Post text must be 5,000 characters or fewer.' }
  }
  const description = body ? body.slice(0, 600) : null

  const visibility: CollectionVisibility =
    input.visibility && VALID_VISIBILITIES.has(input.visibility) ? input.visibility : 'public'

  const tags = normalizeTags(input.tags)
  const slug = slugifyTitle(title)
  const supabaseAdmin = await createAdminClient()

  // Optional initial link / RedGIFs URL
  let validatedUrl: string | null = null
  let parsedRedgif: ReturnType<typeof parseRedgifsUrl> = null
  let linkMeta: { title: string | null; previewImageUrl: string | null; domain: string } | null = null

  if (input.url && input.url.trim()) {
    validatedUrl = validateHttpUrl(input.url)
    if (!validatedUrl) {
      return { error: 'Please enter a valid public http:// or https:// URL.' }
    }
    parsedRedgif = parseRedgifsUrl(validatedUrl)
    linkMeta = await fetchLinkMetadata(validatedUrl)
  }

  let resolvedPostType: CollectionPostType =
    input.postType && VALID_POST_TYPES.has(input.postType) ? input.postType : 'collection'

  if (parsedRedgif) {
    resolvedPostType = 'redgif'
  } else if (validatedUrl) {
    resolvedPostType = 'link'
  } else if (!input.postType && body) {
    resolvedPostType = 'text'
  }

  const insertPayload: Record<string, unknown> = {
    user_id: user.id,
    title,
    description,
    body,
    post_type: resolvedPostType,
    primary_url: validatedUrl,
    redgifs_id: parsedRedgif?.id ?? null,
    cover_image_url: linkMeta?.previewImageUrl ?? null,
    slug,
    visibility,
    tags,
  }

  let { data, error } = await supabaseAdmin
    .from('collections')
    .insert(insertPayload)
    .select('*')
    .single()

  // Graceful fallback if newer migration columns aren't applied yet
  if (error && (error.message?.includes('post_type') || error.message?.includes('body') || error.message?.includes('tags'))) {
    const retry = await supabaseAdmin
      .from('collections')
      .insert({
        user_id: user.id,
        title,
        description,
        slug,
        visibility,
      })
      .select('*')
      .single()
    data = retry.data
    error = retry.error
  }

  if (error || !data) {
    return { error: error?.message || 'Failed to create post.' }
  }

  // If a link or RedGIFs URL was attached at creation, insert it as the first item too
  if (validatedUrl) {
    const itemTitle = linkMeta?.title || (parsedRedgif ? `RedGIFs: ${parsedRedgif.id}` : linkMeta?.domain || title)
    const itemPayload: Record<string, unknown> = {
      collection_id: data.id,
      user_id: user.id,
      item_type: parsedRedgif ? 'redgif' : 'link',
      title: itemTitle.slice(0, 160),
      note: body ? body.slice(0, 400) : null,
      url: validatedUrl,
      preview_image_url: linkMeta?.previewImageUrl ?? null,
      domain: linkMeta?.domain ?? (parsedRedgif ? 'redgifs.com' : null),
      redgifs_id: parsedRedgif?.id ?? null,
    }

    const { error: itemErr } = await supabaseAdmin.from('collection_items').insert(itemPayload)
    if (itemErr) {
      // Fallback if DB only allows 'link' before running collections-reddit-migration.sql
      await supabaseAdmin.from('collection_items').insert({
        collection_id: data.id,
        user_id: user.id,
        item_type: 'link',
        title: itemTitle.slice(0, 160),
        note: body ? body.slice(0, 400) : null,
        url: validatedUrl,
      })
    }
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  return {
    data: {
      ...(data as CollectionSummary),
      body: (data.body as string | null) ?? body,
      post_type: (data.post_type as CollectionPostType) || resolvedPostType,
      primary_url: (data.primary_url as string | null) ?? validatedUrl,
      redgifs_id: (data.redgifs_id as string | null) ?? parsedRedgif?.id ?? null,
      likes_count: Number(data.likes_count ?? 0),
      comments_count: Number(data.comments_count ?? 0),
      items_count: validatedUrl ? 1 : Number(data.items_count ?? 0),
      tags: Array.isArray(data.tags) ? data.tags : tags,
    },
  }
}

export async function updateCollection(
  collectionId: string,
  input: {
    title?: string
    description?: string | null
    body?: string | null
    visibility?: CollectionVisibility
    tags?: string[]
    cover_image_url?: string | null
  }
): Promise<{ data?: CollectionSummary; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const supabaseAdmin = await createAdminClient()
  const { data: existing } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, slug')
    .eq('id', collectionId)
    .maybeSingle()

  if (!existing || existing.user_id !== user.id) {
    return { error: 'Collection not found or permission denied.' }
  }

  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() }

  if (typeof input.title === 'string') {
    const t = input.title.trim()
    if (!t || t.length > 120) return { error: 'Title must be 1–120 characters.' }
    patch.title = t
  }

  if (input.body !== undefined) {
    const b = input.body ? input.body.trim() : null
    if (b && b.length > 5000) return { error: 'Post text must be 5,000 characters or fewer.' }
    patch.body = b
    patch.description = b ? b.slice(0, 600) : null
  } else if (input.description !== undefined) {
    const d = input.description ? input.description.trim() : null
    if (d && d.length > 600) return { error: 'Description must be 600 characters or fewer.' }
    patch.description = d
  }

  if (input.visibility !== undefined) {
    if (!VALID_VISIBILITIES.has(input.visibility)) return { error: 'Invalid visibility option.' }
    patch.visibility = input.visibility
  }

  if (input.tags !== undefined) {
    patch.tags = normalizeTags(input.tags)
  }

  if (input.cover_image_url !== undefined) {
    patch.cover_image_url = input.cover_image_url
  }

  const { data, error } = await supabaseAdmin
    .from('collections')
    .update(patch)
    .eq('id', collectionId)
    .select('*')
    .single()

  if (error || !data) {
    return { error: error?.message || 'Failed to update collection.' }
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${existing.slug}`)
  return {
    data: {
      ...(data as CollectionSummary),
      likes_count: Number(data.likes_count ?? 0),
      comments_count: Number(data.comments_count ?? 0),
      tags: Array.isArray(data.tags) ? data.tags : [],
    },
  }
}

export async function setCollectionCover(
  collectionId: string,
  photoUrl: string
): Promise<{ success?: boolean; error?: string }> {
  const validated = validateHttpUrl(photoUrl)
  if (!validated) return { error: 'Invalid cover photo URL.' }
  const res = await updateCollection(collectionId, { cover_image_url: validated })
  if (res.error) return { error: res.error }
  return { success: true }
}

export async function deleteCollection(collectionId: string): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const supabaseAdmin = await createAdminClient()
  const { data: existing } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, slug')
    .eq('id', collectionId)
    .maybeSingle()

  if (!existing || existing.user_id !== user.id) {
    return { error: 'Collection not found or permission denied.' }
  }

  const { data: photoItems } = await supabaseAdmin
    .from('collection_items')
    .select('cloudinary_public_id')
    .eq('collection_id', collectionId)
    .eq('item_type', 'photo')
    .not('cloudinary_public_id', 'is', null)

  const { error } = await supabaseAdmin
    .from('collections')
    .delete()
    .eq('id', collectionId)

  if (error) {
    return { error: error.message }
  }

  if (photoItems && photoItems.length > 0) {
    await Promise.allSettled(
      photoItems
        .map((p) => p.cloudinary_public_id)
        .filter((id): id is string => Boolean(id))
        .map((publicId) => cloudinary.uploader.destroy(publicId))
    )
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${existing.slug}`)
  return { success: true }
}

export async function addLinkToCollection(input: {
  collectionId: string
  url: string
  title?: string
  note?: string
}): Promise<{ data?: CollectionItem; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to add links.' }

  const validatedUrl = validateHttpUrl(input.url)
  if (!validatedUrl) {
    return { error: 'Please enter a valid public http:// or https:// URL.' }
  }

  const supabaseAdmin = await createAdminClient()
  const { data: collection } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, slug, primary_url, redgifs_id')
    .eq('id', input.collectionId)
    .maybeSingle()

  if (!collection || collection.user_id !== user.id) {
    return { error: 'Collection not found or permission denied.' }
  }

  const parsedRedgif = parseRedgifsUrl(validatedUrl)
  const meta = await fetchLinkMetadata(validatedUrl)
  let title =
    input.title?.trim() ||
    meta.title ||
    (parsedRedgif ? `RedGIFs: ${parsedRedgif.id}` : meta.domain || 'Saved Link')
  if (title.length > 160) title = title.slice(0, 160)

  const note = input.note?.trim() || null
  if (note && note.length > 400) {
    return { error: 'Note must be 400 characters or fewer.' }
  }

  let { data, error } = await supabaseAdmin
    .from('collection_items')
    .insert({
      collection_id: collection.id,
      user_id: user.id,
      item_type: parsedRedgif ? 'redgif' : 'link',
      title,
      note,
      url: validatedUrl,
      preview_image_url: meta.previewImageUrl,
      domain: parsedRedgif ? 'redgifs.com' : meta.domain,
      redgifs_id: parsedRedgif?.id ?? null,
    })
    .select('*')
    .single()

  if (error && (error.message?.includes('redgif') || error.message?.includes('preview_image_url') || error.message?.includes('domain'))) {
    const retry = await supabaseAdmin
      .from('collection_items')
      .insert({
        collection_id: collection.id,
        user_id: user.id,
        item_type: 'link',
        title,
        note,
        url: validatedUrl,
      })
      .select('*')
      .single()
    data = retry.data
    error = retry.error
  }

  if (error || !data) {
    return { error: error?.message || 'Failed to save link.' }
  }

  // If this is a RedGIFs link and collection doesn't have a redgifs_id yet, set it for feed preview
  if (parsedRedgif && !collection.redgifs_id) {
    await supabaseAdmin
      .from('collections')
      .update({
        redgifs_id: parsedRedgif.id,
        primary_url: collection.primary_url || validatedUrl,
      })
      .eq('id', collection.id)
      .then(() => {}, () => {})
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${collection.slug}`)
  return {
    data: {
      ...(data as CollectionItem),
      redgifs_id: parsedRedgif?.id ?? (data.redgifs_id as string | null) ?? null,
      item_type: parsedRedgif ? 'redgif' : (data.item_type as CollectionItem['item_type']),
    },
  }
}

export async function addTextToCollection(input: {
  collectionId: string
  title?: string
  note: string
}): Promise<{ data?: CollectionItem; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to add text.' }

  const note = input.note.trim()
  if (!note || note.length > 400) {
    return { error: 'Text note must be between 1 and 400 characters.' }
  }

  const supabaseAdmin = await createAdminClient()
  const { data: collection } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, slug')
    .eq('id', input.collectionId)
    .maybeSingle()

  if (!collection || collection.user_id !== user.id) {
    return { error: 'Collection not found or permission denied.' }
  }

  const title = input.title?.trim().slice(0, 160) || null

  const { data, error } = await supabaseAdmin
    .from('collection_items')
    .insert({
      collection_id: collection.id,
      user_id: user.id,
      item_type: 'text',
      title,
      note,
    })
    .select('*')
    .single()

  if (error || !data) {
    return { error: error?.message || 'Failed to add text block. Make sure collections-reddit-migration.sql is applied.' }
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${collection.slug}`)
  return { data: data as CollectionItem }
}

export async function addPhotoUrlToCollection(input: {
  collectionId: string
  photoUrl: string
  title?: string
  note?: string
  imageId?: string
}): Promise<{ data?: CollectionItem; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to add photos.' }

  const validatedUrl = validateHttpUrl(input.photoUrl)
  if (!validatedUrl) {
    return { error: 'Please enter a valid photo URL.' }
  }

  const supabaseAdmin = await createAdminClient()
  const { data: collection } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, slug')
    .eq('id', input.collectionId)
    .maybeSingle()

  if (!collection || collection.user_id !== user.id) {
    return { error: 'Collection not found or permission denied.' }
  }

  const title = input.title?.trim().slice(0, 160) || 'Photo'
  const note = input.note?.trim().slice(0, 400) || null

  const { data, error } = await supabaseAdmin
    .from('collection_items')
    .insert({
      collection_id: collection.id,
      user_id: user.id,
      item_type: 'photo',
      title,
      note,
      photo_url: validatedUrl,
      image_id: input.imageId || null,
    })
    .select('*')
    .single()

  if (error || !data) {
    return { error: error?.message || 'Failed to add photo.' }
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${collection.slug}`)
  return { data: data as CollectionItem }
}

export async function deleteCollectionItem(itemId: string): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const supabaseAdmin = await createAdminClient()
  const { data: item } = await supabaseAdmin
    .from('collection_items')
    .select('id, user_id, collection_id, cloudinary_public_id, collections(slug)')
    .eq('id', itemId)
    .maybeSingle()

  if (!item || item.user_id !== user.id) {
    return { error: 'Item not found or permission denied.' }
  }

  const { error } = await supabaseAdmin
    .from('collection_items')
    .delete()
    .eq('id', itemId)

  if (error) {
    return { error: error.message }
  }

  if (item.cloudinary_public_id) {
    await cloudinary.uploader.destroy(item.cloudinary_public_id).catch(() => {})
  }

  const colObj = Array.isArray(item.collections) ? item.collections[0] : item.collections
  const slug = colObj && typeof colObj === 'object' && 'slug' in colObj ? String(colObj.slug) : null

  revalidatePath('/collections')
  revalidatePath('/community')
  if (slug) revalidatePath(`/collections/${slug}`)
  return { success: true }
}

export async function reorderCollectionItem(
  itemId: string,
  direction: 'up' | 'down'
): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const supabaseAdmin = await createAdminClient()
  const { data: target } = await supabaseAdmin
    .from('collection_items')
    .select('id, user_id, collection_id')
    .eq('id', itemId)
    .maybeSingle()

  if (!target || target.user_id !== user.id) {
    return { error: 'Permission denied.' }
  }

  const { data: allItems } = await supabaseAdmin
    .from('collection_items')
    .select('id, position, created_at')
    .eq('collection_id', target.collection_id)
    .order('position', { ascending: true })
    .order('created_at', { ascending: false })

  if (!allItems || allItems.length < 2) return { success: true }

  const idx = allItems.findIndex((i) => i.id === itemId)
  if (idx === -1) return { error: 'Item not found.' }

  const swapIdx = direction === 'up' ? idx - 1 : idx + 1
  if (swapIdx < 0 || swapIdx >= allItems.length) return { success: true }

  const reordered = [...allItems]
  const [moved] = reordered.splice(idx, 1)
  reordered.splice(swapIdx, 0, moved)

  await Promise.all(
    reordered.map((row, pos) =>
      supabaseAdmin.from('collection_items').update({ position: pos }).eq('id', row.id)
    )
  )

  return { success: true }
}

export async function incrementCollectionView(collectionId: string): Promise<void> {
  try {
    const supabaseAdmin = await createAdminClient()
    const { data } = await supabaseAdmin
      .from('collections')
      .select('views')
      .eq('id', collectionId)
      .maybeSingle()
    if (!data) return
    await supabaseAdmin
      .from('collections')
      .update({ views: Number(data.views ?? 0) + 1 })
      .eq('id', collectionId)
  } catch {}
}

export async function toggleCollectionLike(
  collectionId: string
): Promise<{ liked?: boolean; likesCount?: number; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to upvote posts.' }

  const supabaseAdmin = await createAdminClient()
  const { data: existing } = await supabaseAdmin
    .from('collection_likes')
    .select('collection_id')
    .eq('collection_id', collectionId)
    .eq('user_id', user.id)
    .maybeSingle()

  if (existing) {
    const { error } = await supabaseAdmin
      .from('collection_likes')
      .delete()
      .eq('collection_id', collectionId)
      .eq('user_id', user.id)
    if (error) return { error: error.message }
  } else {
    const { error } = await supabaseAdmin
      .from('collection_likes')
      .insert({ collection_id: collectionId, user_id: user.id })
    if (error) return { error: error.message }
  }

  const { data: col } = await supabaseAdmin
    .from('collections')
    .select('likes_count, slug')
    .eq('id', collectionId)
    .maybeSingle()

  revalidatePath('/collections')
  revalidatePath('/community')
  if (col?.slug) revalidatePath(`/collections/${col.slug}`)

  return {
    liked: !existing,
    likesCount: Number(col?.likes_count ?? 0),
  }
}

export async function addCollectionComment(
  collectionId: string,
  content: string
): Promise<{ data?: CollectionCommentItem; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to comment.' }

  const trimmed = content.trim()
  if (!trimmed || trimmed.length > 500) {
    return { error: 'Comment must be between 1 and 500 characters.' }
  }

  const supabaseAdmin = await createAdminClient()
  const { data: col } = await supabaseAdmin
    .from('collections')
    .select('id, user_id, visibility, slug')
    .eq('id', collectionId)
    .maybeSingle()

  if (!col || (col.visibility === 'private' && col.user_id !== user.id)) {
    return { error: 'Collection not found.' }
  }

  const { data, error } = await supabaseAdmin
    .from('collection_comments')
    .insert({
      collection_id: collectionId,
      user_id: user.id,
      content: trimmed,
    })
    .select('id, collection_id, user_id, content, created_at, author:profiles(id, name, avatar_url)')
    .single()

  if (error || !data) {
    return { error: error?.message || 'Failed to post comment.' }
  }

  const authorRaw = Array.isArray(data.author) ? data.author[0] : data.author
  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/collections/${col.slug}`)

  return {
    data: {
      id: String(data.id),
      collection_id: String(data.collection_id),
      user_id: String(data.user_id),
      content: String(data.content),
      created_at: String(data.created_at),
      author: authorRaw
        ? {
            id: String(authorRaw.id),
            name: authorRaw.name ?? null,
            avatar_url: authorRaw.avatar_url ?? null,
          }
        : null,
    },
  }
}

export async function deleteCollectionComment(commentId: string): Promise<{ success?: boolean; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const supabaseAdmin = await createAdminClient()
  const { data: existing } = await supabaseAdmin
    .from('collection_comments')
    .select('id, user_id')
    .eq('id', commentId)
    .maybeSingle()

  if (!existing || existing.user_id !== user.id) {
    return { error: 'Permission denied.' }
  }

  const { error } = await supabaseAdmin
    .from('collection_comments')
    .delete()
    .eq('id', commentId)

  if (error) return { error: error.message }
  revalidatePath('/collections')
  revalidatePath('/community')
  return { success: true }
}

export async function toggleFollowUser(
  targetUserId: string
): Promise<{ following?: boolean; followerCount?: number; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to follow contributors.' }
  if (user.id === targetUserId) return { error: 'You cannot follow yourself.' }

  const supabaseAdmin = await createAdminClient()
  const { data: existing } = await supabaseAdmin
    .from('user_follows')
    .select('follower_id')
    .eq('follower_id', user.id)
    .eq('following_id', targetUserId)
    .maybeSingle()

  if (existing) {
    const { error } = await supabaseAdmin
      .from('user_follows')
      .delete()
      .eq('follower_id', user.id)
      .eq('following_id', targetUserId)
    if (error) return { error: error.message }
  } else {
    const { error } = await supabaseAdmin
      .from('user_follows')
      .insert({ follower_id: user.id, following_id: targetUserId })
    if (error) return { error: error.message }
  }

  const { count } = await supabaseAdmin
    .from('user_follows')
    .select('*', { count: 'exact', head: true })
    .eq('following_id', targetUserId)

  revalidatePath('/collections')
  revalidatePath('/community')
  revalidatePath(`/user/${targetUserId}`)
  return { following: !existing, followerCount: count ?? 0 }
}

export async function getUserFollowStats(
  targetUserId: string,
  viewerUserId?: string | null
): Promise<{ followerCount: number; isFollowing: boolean }> {
  try {
    const supabaseAdmin = await createAdminClient()
    const [{ count }, followRow] = await Promise.all([
      supabaseAdmin
        .from('user_follows')
        .select('*', { count: 'exact', head: true })
        .eq('following_id', targetUserId),
      viewerUserId && viewerUserId !== targetUserId
        ? supabaseAdmin
            .from('user_follows')
            .select('follower_id')
            .eq('follower_id', viewerUserId)
            .eq('following_id', targetUserId)
            .maybeSingle()
        : Promise.resolve({ data: null }),
    ])
    return { followerCount: count ?? 0, isFollowing: Boolean(followRow?.data) }
  } catch {
    return { followerCount: 0, isFollowing: false }
  }
}

export async function cloneCollection(
  sourceCollectionId: string
): Promise<{ slug?: string; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Please log in to copy this collection.' }

  const supabaseAdmin = await createAdminClient()
  const { data: source } = await supabaseAdmin
    .from('collections')
    .select('*')
    .eq('id', sourceCollectionId)
    .maybeSingle()

  if (!source || (source.visibility === 'private' && source.user_id !== user.id)) {
    return { error: 'Collection not found.' }
  }

  const newTitle = `${source.title} (Copy)`.slice(0, 120)
  const newSlug = slugifyTitle(source.title)

  const { data: created, error: createErr } = await supabaseAdmin
    .from('collections')
    .insert({
      user_id: user.id,
      title: newTitle,
      description: source.description,
      body: source.body ?? null,
      post_type: source.post_type ?? 'collection',
      primary_url: source.primary_url ?? null,
      redgifs_id: source.redgifs_id ?? null,
      slug: newSlug,
      visibility: 'private',
      cover_image_url: source.cover_image_url,
      tags: Array.isArray(source.tags) ? source.tags : [],
    })
    .select('id, slug')
    .single()

  if (createErr || !created) {
    return { error: createErr?.message || 'Failed to clone collection.' }
  }

  const { data: items } = await supabaseAdmin
    .from('collection_items')
    .select('item_type, title, note, url, preview_image_url, domain, redgifs_id, image_id, photo_url, width, height, position')
    .eq('collection_id', source.id)
    .order('position', { ascending: true })

  if (items && items.length > 0) {
    await supabaseAdmin.from('collection_items').insert(
      items.map((item) => ({
        collection_id: created.id,
        user_id: user.id,
        item_type: item.item_type,
        title: item.title,
        note: item.note,
        url: item.url,
        preview_image_url: item.preview_image_url ?? null,
        domain: item.domain ?? null,
        redgifs_id: item.redgifs_id ?? null,
        image_id: item.image_id,
        photo_url: item.photo_url,
        width: item.width,
        height: item.height,
        position: item.position,
      }))
    )
  }

  revalidatePath('/collections')
  revalidatePath('/community')
  return { slug: created.slug }
}

export async function reportCollectionContent(input: {
  collectionId: string
  itemId?: string
  reason: string
  details?: string
}): Promise<{ success?: boolean; error?: string }> {
  if (!VALID_REPORT_REASONS.has(input.reason)) {
    return { error: 'Please select a valid report reason.' }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const supabaseAdmin = await createAdminClient()
  const { error } = await supabaseAdmin.from('collection_reports').insert({
    collection_id: input.collectionId,
    item_id: input.itemId || null,
    reporter_id: user?.id || null,
    reason: input.reason,
    details: input.details?.trim().slice(0, 500) || null,
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}

export async function getMyCollectionsForPicker(): Promise<{
  collections: Array<{ id: string; title: string; slug: string; visibility: CollectionVisibility; items_count: number }>
  error?: string
}> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { collections: [], error: 'Not logged in' }

  const supabaseAdmin = await createAdminClient()
  const { data, error } = await supabaseAdmin
    .from('collections')
    .select('id, title, slug, visibility, items_count')
    .eq('user_id', user.id)
    .eq('post_type', 'collection')
    .order('updated_at', { ascending: false })
    .limit(50)

  if (error || !data) {
    return { collections: [], error: error?.message }
  }

  return {
    collections: data.map((row) => ({
      id: String(row.id),
      title: String(row.title),
      slug: String(row.slug),
      visibility: (row.visibility as CollectionVisibility) || 'public',
      items_count: Number(row.items_count ?? 0),
    })),
  }
}

export async function loadMorePublicCollections(options: {
  scope?: CollectionScope
  offset: number
  limit?: number
  query?: string
  tag?: string
}) {
  return getPublicCollections(options)
}
