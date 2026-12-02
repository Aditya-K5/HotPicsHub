'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import crypto from 'node:crypto'
import type { CollectionVisibility, CollectionSummary, CollectionItem } from '@/lib/data/collection-queries'

const VALID_VISIBILITIES = new Set<CollectionVisibility>(['public', 'unlisted', 'private'])

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  const suffix = crypto.randomBytes(4).toString('hex')
  return `${base || 'collection'}-${suffix}`
}

function validateHttpUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(withProto)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    return parsed.toString()
  } catch {
    return null
  }
}

export async function createCollection(input: {
  title: string
  description?: string
  visibility?: CollectionVisibility
}): Promise<{ data?: CollectionSummary; error?: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { error: 'Please log in to create a collection.' }
  }

  const title = input.title.trim()
  if (!title || title.length > 120) {
    return { error: 'Collection title must be between 1 and 120 characters.' }
  }

  const description = input.description?.trim() || null
  if (description && description.length > 600) {
    return { error: 'Description must be 600 characters or fewer.' }
  }

  const visibility: CollectionVisibility =
    input.visibility && VALID_VISIBILITIES.has(input.visibility) ? input.visibility : 'public'

  const slug = slugifyTitle(title)
  const supabaseAdmin = await createAdminClient()

  const { data, error } = await supabaseAdmin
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

  if (error || !data) {
    return { error: error?.message || 'Failed to create collection.' }
  }

  revalidatePath('/collections')
  return { data: data as CollectionSummary }
}

export async function updateCollection(
  collectionId: string,
  input: {
    title?: string
    description?: string | null
    visibility?: CollectionVisibility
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

  if (input.description !== undefined) {
    const d = input.description ? input.description.trim() : null
    if (d && d.length > 600) return { error: 'Description must be 600 characters or fewer.' }
    patch.description = d
  }

  if (input.visibility !== undefined) {
    if (!VALID_VISIBILITIES.has(input.visibility)) return { error: 'Invalid visibility option.' }
    patch.visibility = input.visibility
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
  revalidatePath(`/collections/${existing.slug}`)
  return { data: data as CollectionSummary }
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

  // Clean up any Cloudinary photos uploaded directly to this collection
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
    return { error: 'Please enter a valid http:// or https:// URL.' }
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

  let title = input.title?.trim() || ''
  if (!title) {
    try {
      title = new URL(validatedUrl).hostname.replace(/^www\./, '')
    } catch {
      title = 'Saved Link'
    }
  }
  if (title.length > 160) title = title.slice(0, 160)

  const note = input.note?.trim() || null
  if (note && note.length > 400) {
    return { error: 'Note must be 400 characters or fewer.' }
  }

  const { data, error } = await supabaseAdmin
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

  if (error || !data) {
    return { error: error?.message || 'Failed to save link.' }
  }

  revalidatePath('/collections')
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
  if (slug) revalidatePath(`/collections/${slug}`)
  return { success: true }
}
