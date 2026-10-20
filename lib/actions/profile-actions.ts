'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'

export type UserProfileStats = {
  totalUploads: number
  totalViews: number
  totalFavorites: number
}

export type UserProfileData = {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  bio: string | null
  role: string
  created_at: string
  stats: UserProfileStats
  isOwner: boolean
}

export type UserUploadItem = {
  id: string
  title: string
  image_url: string
  cloudinary_public_id: string
  width?: number | null
  height?: number | null
  views: number
  favorites_count: number
  dislikes_count?: number
  is_published: boolean
  created_at: string
  category?: { id: string; name: string; slug: string } | null
}

export type UserActivityItem = {
  id: string
  title: string
  image_url: string
  cloudinary_public_id?: string
  width?: number | null
  height?: number | null
  views: number
  favorites_count: number
  dislikes_count?: number
  is_published: boolean
  created_at: string
  activity_at?: string
  category?: { id: string; name: string; slug: string } | null
}

/**
 * Fetch profile data and aggregate statistics for a given user.
 * If targetUserId is not provided, defaults to the currently authenticated user.
 */
export async function getUserProfile(targetUserId?: string): Promise<{ data?: UserProfileData; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    const resolvedUserId = targetUserId || currentUser?.id
    if (!resolvedUserId) {
      return { error: 'User not found or not authenticated' }
    }

    const isOwner = currentUser?.id === resolvedUserId

    // Use admin client for consistent read of profile + aggregate stats
    const supabaseAdmin = await createAdminClient()

    const { data: profile, error: profileErr } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', resolvedUserId)
      .maybeSingle()

    if (profileErr || !profile) {
      return { error: 'Profile not found' }
    }

    // Compute upload statistics
    // For owners: count all uploads; for public: count only published uploads
    let imagesQuery = supabaseAdmin
      .from('images')
      .select('id, views, favorites_count, is_published')
      .eq('creator_id', resolvedUserId)

    if (!isOwner) {
      imagesQuery = imagesQuery.eq('is_published', true)
    }

    const { data: userImages } = await imagesQuery

    const imagesList = userImages || []
    const totalUploads = imagesList.length
    const totalViews = imagesList.reduce((acc, img) => acc + (img.views || 0), 0)
    const totalFavorites = imagesList.reduce((acc, img) => acc + (img.favorites_count || 0), 0)

    const displayName = profile.name || currentUser?.user_metadata?.display_name || profile.email.split('@')[0]

    return {
      data: {
        id: profile.id,
        email: isOwner ? profile.email : '', // Hide email for other visitors
        name: displayName,
        avatar_url: profile.avatar_url || null,
        bio: profile.bio || null,
        role: profile.role,
        created_at: profile.created_at,
        stats: {
          totalUploads,
          totalViews,
          totalFavorites,
        },
        isOwner,
      },
    }
  } catch (err: any) {
    console.error('[getUserProfile] Error:', err)
    return { error: err?.message || 'Failed to load profile' }
  }
}

/**
 * Fetch paginated uploaded images for a user profile.
 */
export async function getUserUploads(
  targetUserId?: string,
  page = 1,
  limit = 24
): Promise<{ images: UserUploadItem[]; total: number; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    const resolvedUserId = targetUserId || currentUser?.id
    if (!resolvedUserId) {
      return { images: [], total: 0, error: 'User not specified' }
    }

    const isOwner = currentUser?.id === resolvedUserId
    const supabaseAdmin = await createAdminClient()

    const offset = (page - 1) * limit

    let query = supabaseAdmin
      .from('images')
      .select('id, title, image_url, cloudinary_public_id, width, height, views, favorites_count, is_published, created_at, category:categories(id, name, slug)', { count: 'exact' })
      .eq('creator_id', resolvedUserId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Public visitors only see published items
    if (!isOwner) {
      query = query.eq('is_published', true)
    }

    const { data, count, error } = await query

    if (error) {
      return { images: [], total: 0, error: error.message }
    }

    const formattedImages: UserUploadItem[] = (data || []).map((row) => ({
      id: row.id,
      title: row.title || 'Untitled',
      image_url: row.image_url,
      cloudinary_public_id: row.cloudinary_public_id,
      width: row.width,
      height: row.height,
      views: row.views || 0,
      favorites_count: row.favorites_count || 0,
      dislikes_count: (row as any).dislikes_count || 0,
      is_published: row.is_published,
      created_at: row.created_at,
      category: unwrapJoin(row.category) as any,
    }))

    return {
      images: formattedImages,
      total: count || 0,
    }
  } catch (err: any) {
    console.error('[getUserUploads] Error:', err)
    return { images: [], total: 0, error: err?.message || 'Failed to load uploads' }
  }
}

/**
 * Internal helper to fetch and map images by IDs, preserving the ordered sequence
 * and attaching activity timestamps.
 */
async function fetchImagesByIds(
  supabaseAdmin: any,
  imageIds: string[],
  activityDateMap?: Map<string, string>
): Promise<UserActivityItem[]> {
  if (imageIds.length === 0) return []

  const { data, error } = await supabaseAdmin
    .from('images')
    .select('id, title, image_url, cloudinary_public_id, width, height, views, favorites_count, dislikes_count, is_published, created_at, category:categories(id, name, slug)')
    .in('id', imageIds)
    .eq('is_published', true)

  let rows = data
  if (error) {
    // Fallback if dislikes_count doesn't exist yet on remote DB
    const { data: fallbackData } = await supabaseAdmin
      .from('images')
      .select('id, title, image_url, cloudinary_public_id, width, height, views, favorites_count, is_published, created_at, category:categories(id, name, slug)')
      .in('id', imageIds)
      .eq('is_published', true)
    rows = fallbackData || []
  }

  if (!rows || rows.length === 0) return []

  const rowMap = new Map((rows as any[]).map((r: any) => [r.id, r]))
  const result: UserActivityItem[] = []

  for (const id of imageIds) {
    const row: any = rowMap.get(id)
    if (row) {
      result.push({
        id: row.id,
        title: row.title || 'Untitled',
        image_url: row.image_url,
        cloudinary_public_id: row.cloudinary_public_id,
        width: row.width,
        height: row.height,
        views: row.views || 0,
        favorites_count: row.favorites_count || 0,
        dislikes_count: (row as any).dislikes_count || 0,
        is_published: row.is_published,
        created_at: row.created_at,
        activity_at: activityDateMap?.get(id) || row.created_at,
        category: unwrapJoin(row.category) as any,
      })
    }
  }

  return result
}

/**
 * Fetch paginated liked images for a user.
 */
export async function getUserLikedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    const resolvedUserId = targetUserId || currentUser?.id
    if (!resolvedUserId) {
      return { images: [], total: 0, error: 'User not specified' }
    }

    const supabaseAdmin = await createAdminClient()
    const offset = (page - 1) * limit

    const { data: reactionRows, count, error: reactionError } = await supabaseAdmin
      .from('image_reactions')
      .select('image_id, created_at', { count: 'exact' })
      .eq('user_id', resolvedUserId)
      .eq('reaction', 'like')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (reactionError) {
      if (reactionError.code === '42P01' || /does not exist/i.test(reactionError.message)) {
        return { images: [], total: 0 }
      }
      return { images: [], total: 0, error: reactionError.message }
    }

    if (!reactionRows || reactionRows.length === 0) {
      return { images: [], total: 0 }
    }

    const imageIds = reactionRows.map((r: any) => r.image_id)
    const dateMap = new Map<string, string>(reactionRows.map((r: any) => [r.image_id, r.created_at]))
    const images = await fetchImagesByIds(supabaseAdmin, imageIds, dateMap)

    return {
      images,
      total: count || images.length,
    }
  } catch (err: any) {
    console.error('[getUserLikedImages] Error:', err)
    return { images: [], total: 0, error: err?.message || 'Failed to load liked images' }
  }
}

/**
 * Fetch paginated saved (bookmarked/favorited) images for a user.
 */
export async function getUserSavedImages(
  targetUserId?: string,
  page = 1,
  limit = 48
): Promise<{ images: UserActivityItem[]; total: number; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user: currentUser } } = await supabase.auth.getUser()

    const resolvedUserId = targetUserId || currentUser?.id
    if (!resolvedUserId) {
      return { images: [], total: 0, error: 'User not specified' }
    }

    const supabaseAdmin = await createAdminClient()
    const offset = (page - 1) * limit

    // Try favorites by user_id
    let { data: favRows, count, error: favError } = await supabaseAdmin
      .from('favorites')
      .select('image_id, created_at', { count: 'exact' })
      .eq('user_id', resolvedUserId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Legacy fallback to profile_id if user_id column didn't match
    if (favError) {
      const { data: legacyRows, count: legacyCount, error: legacyError } = await supabaseAdmin
        .from('favorites')
        .select('image_id, created_at', { count: 'exact' })
        .eq('profile_id', resolvedUserId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1)

      if (legacyError || !legacyRows || legacyRows.length === 0) {
        return { images: [], total: 0 }
      }
      favRows = legacyRows
      count = legacyCount
    }

    if (!favRows || favRows.length === 0) {
      return { images: [], total: 0 }
    }

    const imageIds = favRows.map((r: any) => r.image_id)
    const dateMap = new Map<string, string>(favRows.map((r: any) => [r.image_id, r.created_at]))
    const images = await fetchImagesByIds(supabaseAdmin, imageIds, dateMap)

    return {
      images,
      total: count || images.length,
    }
  } catch (err: any) {
    console.error('[getUserSavedImages] Error:', err)
    return { images: [], total: 0, error: err?.message || 'Failed to load saved images' }
  }
}

/**
 * Update the current user's profile information (display name, bio).
 */
export async function updateUserProfile(formData: FormData): Promise<{ success?: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'You must be logged in to update your profile.' }
    }

    const name = (formData.get('name') as string)?.trim() || null
    const bio = (formData.get('bio') as string)?.trim() || null

    const supabaseAdmin = await createAdminClient()

    // Update in profiles table
    const { error: profileErr } = await supabaseAdmin
      .from('profiles')
      .update({
        name: name,
        bio: bio,
      })
      .eq('id', user.id)

    if (profileErr) {
      return { error: profileErr.message }
    }

    // Keep auth user_metadata synchronized
    if (name) {
      await supabase.auth.updateUser({
        data: { display_name: name },
      })
    }

    revalidatePath('/profile')
    revalidatePath(`/user/${user.id}`)

    return { success: true }
  } catch (err: any) {
    console.error('[updateUserProfile] Error:', err)
    return { error: err?.message || 'Failed to update profile' }
  }
}

/**
 * Allow a user to delete their own uploaded image.
 */
export async function deleteUserImage(imageId: string): Promise<{ success?: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'You must be logged in to delete an image.' }
    }

    const supabaseAdmin = await createAdminClient()

    // Verify ownership
    const { data: image, error: fetchErr } = await supabaseAdmin
      .from('images')
      .select('id, creator_id, cloudinary_public_id, category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()

    if (fetchErr || !image) {
      return { error: 'Image not found.' }
    }

    if (image.creator_id !== user.id) {
      return { error: 'You do not have permission to delete this image.' }
    }

    // 1. Delete from Cloudinary
    if (image.cloudinary_public_id) {
      try {
        await cloudinary.uploader.destroy(image.cloudinary_public_id)
      } catch (cloudErr) {
        console.warn('[deleteUserImage] Cloudinary deletion warning:', cloudErr)
      }
    }

    // 2. Delete record from Supabase
    const { error: deleteErr } = await supabaseAdmin
      .from('images')
      .delete()
      .eq('id', imageId)

    if (deleteErr) {
      return { error: deleteErr.message }
    }

    const catSlug = (unwrapJoin(image.category) as any)?.slug
    const modelSlug = (unwrapJoin(image.model) as any)?.slug
    const celebSlug = (unwrapJoin(image.celebrity) as any)?.slug
    const creatorSlug = (unwrapJoin(image.creator) as any)?.slug

    // 3. Invalidate caches
    revalidatePath('/')
    revalidatePath('/profile')
    revalidatePath(`/user/${user.id}`)
    revalidatePath('/admin/images')

    await invalidateAfterImageChange({
      categorySlugs: [catSlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebSlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: true,
      searchChanged: true,
    })

    return { success: true }
  } catch (err: any) {
    console.error('[deleteUserImage] Error:', err)
    return { error: err?.message || 'Failed to delete image' }
  }
}
