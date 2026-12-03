'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { checkAdmin } from '@/lib/admin-guard'
import { unwrapJoin } from '@/lib/supabase/unwrap'
import { revalidatePath } from 'next/cache'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'
import { randomUUID } from 'node:crypto'
import { invalidateTags } from '@/lib/cache'
import { CACHE_TAG } from '@/lib/cache/keys'
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'

export async function uploadImage(formData: FormData) {
  let uploadedPublicIds: string[] = []
  try {
    const adminUserId = await checkAdmin()

    const rawFiles = formData
      .getAll('files')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    const singleFile = formData.get('file')
    const files =
      rawFiles.length > 0
        ? rawFiles
        : singleFile instanceof File && singleFile.size > 0
          ? [singleFile]
          : []

    const title = (formData.get('title') as string | null) ?? ''
    const altText = (formData.get('altText') as string | null) ?? ''
    const categoryId = formData.get('categoryId') as string
    const modelId = (formData.get('modelId') as string | null) || null
    const celebrityId = (formData.get('celebrityId') as string | null) || null
    const creatorId = (formData.get('creatorId') as string | null) || null
    const tags = formData.getAll('tags') as string[] // array of tag UUIDs
    const isPublished = formData.get('isPublished') === 'true'

    if (files.length === 0) throw new Error('File is required')
    if (files.length > 20) throw new Error('Maximum 20 photos allowed per upload')

    // Upload concurrently (max 3 at a time) to Cloudinary
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const uploadedPhotos = await uploadPhotosToCloudinary(files, uploadFolder, 3)
    uploadedPublicIds = uploadedPhotos.map((p) => p.public_id)

    const primary = uploadedPhotos[0]
    const extraImages = uploadedPhotos.slice(1).map((p) => ({
      url: p.secure_url,
      public_id: p.public_id,
      width: p.width,
      height: p.height,
    }))

    const supabaseAdmin = await createAdminClient()

    const basePayload = {
      title: title.trim(),
      alt_text: altText.trim() || null,
      description: null,
      image_url: primary.secure_url,
      cloudinary_public_id: primary.public_id,
      width: primary.width,
      height: primary.height,
      category_id: categoryId || null,
      model_id: modelId || null,
      celebrity_id: celebrityId || null,
      content_creator_id: creatorId || null,
      creator_id: adminUserId,
      is_published: isPublished,
    }

    // Insert image record (fallback cleanly if extra_images migration is not applied yet)
    let { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        ...basePayload,
        ...(extraImages.length > 0 ? { extra_images: extraImages } : {}),
      })
      .select()
      .single()

    if (imageError && imageError.message?.includes('extra_images')) {
      const retry = await supabaseAdmin
        .from('images')
        .insert(basePayload)
        .select()
        .single()
      image = retry.data
      imageError = retry.error
      if (!imageError && extraImages.length > 0) {
        await destroyCloudinaryAssets(extraImages.map((item) => item.public_id))
      }
    }

    if (imageError || !image) {
      // Cleanup Cloudinary if DB insert fails
      await destroyCloudinaryAssets(uploadedPublicIds)
      throw new Error(`Database error: ${imageError?.message || 'Insert failed'}`)
    }

    // Insert tags
    if (tags.length > 0) {
      const tagRecords = tags.map(tagId => ({
        image_id: image.id,
        tag_id: tagId,
      }))
      const { error: tagsError } = await supabaseAdmin.from('image_tags').insert(tagRecords)
      if (tagsError) {
        console.error('Failed to insert tags:', tagsError)
        // Cleanup on tag association failure to maintain consistency
        await supabaseAdmin.from('images').delete().eq('id', image.id)
        await destroyCloudinaryAssets(uploadedPublicIds)
        throw new Error(`Failed to associate tags: ${tagsError.message}`)
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    // Revalidate model page if image was assigned to one
    if (modelId) {
      revalidatePath('/models')
      revalidatePath('/models/[slug]', 'page')
      revalidatePath('/pornstar')
    }
    // Revalidate celebrity page if image was assigned to one
    if (celebrityId) {
      revalidatePath('/celebrity')
      revalidatePath('/celebrity/[slug]', 'page')
    }
    // Revalidate creator page if image was assigned to one
    if (creatorId) {
      revalidatePath('/creator')
      revalidatePath('/creator/[slug]', 'page')
      revalidatePath('/creators')
    }

    // Invalidate Redis caches
    let categorySlug: string | undefined
    let modelSlug: string | undefined
    let celebritySlug: string | undefined
    let creatorSlug: string | undefined
    if (categoryId) {
      const { data: cat } = await supabaseAdmin.from('categories').select('slug').eq('id', categoryId).maybeSingle()
      categorySlug = cat?.slug
    }
    if (modelId) {
      const { data: mdl } = await supabaseAdmin.from('models').select('slug').eq('id', modelId).maybeSingle()
      modelSlug = mdl?.slug
    }
    if (celebrityId) {
      const { data: celeb } = await supabaseAdmin.from('celebrities').select('slug').eq('id', celebrityId).maybeSingle()
      celebritySlug = celeb?.slug
    }
    if (creatorId) {
      const { data: crt } = await supabaseAdmin.from('creators').select('slug').eq('id', creatorId).maybeSingle()
      creatorSlug = crt?.slug
    }
    await invalidateAfterImageChange({
      categorySlugs: [categorySlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebritySlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: false,
      searchChanged: true,
    })

    if (isPublished) {
      submitUrlsToIndexNow([
        `/photo/${image.id}`,
        '/',
        ...(categorySlug ? [`/categories/${categorySlug}`] : []),
        ...(modelSlug ? [`/models/${modelSlug}`] : []),
        ...(celebritySlug ? [`/celebrity/${celebritySlug}`] : []),
        ...(creatorSlug ? [`/creator/${creatorSlug}`] : []),
      ]).catch((err) => console.error('[IndexNow] uploadImage auto-ping failed:', err))
    }

    return { success: true, image }
  } catch (error: any) {
    console.error('Upload error:', error)
    return { error: error.message }
  }
}

export interface UpdateImageMetadataInput {
  title?: string
  altText?: string | null
  categoryId?: string | null
  modelId?: string | null
  celebrityId?: string | null
  creatorId?: string | null
  tagIds?: string[]
}

/**
 * Update an image's editable metadata (title, category) and
 * atomically synchronize its tag relationships.
 *
 * - Only fields explicitly provided are changed.
 * - Title is optional: an empty string clears it (the schema requires a
 *   non-null title, so no fake "Untitled" values are ever written).
 * - Tag sync is diff-based: only the relationships that changed are
 *   inserted/deleted. Removing a tag from an image NEVER deletes the
 *   global tag — other images keep it.
 * - Guarded by the existing admin authorization (checkAdmin); all database
 *   access happens server-side via the service-role client, never exposed
 *   to the browser.
 */
export async function updateImageMetadata(imageId: string, data: UpdateImageMetadataInput) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    if (!imageId) throw new Error('Image ID is required')

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const oldCatSlug = (unwrapJoin(currentImage?.category) as any)?.slug
    const oldModelSlug = (unwrapJoin(currentImage?.model) as any)?.slug
    const oldCelebritySlug = (unwrapJoin(currentImage?.celebrity) as any)?.slug
    const oldCreatorSlug = (unwrapJoin(currentImage?.creator) as any)?.slug

    const updates: Record<string, unknown> = {}
    if (data.title !== undefined) updates.title = data.title.trim()
    if (data.altText !== undefined) updates.alt_text = data.altText?.trim() || null
    if (data.categoryId !== undefined) updates.category_id = data.categoryId || null
    if (data.modelId !== undefined) updates.model_id = data.modelId || null
    if (data.celebrityId !== undefined) updates.celebrity_id = data.celebrityId || null
    if (data.creatorId !== undefined) updates.content_creator_id = data.creatorId || null

    if (Object.keys(updates).length > 0) {
      const { error } = await supabaseAdmin
        .from('images')
        .update(updates)
        .eq('id', imageId)
      if (error) throw new Error(error.message)
    }

    let tags: { id: string; name: string }[] | undefined
    if (data.tagIds !== undefined) {
      const uniqueTagIds = Array.from(new Set(data.tagIds.filter(Boolean)))

      const { data: existingRows, error: fetchError } = await supabaseAdmin
        .from('image_tags')
        .select('tag_id')
        .eq('image_id', imageId)
      if (fetchError) throw new Error(fetchError.message)
      const existingIds = new Set((existingRows || []).map(row => row.tag_id))

      const toAdd = uniqueTagIds.filter(id => !existingIds.has(id))
      const toRemove = Array.from(existingIds).filter(id => !uniqueTagIds.includes(id))

      if (toRemove.length > 0) {
        const { error } = await supabaseAdmin
          .from('image_tags')
          .delete()
          .eq('image_id', imageId)
          .in('tag_id', toRemove)
        if (error) throw new Error(`Failed to remove tags: ${error.message}`)
      }

      if (toAdd.length > 0) {
        const { error } = await supabaseAdmin
          .from('image_tags')
          .insert(toAdd.map(tag_id => ({ image_id: imageId, tag_id })))
        if (error) throw new Error(`Failed to add tags: ${error.message}`)
      }

      if (uniqueTagIds.length > 0) {
        const { data: tagRows, error: tagsError } = await supabaseAdmin
          .from('tags')
          .select('id, name')
          .in('id', uniqueTagIds)
        if (tagsError) throw new Error(tagsError.message)
        tags = tagRows || []
      } else {
        tags = []
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/pornstar')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    // Invalidate Redis caches
    let newCatSlug = oldCatSlug
    if (data.categoryId !== undefined) {
      if (data.categoryId) {
        const { data: cat } = await supabaseAdmin.from('categories').select('slug').eq('id', data.categoryId).maybeSingle()
        newCatSlug = cat?.slug
      } else {
        newCatSlug = undefined
      }
    }
    let newModelSlug = oldModelSlug
    if (data.modelId !== undefined) {
      if (data.modelId) {
        const { data: mdl } = await supabaseAdmin.from('models').select('slug').eq('id', data.modelId).maybeSingle()
        newModelSlug = mdl?.slug
      } else {
        newModelSlug = undefined
      }
    }
    let newCelebritySlug = oldCelebritySlug
    if (data.celebrityId !== undefined) {
      if (data.celebrityId) {
        const { data: celeb } = await supabaseAdmin.from('celebrities').select('slug').eq('id', data.celebrityId).maybeSingle()
        newCelebritySlug = celeb?.slug
      } else {
        newCelebritySlug = undefined
      }
    }
    let newCreatorSlug = oldCreatorSlug
    if (data.creatorId !== undefined) {
      if (data.creatorId) {
        const { data: crt } = await supabaseAdmin.from('creators').select('slug').eq('id', data.creatorId).maybeSingle()
        newCreatorSlug = crt?.slug
      } else {
        newCreatorSlug = undefined
      }
    }
    const catChanged = oldCatSlug !== newCatSlug
    const modelChanged = oldModelSlug !== newModelSlug
    const celebChanged = oldCelebritySlug !== newCelebritySlug
    const creatorChanged = oldCreatorSlug !== newCreatorSlug
    const tagsChanged = data.tagIds !== undefined
    const textChanged = data.title !== undefined

    await invalidateAfterImageChange({
      categorySlugs: [oldCatSlug, newCatSlug],
      modelSlugs: [oldModelSlug, newModelSlug],
      celebritySlugs: [oldCelebritySlug, newCelebritySlug],
      creatorSlugs: [oldCreatorSlug, newCreatorSlug],
      relatedChanged: catChanged || modelChanged || celebChanged || creatorChanged || tagsChanged,
      searchChanged: textChanged || tagsChanged,
    })

    return { success: true, tags }
  } catch (error: any) {
    console.error('Update image metadata error:', error)
    return { error: error.message }
  }
}

export async function deleteImage(imageId: string, cloudinaryPublicId: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('extra_images, category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const catSlug = (unwrapJoin(currentImage?.category) as any)?.slug
    const modelSlug = (unwrapJoin(currentImage?.model) as any)?.slug
    const celebSlug = (unwrapJoin(currentImage?.celebrity) as any)?.slug
    const creatorSlug = (unwrapJoin(currentImage?.creator) as any)?.slug

    // Delete from Cloudinary (primary + any extra carousel photos)
    const extraPublicIds: string[] = Array.isArray((currentImage as any)?.extra_images)
      ? ((currentImage as any).extra_images as Array<{ public_id?: string | null }>)
          .map((e) => e?.public_id)
          .filter((id): id is string => Boolean(id))
      : []
    await Promise.allSettled([
      cloudinary.uploader.destroy(cloudinaryPublicId),
      ...extraPublicIds.map((pid) => cloudinary.uploader.destroy(pid)),
    ])

    // Delete from Supabase (cascade will handle related records)
    const { error } = await supabaseAdmin.from('images').delete().eq('id', imageId)
    if (error) throw new Error(error.message)

    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    await invalidateAfterImageChange({
      categorySlugs: [catSlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebSlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: true,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function togglePublishImage(imageId: string, currentStatus: boolean) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const catSlug = (unwrapJoin(currentImage?.category) as any)?.slug
    const modelSlug = (unwrapJoin(currentImage?.model) as any)?.slug
    const celebSlug = (unwrapJoin(currentImage?.celebrity) as any)?.slug
    const creatorSlug = (unwrapJoin(currentImage?.creator) as any)?.slug
    
    const { error } = await supabaseAdmin
      .from('images')
      .update({ is_published: !currentStatus })
      .eq('id', imageId)
      
    if (error) throw new Error(error.message)
    
    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/profile')
    revalidatePath('/user/[id]', 'page')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    await invalidateAfterImageChange({
      categorySlugs: [catSlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebSlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: false,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

/**
 * Explicit admin moderation action to take down an image from public views.
 */
export async function takeDownImage(imageId: string) {
  return togglePublishImage(imageId, true)
}

/**
 * Explicit admin moderation action to restore/republish an image.
 */
export async function restoreImage(imageId: string) {
  return togglePublishImage(imageId, false)
}

export async function toggleFavorite(imageId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return { error: 'Must be logged in to favorite images' }
    }

    // Using the toggle_favorite RPC from schema
    const { data, error } = await supabase.rpc('toggle_favorite', {
      p_user_id: user.id,
      p_image_id: imageId,
    })

    if (error) {
      throw new Error(error.message)
    }

    // The RPC returns a boolean (true = favorited). Support the composite
    // shape too in case the RPC is later widened to return the count.
    const isFavorited =
      typeof data === 'boolean' ? data : !!data?.is_favorited

    // Read the authoritative favorite counter for this image. The count is
    // maintained by the favorites_count_sync trigger (see
    // favorites-counter-migration.sql) and is publicly readable on published
    // images, so this works for every logged-in user.
    const { data: image } = await supabase
      .from('images')
      .select('favorites_count')
      .eq('id', imageId)
      .maybeSingle()

    revalidatePath('/')
    return {
      success: true,
      isFavorited,
      favoritesCount: image?.favorites_count ?? null,
    }
  } catch (error: any) {
    return { error: error.message }
  }
}

/**
 * Toggle like or dislike reaction on an image. Supports both authenticated users
 * (stored in DB + synced) and guests (with local vote delta support).
 */
export async function toggleReaction(
  imageId: string,
  reaction: 'like' | 'dislike',
  clientPreviousVote?: 'like' | 'dislike' | null
) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (user) {
      // 1. Try atomic RPC first
      const { data, error } = await supabase.rpc('toggle_image_reaction', {
        p_image_id: imageId,
        p_reaction: reaction,
        p_user_id: user.id,
      })

      if (!error && data && data.success) {
        revalidatePath('/')
        revalidatePath(`/photo/${imageId}`)
        return {
          success: true,
          reaction: data.reaction as 'like' | 'dislike' | null,
          likesCount: (data.likes_count ?? 0) as number,
          dislikesCount: (data.dislikes_count ?? 0) as number,
        }
      }

      // 2. Fallback using admin client if RPC is not installed
      const supabaseAdmin = await createAdminClient()

      let existingReaction: 'like' | 'dislike' | null = null
      try {
        const { data: existingRow } = await supabaseAdmin
          .from('image_reactions')
          .select('reaction')
          .eq('user_id', user.id)
          .eq('image_id', imageId)
          .maybeSingle()

        if (existingRow) {
          existingReaction = existingRow.reaction as 'like' | 'dislike'
        }
      } catch {
        // Table not created yet
      }

      const { data: currentImage } = await supabaseAdmin
        .from('images')
        .select('favorites_count, dislikes_count')
        .eq('id', imageId)
        .single()

      let likes = currentImage?.favorites_count ?? 0
      let dislikes = (currentImage as any)?.dislikes_count ?? 0
      let nextReaction: 'like' | 'dislike' | null = null

      if (existingReaction === reaction) {
        // Toggle off
        nextReaction = null
        if (reaction === 'like') likes = Math.max(0, likes - 1)
        else dislikes = Math.max(0, dislikes - 1)

        try {
          await supabaseAdmin
            .from('image_reactions')
            .delete()
            .eq('user_id', user.id)
            .eq('image_id', imageId)
        } catch {}
      } else if (existingReaction) {
        // Switching reaction
        nextReaction = reaction
        if (reaction === 'like') {
          likes += 1
          dislikes = Math.max(0, dislikes - 1)
        } else {
          dislikes += 1
          likes = Math.max(0, likes - 1)
        }

        try {
          await supabaseAdmin
            .from('image_reactions')
            .update({ reaction, created_at: new Date().toISOString() })
            .eq('user_id', user.id)
            .eq('image_id', imageId)
        } catch {}
      } else {
        // New reaction
        nextReaction = reaction
        if (reaction === 'like') likes += 1
        else dislikes += 1

        try {
          await supabaseAdmin
            .from('image_reactions')
            .insert({ user_id: user.id, image_id: imageId, reaction })
        } catch {}
      }

      try {
        await supabaseAdmin
          .from('images')
          .update({ favorites_count: likes, dislikes_count: dislikes })
          .eq('id', imageId)
      } catch {
        await supabaseAdmin
          .from('images')
          .update({ favorites_count: likes })
          .eq('id', imageId)
      }

      revalidatePath('/')
      revalidatePath(`/photo/${imageId}`)
      return {
        success: true,
        reaction: nextReaction,
        likesCount: likes,
        dislikesCount: dislikes,
      }
    } else {
      // Guest vote fallback
      const supabaseAdmin = await createAdminClient()
      const { data: currentImage } = await supabaseAdmin
        .from('images')
        .select('favorites_count, dislikes_count')
        .eq('id', imageId)
        .single()

      let likes = currentImage?.favorites_count ?? 0
      let dislikes = (currentImage as any)?.dislikes_count ?? 0

      if (clientPreviousVote === reaction) {
        // Toggling off
        if (reaction === 'like') likes = Math.max(0, likes - 1)
        else dislikes = Math.max(0, dislikes - 1)
      } else if (clientPreviousVote) {
        // Switching
        if (reaction === 'like') {
          likes += 1
          dislikes = Math.max(0, dislikes - 1)
        } else {
          dislikes += 1
          likes = Math.max(0, likes - 1)
        }
      } else {
        // New vote
        if (reaction === 'like') likes += 1
        else dislikes += 1
      }

      try {
        await supabaseAdmin
          .from('images')
          .update({ favorites_count: likes, dislikes_count: dislikes })
          .eq('id', imageId)
      } catch {
        await supabaseAdmin
          .from('images')
          .update({ favorites_count: likes })
          .eq('id', imageId)
      }

      return {
        success: true,
        reaction: clientPreviousVote === reaction ? null : reaction,
        likesCount: likes,
        dislikesCount: dislikes,
      }
    }
  } catch (error: any) {
    console.error('Failed to toggle image reaction:', error)
    return { error: error.message }
  }
}

export async function getUserReaction(imageId: string): Promise<'like' | 'dislike' | null> {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data } = await supabase
      .from('image_reactions')
      .select('reaction')
      .eq('user_id', user.id)
      .eq('image_id', imageId)
      .maybeSingle()

    return (data?.reaction as 'like' | 'dislike') ?? null
  } catch {
    return null
  }
}



// ===========================================================================
// Recommendation event actions (spec §1, §9, §10)
// The user_id is always derived server-side from the auth session —
// client-supplied user ids are never trusted.
// ===========================================================================

/**
 * Record a dwell event (no-op since recommendation system was removed).
 */
export async function reportDwell(_imageId: string, _dwellMs: number) {
  return { success: true, skipped: true }
}

export async function incrementViewCount(imageId: string) {
  try {
    const supabaseAdmin = await createAdminClient()

    // Atomic increment to avoid losing views under concurrency
    const { data, error } = await supabaseAdmin
      .rpc('increment_image_views', { p_image_id: imageId })

    if (error) {
      // Fallback: read-then-write if the RPC is not present in the database.
      // Postgres reports missing functions with code 42883 ("... does not exist").
      const rpcMissing = error.code === '42883' || /does not exist|not found/i.test(error.message || '')
      if (rpcMissing) {
        const { data: image, error: fetchError } = await supabaseAdmin
          .from('images')
          .select('views')
          .eq('id', imageId)
          .single()
        if (fetchError) throw new Error(fetchError.message)

        const newViews = (image.views || 0) + 1
        const { error: updateError } = await supabaseAdmin
          .from('images')
          .update({ views: newViews })
          .eq('id', imageId)
        if (updateError) throw new Error(updateError.message)
        return { success: true, views: newViews }
      }
      throw new Error(error.message)
    }

    return { success: true, views: data }
  } catch (error: any) {
    console.error('Failed to increment view count:', error)
    return { error: error.message }
  }
}

/**
 * Record a search click (no-op since recommendation system was removed).
 */
export async function recordSearchClick(_imageId: string, _query: string) {
  return { success: true }
}

/**
 * Reset recommendations (no-op since recommendation system was removed).
 */
export async function resetRecommendations() {
  return { success: true }
}

/**
 * Record a committed search query (powers the search-history dropdown).
 *
 * Stores the query with clicked = false. Unlike recordSearchClick this row
 * carries no image_id, so it never feeds the short-term-intent tag
 * aggregation in the profile builder — it exists purely so the search box
 * can offer the user's previous queries.
 */
export async function recordSearchQuery(query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const trimmed = (query ?? '').trim().slice(0, 200)
    if (!trimmed) {
      return { error: 'Missing query' }
    }

    const adminClient = await createAdminClient()
    const { error } = await adminClient.from('search_events').insert({
      user_id: user.id,
      query: trimmed,
      clicked: false,
    })
    if (error) throw new Error(error.message)

    return { success: true }
  } catch (error: any) {
    console.error('Failed to record search query:', error)
    return { error: error.message }
  }
}

/**
 * Return the user's previous searches (most recent first, deduplicated
 * case-insensitively, capped at `limit` — the dropdown shows 8).
 */
export async function getSearchHistory(limit = 8) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const adminClient = await createAdminClient()
    const { data, error } = await adminClient
      .from('search_events')
      .select('query')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(60)
    if (error) throw new Error(error.message)

    const seen = new Set<string>()
    const queries: string[] = []
    for (const row of data ?? []) {
      const q = (row.query ?? '').trim()
      const key = q.toLowerCase()
      if (!q || seen.has(key)) continue
      seen.add(key)
      queries.push(q)
      if (queries.length >= limit) break
    }

    return { queries }
  } catch (error: any) {
    console.error('Failed to load search history:', error)
    return { error: error.message }
  }
}

/**
 * Remove one query from the user's search history (the ✕ in the dropdown).
 * Deletes every stored occurrence of the exact query string.
 */
export async function deleteSearchHistoryItem(query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const trimmed = (query ?? '').trim()
    if (!trimmed) {
      return { error: 'Missing query' }
    }

    const adminClient = await createAdminClient()
    const { error } = await adminClient
      .from('search_events')
      .delete()
      .eq('user_id', user.id)
      .eq('query', trimmed)
    if (error) throw new Error(error.message)

    return { success: true }
  } catch (error: any) {
    console.error('Failed to delete search history item:', error)
    return { error: error.message }
  }
}
