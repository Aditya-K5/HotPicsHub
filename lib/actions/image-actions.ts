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
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const categoryId = formData.get('categoryId') as string
    const tags = formData.getAll('tags') as string[] // array of tag UUIDs
    const isPublished = formData.get('isPublished') === 'true'

    if (!file || !title) throw new Error('File and title are required')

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
        title,
        description,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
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
    return { success: true, image }
  } catch (error: any) {
    console.error('Upload error:', error)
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

    revalidatePath('/')
    return { success: true, isFavorited: data }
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
      // Fallback: read-then-write if the RPC is not present in the database
      if (error.message?.includes('not found')) {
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

