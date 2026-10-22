'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { getUserRank, type UserRankTierConfig } from '@/lib/reputation'

export interface CommentAuthor {
  id: string
  name: string | null
  avatar_url: string | null
  role: string
  rank: {
    tier: number
    title: string
    badgeColor: string
    textColor: string
    bgColor: string
    borderColor: string
  }
}

export interface PhotoComment {
  id: string
  image_id: string
  user_id: string
  content: string
  created_at: string
  author: CommentAuthor
  isOwner: boolean
  canDelete: boolean
}

/**
 * Fetch all comments for a specific photo, with author metadata and rank tier.
 */
export async function getCommentsForImage(
  imageId: string
): Promise<{ comments: PhotoComment[]; total: number; error?: string }> {
  try {
    if (!imageId) {
      return { comments: [], total: 0, error: 'Image ID is required' }
    }

    const supabase = await createClient()
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()

    let isAdmin = false
    if (currentUser) {
      const { data: userProfile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', currentUser.id)
        .maybeSingle()
      isAdmin = userProfile?.role === 'admin'
    }

    const supabaseAdmin = await createAdminClient()

    // 1. Fetch raw comments
    const { data: rawComments, error: commentsErr } = await supabaseAdmin
      .from('comments')
      .select('id, image_id, user_id, content, created_at')
      .eq('image_id', imageId)
      .order('created_at', { ascending: false })

    if (commentsErr) {
      // Graceful fallback if migration hasn't been applied yet
      if (commentsErr.code === '42P01') {
        return { comments: [], total: 0 }
      }
      return { comments: [], total: 0, error: commentsErr.message }
    }

    const commentsList = rawComments || []
    if (commentsList.length === 0) {
      return { comments: [], total: 0 }
    }

    // 2. Fetch author profiles in a single batch
    const userIds = Array.from(new Set(commentsList.map((c) => c.user_id).filter(Boolean)))
    let profileMap = new Map<string, any>()
    let statsMap = new Map<string, { uploads: number; views: number; likes: number }>()

    if (userIds.length > 0) {
      const [{ data: profiles }, { data: userImages }] = await Promise.all([
        supabaseAdmin.from('profiles').select('id, name, avatar_url, role').in('id', userIds),
        supabaseAdmin.from('images').select('creator_id, views, favorites_count').in('creator_id', userIds).eq('is_published', true),
      ])

      if (profiles) {
        profileMap = new Map(profiles.map((p) => [p.id, p]))
      }

      if (userImages) {
        for (const img of userImages) {
          if (!img.creator_id) continue
          const cur = statsMap.get(img.creator_id) || { uploads: 0, views: 0, likes: 0 }
          cur.uploads += 1
          cur.views += img.views || 0
          cur.likes += img.favorites_count || 0
          statsMap.set(img.creator_id, cur)
        }
      }
    }

    // 3. Format comments with ranks
    const formatted: PhotoComment[] = commentsList.map((c) => {
      const authorProfile = profileMap.get(c.user_id)
      const authorStats = statsMap.get(c.user_id) || { uploads: 0, views: 0, likes: 0 }
      const authorRank = getUserRank({
        totalUploads: authorStats.uploads,
        totalViews: authorStats.views,
        totalLikes: authorStats.likes,
      })

      const isOwner = currentUser?.id === c.user_id
      const canDelete = isOwner || isAdmin

      return {
        id: c.id,
        image_id: c.image_id,
        user_id: c.user_id,
        content: c.content,
        created_at: c.created_at,
        isOwner,
        canDelete,
        author: {
          id: c.user_id,
          name: authorProfile?.name || 'Community Member',
          avatar_url: authorProfile?.avatar_url || null,
          role: authorProfile?.role || 'user',
          rank: {
            tier: authorRank.tier,
            title: authorRank.title,
            badgeColor: authorRank.badgeColor,
            textColor: authorRank.textColor,
            bgColor: authorRank.bgColor,
            borderColor: authorRank.borderColor,
          },
        },
      }
    })

    return { comments: formatted, total: formatted.length }
  } catch (err: any) {
    console.error('[getCommentsForImage] Error:', err)
    return { comments: [], total: 0, error: err?.message || 'Failed to load comments' }
  }
}

/**
 * Add a new comment to a photo. Requires authentication.
 */
export async function addComment(
  imageId: string,
  content: string
): Promise<{ comment?: PhotoComment; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()

    if (!currentUser) {
      return { error: 'You must be logged in to post a comment' }
    }

    const trimmedContent = (content || '').trim()
    if (!trimmedContent) {
      return { error: 'Comment cannot be empty' }
    }
    if (trimmedContent.length > 1000) {
      return { error: 'Comment is too long (maximum 1,000 characters)' }
    }

    const supabaseAdmin = await createAdminClient()

    // Verify image exists
    const { data: image, error: imgErr } = await supabaseAdmin
      .from('images')
      .select('id, is_published, creator_id')
      .eq('id', imageId)
      .maybeSingle()

    if (imgErr || !image) {
      return { error: 'Photo not found' }
    }

    // Insert comment
    const { data: newComment, error: insertErr } = await supabaseAdmin
      .from('comments')
      .insert({
        image_id: imageId,
        user_id: currentUser.id,
        content: trimmedContent,
      })
      .select('id, image_id, user_id, content, created_at')
      .single()

    if (insertErr || !newComment) {
      return { error: insertErr?.message || 'Failed to submit comment' }
    }

    // Fetch author profile
    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('id, name, avatar_url, role')
      .eq('id', currentUser.id)
      .maybeSingle()

    const { data: userImages } = await supabaseAdmin
      .from('images')
      .select('views, favorites_count')
      .eq('creator_id', currentUser.id)
      .eq('is_published', true)

    const totalUploads = (userImages || []).length
    const totalViews = (userImages || []).reduce((acc, img) => acc + (img.views || 0), 0)
    const totalLikes = (userImages || []).reduce((acc, img) => acc + (img.favorites_count || 0), 0)

    const rank = getUserRank({ totalUploads, totalViews, totalLikes })

    const formattedComment: PhotoComment = {
      id: newComment.id,
      image_id: newComment.image_id,
      user_id: newComment.user_id,
      content: newComment.content,
      created_at: newComment.created_at,
      isOwner: true,
      canDelete: true,
      author: {
        id: currentUser.id,
        name: profile?.name || currentUser.user_metadata?.display_name || 'You',
        avatar_url: profile?.avatar_url || null,
        role: profile?.role || 'user',
        rank: {
          tier: rank.tier,
          title: rank.title,
          badgeColor: rank.badgeColor,
          textColor: rank.textColor,
          bgColor: rank.bgColor,
          borderColor: rank.borderColor,
        },
      },
    }

    revalidatePath(`/photo/${imageId}`)

    return { comment: formattedComment }
  } catch (err: any) {
    console.error('[addComment] Error:', err)
    return { error: err?.message || 'Failed to submit comment' }
  }
}

/**
 * Delete a comment. Only the author or an admin can delete.
 */
export async function deleteComment(
  commentId: string
): Promise<{ success?: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()

    if (!currentUser) {
      return { error: 'You must be logged in to delete a comment' }
    }

    const supabaseAdmin = await createAdminClient()

    // Fetch comment to verify permissions
    const { data: existing, error: fetchErr } = await supabaseAdmin
      .from('comments')
      .select('id, user_id, image_id')
      .eq('id', commentId)
      .maybeSingle()

    if (fetchErr || !existing) {
      return { error: 'Comment not found' }
    }

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', currentUser.id)
      .maybeSingle()

    const isOwner = existing.user_id === currentUser.id
    const isAdmin = profile?.role === 'admin'

    if (!isOwner && !isAdmin) {
      return { error: 'You are not authorized to delete this comment' }
    }

    const { error: deleteErr } = await supabaseAdmin
      .from('comments')
      .delete()
      .eq('id', commentId)

    if (deleteErr) {
      return { error: deleteErr.message }
    }

    revalidatePath(`/photo/${existing.image_id}`)

    return { success: true }
  } catch (err: any) {
    console.error('[deleteComment] Error:', err)
    return { error: err?.message || 'Failed to delete comment' }
  }
}
