'use server'

import { createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { checkAdmin } from '@/lib/admin-guard'
import { revalidatePath } from 'next/cache'
import {
  invalidateAfterCategoryChange,
  invalidateAfterCategoryThumbnailChange,
  invalidateAfterTagChange,
} from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'

export async function createCategory(
  name: string,
  slug: string,
  isTopCategory: boolean = false,
  seoTitle?: string | null,
  seoDescription?: string | null
) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const trimmedName = name.trim()

    // Check if category already exists (by slug) to avoid unique constraint errors
    const { data: existing, error: existingError } = await supabaseAdmin
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (existingError) throw new Error(existingError.message)
    if (existing) {
      return { error: `Category “${existing.name}” already exists` }
    }

    const { data: category, error } = await supabaseAdmin
      .from('categories')
      .insert({
        name: trimmedName,
        slug,
        is_top_category: isTopCategory,
        seo_title: seoTitle?.trim() || null,
        seo_description: seoDescription?.trim() || null,
      })
      .select()
      .single()

    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')

    await invalidateAfterCategoryChange([slug], { searchChanged: true })

    submitUrlsToIndexNow([
      `/categories/${slug}`,
      '/categories',
      '/',
    ]).catch((err) => console.error('[IndexNow] Category create auto-ping failed:', err))

    return { success: true, category }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function updateCategory(
  id: string,
  name: string,
  slug: string,
  isTopCategory: boolean = false,
  seoTitle?: string | null,
  seoDescription?: string | null
) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const trimmedName = name.trim()

    // Check if slug is taken by another category
    const { data: existing, error: existingError } = await supabaseAdmin
      .from('categories')
      .select('id, name')
      .eq('slug', slug)
      .neq('id', id)
      .maybeSingle()

    if (existingError) throw new Error(existingError.message)
    if (existing) {
      return { error: `Category “${existing.name}” already uses this slug` }
    }

    // Get current slug before update
    const { data: currentCat } = await supabaseAdmin
      .from('categories')
      .select('slug')
      .eq('id', id)
      .maybeSingle()

    const updatePayload: Record<string, any> = {
      name: trimmedName,
      slug,
      is_top_category: isTopCategory,
    }
    if (seoTitle !== undefined) {
      updatePayload.seo_title = seoTitle?.trim() || null
    }
    if (seoDescription !== undefined) {
      updatePayload.seo_description = seoDescription?.trim() || null
    }

    const { data: category, error } = await supabaseAdmin
      .from('categories')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')

    await invalidateAfterCategoryChange([currentCat?.slug, slug], { searchChanged: true })

    return { success: true, category }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function uploadCategoryThumbnail(categoryId: string, formData: FormData) {
  try {
    await checkAdmin()
    const file = formData.get('file') as File
    if (!file) throw new Error('File is required')

    // Convert file to base64 for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const base64Data = buffer.toString('base64')
    const mimeType = file.type || 'image/jpeg'
    const fileUri = `data:${mimeType};base64,${base64Data}`

    // Upload to Cloudinary
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const uploadResult = await cloudinary.uploader.upload(fileUri, {
      folder: `${uploadFolder}/categories`,
    })

    const supabaseAdmin = await createAdminClient()

    // First get existing category to delete old thumbnail if it exists
    const { data: existingCat, error: fetchError } = await supabaseAdmin
      .from('categories')
      .select('cloudinary_public_id')
      .eq('id', categoryId)
      .maybeSingle()

    if (fetchError) throw new Error(`Database error: ${fetchError.message}`)

    // Update category record
    const { data: category, error: updateError } = await supabaseAdmin
      .from('categories')
      .update({
        thumbnail_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
      })
      .eq('id', categoryId)
      .select()
      .single()

    if (updateError) {
      // Cleanup Cloudinary if DB update fails
      await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {})
      throw new Error(`Database error: ${updateError.message}`)
    }

    // Delete old thumbnail from Cloudinary
    if (existingCat?.cloudinary_public_id && existingCat.cloudinary_public_id !== uploadResult.public_id) {
      await cloudinary.uploader.destroy(existingCat.cloudinary_public_id).catch(() => {})
    }

    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')

    await invalidateAfterCategoryThumbnailChange()

    return { success: true, category }
  } catch (error: any) {
    console.error('Upload error:', error)
    return { error: error.message }
  }
}

export async function removeCategoryThumbnail(categoryId: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: existingCat } = await supabaseAdmin
      .from('categories')
      .select('cloudinary_public_id')
      .eq('id', categoryId)
      .maybeSingle()

    if (existingCat?.cloudinary_public_id) {
      await cloudinary.uploader.destroy(existingCat.cloudinary_public_id).catch(() => {})
    }

    const { data: category, error: updateError } = await supabaseAdmin
      .from('categories')
      .update({
        thumbnail_url: null,
        cloudinary_public_id: null,
      })
      .eq('id', categoryId)
      .select()
      .single()

    if (updateError) throw new Error(`Database error: ${updateError.message}`)

    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')

    await invalidateAfterCategoryThumbnailChange()

    return { success: true, category }
  } catch (error: any) {
    console.error('Remove category thumbnail error:', error)
    return { error: error.message }
  }
}

export async function deleteCategory(id: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: cat, error: fetchError } = await supabaseAdmin
      .from('categories')
      .select('slug, cloudinary_public_id')
      .eq('id', id)
      .single()

    if (fetchError) throw new Error(fetchError.message)

    if (cat?.cloudinary_public_id) {
      try {
        await cloudinary.uploader.destroy(cat.cloudinary_public_id)
      } catch (e) {
        console.error('Failed to delete old category thumbnail:', e)
      }
    }

    const { error } = await supabaseAdmin.from('categories').delete().eq('id', id)
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/admin/categories')
    revalidatePath('/categories')
    revalidatePath('/')

    await invalidateAfterCategoryChange([cat?.slug], { searchChanged: true })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function createTag(name: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    // Tags are internal search metadata, so every tag is stored in one
    // canonical form: lowercase, trimmed, with internal whitespace collapsed
    // to single spaces. This keeps searches reliable ("Naruto" and "naruto"
    // are the same tag) and prevents duplicates.
    const normalizedName = name.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!normalizedName) return { error: 'Tag name cannot be empty' }

    const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    if (!slug) return { error: 'Tag must contain letters or numbers' }

    // Check if tag already exists (by slug — the canonical form, so
    // case/format variants of the same word resolve to the existing tag)
    const { data: existingTag, error: existingError } = await supabaseAdmin
      .from('tags')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      
    if (existingError) throw new Error(existingError.message)
    
    if (existingTag) {
      return { success: true, tag: existingTag }
    }
    
    const { data: newTag, error } = await supabaseAdmin
      .from('tags')
      .insert({ name: normalizedName, slug })
      .select()
      .single()
      
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')

    await invalidateAfterTagChange()

    return { success: true, tag: newTag }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function deleteTag(id: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()
    const { error } = await supabaseAdmin.from('tags').delete().eq('id', id)
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')

    await invalidateAfterTagChange()

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
