'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { isUserAdmin } from '@/lib/auth-admin'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    throw new Error('Unauthorized')
  }
  return user!.id
}

export async function uploadImage(formData: FormData) {
  try {
    const creatorId = await checkAdmin()
    
    const file = formData.get('file') as File
    const title = (formData.get('title') as string | null) ?? ''
    const description = (formData.get('description') as string | null) ?? ''
    const categoryId = formData.get('categoryId') as string
    const modelId = (formData.get('modelId') as string | null) || null
    const tags = formData.getAll('tags') as string[] // array of tag UUIDs
    const isPublished = formData.get('isPublished') === 'true'

    // Title is optional — the schema requires a non-null value, so an
    // untitled upload is stored as an empty string (no fake titles).
    if (!file) throw new Error('File is required')

    // Convert file to base64 for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const base64Data = buffer.toString('base64')
    const fileUri = `data:${file.type};base64,${base64Data}`

    // Upload to Cloudinary
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const uploadResult = await cloudinary.uploader.upload(fileUri, {
      folder: uploadFolder,
    })

    const supabaseAdmin = await createAdminClient()

    // Insert image record
    const { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title: title.trim(),
        description: description.trim() || null,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
        model_id: modelId || null,
        creator_id: creatorId,
        is_published: isPublished,
      })
      .select()
      .single()

    if (imageError) {
      // Cleanup Cloudinary if DB insert fails
      await cloudinary.uploader.destroy(uploadResult.public_id)
      throw new Error(`Database error: ${imageError.message}`)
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
        await cloudinary.uploader.destroy(uploadResult.public_id)
        throw new Error(`Failed to associate tags: ${tagsError.message}`)
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    // Revalidate model page if image was assigned to one
    if (modelId) {
      revalidatePath('/models')
      revalidatePath('/models/[slug]', 'page')
    }
    return { success: true, image }
  } catch (error: any) {
    console.error('Upload error:', error)
    return { error: error.message }
  }
}

export interface UpdateImageMetadataInput {
  title?: string
  description?: string
  categoryId?: string | null
  modelId?: string | null
  tagIds?: string[]
}

/**
 * Update an image's editable metadata (title, description, category) and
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

    const updates: Record<string, unknown> = {}
    if (data.title !== undefined) updates.title = data.title.trim()
    if (data.description !== undefined) updates.description = data.description.trim() || null
    if (data.categoryId !== undefined) updates.category_id = data.categoryId || null
    if (data.modelId !== undefined) updates.model_id = data.modelId || null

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

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(cloudinaryPublicId)

    // Delete from Supabase (cascade will handle related records)
    const { error } = await supabaseAdmin.from('images').delete().eq('id', imageId)
    if (error) throw new Error(error.message)

    revalidatePath('/')
    revalidatePath('/admin/images')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function togglePublishImage(imageId: string, currentStatus: boolean) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()
    
    const { error } = await supabaseAdmin
      .from('images')
      .update({ is_published: !currentStatus })
      .eq('id', imageId)
      
    if (error) throw new Error(error.message)
    
    revalidatePath('/')
    revalidatePath('/admin/images')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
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

