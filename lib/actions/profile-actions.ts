'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'

import { getUserRank, calculatePoints, type UserRankInfo } from '@/lib/reputation'

export type UserProfileStats = {
  totalUploads: number
  totalViews: number
  totalFavorites: number
  totalComments?: number
  points: number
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
  rank: UserRankInfo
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

    let totalComments = 0
    try {
      const { count, error: countErr } = await supabaseAdmin
        .from('comments')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', resolvedUserId)
      if (!countErr && typeof count === 'number') {
        totalComments = count
      }
    } catch {
      // Ignore if comments table is not created yet
    }

    const rank = getUserRank({
      totalUploads,
      totalViews,
      totalLikes: totalFavorites,
      commentsGiven: totalComments,
    })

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
          totalComments,
          points: rank.points,
        },
        rank,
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
 * Update the current user's profile information (display name, bio, custom avatar).
 */
export async function updateUserProfile(formData: FormData): Promise<{ success?: boolean; error?: string; avatar_url?: string | null }> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { error: 'You must be logged in to update your profile.' }
    }

    const hasName = formData.has('name')
    const hasBio = formData.has('bio')
    const name = hasName ? ((formData.get('name') as string)?.trim() || null) : undefined
    const bio = hasBio ? ((formData.get('bio') as string)?.trim() || null) : undefined
    const removeAvatar = formData.get('remove_avatar') === 'true'
    const customAvatarUrl = (formData.get('avatar_url') as string)?.trim() || null
    const avatarFile = formData.get('avatar_file') as File | null

    let finalAvatarUrl: string | null | undefined = undefined

    if (removeAvatar) {
      finalAvatarUrl = null
    } else if (avatarFile && avatarFile.size > 0 && avatarFile.name) {
      if (avatarFile.size > 5 * 1024 * 1024) {
        return { error: 'Avatar image must be under 5MB' }
      }
      const arrayBuffer = await avatarFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const mimeType = avatarFile.type || 'image/jpeg'
      const fileUri = `data:${mimeType};base64,${base64Data}`

      const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: `${uploadFolder}/avatars`,
        transformation: [
          { width: 400, height: 400, crop: 'fill' }
        ]
      })
      finalAvatarUrl = uploadResult.secure_url
    } else if (customAvatarUrl) {
      finalAvatarUrl = customAvatarUrl
    }

    const supabaseAdmin = await createAdminClient()

    const updatePayload: Record<string, any> = {}
    if (hasName) {
      updatePayload.name = name
    }
    if (hasBio) {
      updatePayload.bio = bio
    }
    if (finalAvatarUrl !== undefined) {
      updatePayload.avatar_url = finalAvatarUrl
    }

    // Update in profiles table
    if (Object.keys(updatePayload).length > 0) {
      const { error: profileErr } = await supabaseAdmin
        .from('profiles')
        .update(updatePayload)
        .eq('id', user.id)

      if (profileErr) {
        return { error: profileErr.message }
      }
    }

    // Keep auth user_metadata synchronized
    const metadataUpdate: Record<string, any> = {}
    if (hasName && name) metadataUpdate.display_name = name
    if (finalAvatarUrl !== undefined) metadataUpdate.avatar_url = finalAvatarUrl

    if (Object.keys(metadataUpdate).length > 0) {
      await supabase.auth.updateUser({
        data: metadataUpdate,
      })
    }

    revalidatePath('/profile')
    revalidatePath(`/user/${user.id}`)

    return { success: true, avatar_url: finalAvatarUrl }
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

export type LeaderboardUser = {
  rankNumber: number
  id: string
  name: string
  avatar_url: string | null
  bio: string | null
  role: string
  totalUploads: number
  totalViews: number
  totalLikes: number
  totalComments: number
  points: number
  rank: UserRankInfo
}

/**
 * Fetch top community contributors ranked by reputation points.
 */
export async function getLeaderboard(
  limit = 50
): Promise<{ users: LeaderboardUser[]; error?: string }> {
  try {
    const supabaseAdmin = await createAdminClient()

    // 1. Fetch active profiles
    const { data: profiles, error: profErr } = await supabaseAdmin
      .from('profiles')
      .select('id, name, email, avatar_url, bio, role')
      .limit(200)

    if (profErr || !profiles) {
      return { users: [], error: profErr?.message || 'Failed to load leaderboard' }
    }

    // 2. Fetch published images for stats
    const { data: images } = await supabaseAdmin
      .from('images')
      .select('creator_id, views, favorites_count')
      .eq('is_published', true)

    // 3. Fetch comments for stats (graceful if table missing)
    let userCommentsMap = new Map<string, number>()
    try {
      const { data: comments } = await supabaseAdmin
        .from('comments')
        .select('user_id')

      if (comments) {
        for (const c of comments) {
          if (c.user_id) {
            userCommentsMap.set(c.user_id, (userCommentsMap.get(c.user_id) || 0) + 1)
          }
        }
      }
    } catch {
      // Ignore if table not created
    }

    // 4. Aggregate image metrics per creator
    const creatorStats = new Map<string, { uploads: number; views: number; likes: number }>()
    if (images) {
      for (const img of images) {
        if (!img.creator_id) continue
        const cur = creatorStats.get(img.creator_id) || { uploads: 0, views: 0, likes: 0 }
        cur.uploads += 1
        cur.views += img.views || 0
        cur.likes += img.favorites_count || 0
        creatorStats.set(img.creator_id, cur)
      }
    }

    // 5. Calculate points and ranks for each user
    const scoredUsers = profiles.map((p) => {
      const stats = creatorStats.get(p.id) || { uploads: 0, views: 0, likes: 0 }
      const totalComments = userCommentsMap.get(p.id) || 0
      const rankInfo = getUserRank({
        totalUploads: stats.uploads,
        totalViews: stats.views,
        totalLikes: stats.likes,
        commentsGiven: totalComments,
      })

      const displayName = p.name || (p.email ? p.email.split('@')[0] : 'Contributor')

      return {
        id: p.id,
        name: displayName,
        avatar_url: p.avatar_url || null,
        bio: p.bio || null,
        role: p.role,
        totalUploads: stats.uploads,
        totalViews: stats.views,
        totalLikes: stats.likes,
        totalComments,
        points: rankInfo.points,
        rank: rankInfo,
      }
    })

    // 6. Sort descending by points (and secondary by uploads)
    scoredUsers.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points
      if (b.totalUploads !== a.totalUploads) return b.totalUploads - a.totalUploads
      return b.totalViews - a.totalViews
    })

    // 7. Assign rank numbers
    const topUsers: LeaderboardUser[] = scoredUsers
      .slice(0, limit)
      .map((u, index) => ({
        ...u,
        rankNumber: index + 1,
      }))

    return { users: topUsers }
  } catch (err: any) {
    console.error('[getLeaderboard] Error:', err)
    return { users: [], error: err?.message || 'Failed to calculate leaderboard' }
  }
}

