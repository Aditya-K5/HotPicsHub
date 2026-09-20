'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { isUserAdmin } from '@/lib/auth-admin'
import { invalidateAfterModelChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const MODELS_FOLDER = process.env.CLOUDINARY_MODELS_FOLDER || 'Models/Thumbnails'

// ---------------------------------------------------------------------------
// Auth guard
// ---------------------------------------------------------------------------
async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) throw new Error('Unauthorized')
  return user!.id
}

// ---------------------------------------------------------------------------
// Slug generator
// ---------------------------------------------------------------------------
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// ---------------------------------------------------------------------------
// Public: list all models with image counts
// ---------------------------------------------------------------------------
export async function getModels() {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('models')
      .select('id, name, slug, thumbnail_url, description, created_at')
      .order('name')

    if (error) throw new Error(error.message)

    // Fetch image counts in one query
    const supabaseAdmin = await createAdminClient()
    const modelIds = (data || []).map(m => m.id)
    
    let countMap: Record<string, number> = {}
    if (modelIds.length > 0) {
      const { data: imageCounts } = await supabaseAdmin
        .from('images')
        .select('model_id')
        .in('model_id', modelIds)
        .eq('is_published', true)
      
      for (const row of imageCounts || []) {
        if (row.model_id) {
          countMap[row.model_id] = (countMap[row.model_id] || 0) + 1
        }
      }
    }

    return {
      success: true,
      models: (data || []).map(m => ({
        ...m,
        image_count: countMap[m.id] || 0,
      })),
    }
  } catch (error: any) {
    return { error: error.message }
  }
}

// ---------------------------------------------------------------------------
// Public: get single model by slug
// ---------------------------------------------------------------------------
export async function getModelBySlug(slug: string) {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('models')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error) throw new Error(error.message)
    if (!data) return { error: 'Model not found' }

    return { success: true, model: data }
  } catch (error: any) {
    return { error: error.message }
  }
}

// ---------------------------------------------------------------------------
// Admin: list models for selector (searchable)
// ---------------------------------------------------------------------------
export async function searchModels(query?: string) {
  try {
    const supabase = await createClient()
    let q = supabase
      .from('models')
      .select('id, name, slug, thumbnail_url')
      .order('name')
      .limit(50)

    if (query?.trim()) {
      q = q.ilike('name', `%${query.trim()}%`)
    }

    const { data, error } = await q
    if (error) throw new Error(error.message)
    return { success: true, models: data || [] }
  } catch (error: any) {
    return { error: error.message }
  }
}

// ---------------------------------------------------------------------------
// Admin: create model
// ---------------------------------------------------------------------------
export interface CreateModelInput {
  name: string
  slug?: string
  description?: string
  thumbnailFile?: File | null
}

export async function createModel(data: CreateModelInput) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const name = data.name.trim()
    if (!name) return { error: 'Model name is required' }

    const slug = (data.slug?.trim() || generateSlug(name))
    if (!slug) return { error: 'Could not generate a valid slug' }

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('models')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()
    if (existing) return { error: `A model with slug "${slug}" already exists` }

    let thumbnailUrl: string | null = null
    let thumbnailPublicId: string | null = null

    // Upload thumbnail if provided
    if (data.thumbnailFile && data.thumbnailFile.size > 0) {
      const arrayBuffer = await data.thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${data.thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: model, error } = await supabaseAdmin
      .from('models')
      .insert({
        name,
        slug,
        description: data.description?.trim() || null,
        thumbnail_url: thumbnailUrl,
        thumbnail_public_id: thumbnailPublicId,
      })
      .select()
      .single()

    if (error) {
      // Cleanup Cloudinary if DB fails
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId)
      throw new Error(error.message)
    }

    revalidatePath('/models')
    revalidatePath('/admin/models')
    revalidatePath('/')

    await invalidateAfterModelChange([model.slug], { searchChanged: true })

    submitUrlsToIndexNow([
      `/models/${model.slug}`,
      '/models',
      '/',
    ]).catch((err) => console.error('[IndexNow] Model create auto-ping failed:', err))

    return { success: true, model }
  } catch (error: any) {
    return { error: error.message }
  }
}

// ---------------------------------------------------------------------------
// Admin: update model
// ---------------------------------------------------------------------------
export interface UpdateModelInput {
  name?: string
  slug?: string
  description?: string
  thumbnailFile?: File | null
  removeThumbnail?: boolean
}

export async function updateModel(id: string, data: UpdateModelInput) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const updates: Record<string, unknown> = {}

    if (data.name !== undefined) {
      const name = data.name.trim()
      if (!name) return { error: 'Model name cannot be empty' }
      updates.name = name
    }

    if (data.slug !== undefined) {
      const slug = data.slug.trim()
      if (!slug) return { error: 'Slug cannot be empty' }
      // Check uniqueness (excluding self)
      const { data: existing } = await supabaseAdmin
        .from('models')
        .select('id')
        .eq('slug', slug)
        .neq('id', id)
        .maybeSingle()
      if (existing) return { error: `Slug "${slug}" is already in use` }
      updates.slug = slug
    }

    if (data.description !== undefined) {
      updates.description = data.description.trim() || null
    }

    // Get current model info (slug and thumbnail)
    const { data: current } = await supabaseAdmin
      .from('models')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .maybeSingle()

    // Handle thumbnail
    if (data.thumbnailFile && data.thumbnailFile.size > 0) {
      const arrayBuffer = await data.thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${data.thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      // Delete old thumbnail from Cloudinary
      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
    } else if (data.removeThumbnail) {
      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length > 0) {
      const { error } = await supabaseAdmin
        .from('models')
        .update(updates)
        .eq('id', id)
      if (error) throw new Error(error.message)
    }

    // Fetch updated slug for path revalidation
    const { data: updated } = await supabaseAdmin
      .from('models')
      .select('slug')
      .eq('id', id)
      .single()

    revalidatePath('/models')
    if (updated?.slug) revalidatePath(`/models/${updated.slug}`)
    revalidatePath('/admin/models')
    revalidatePath('/')

    await invalidateAfterModelChange([current?.slug, updated?.slug], {
      relatedChanged: true,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

// ---------------------------------------------------------------------------
// Admin: delete model
// ---------------------------------------------------------------------------
export async function deleteModel(id: string, force = false) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    // Count associated images
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('model_id', id)

    if ((count || 0) > 0 && !force) {
      return {
        error: null,
        requiresConfirm: true,
        imageCount: count || 0,
      }
    }

    // Get Cloudinary public_id for cleanup
    const { data: model } = await supabaseAdmin
      .from('models')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images (set model_id = null)
    if ((count || 0) > 0) {
      await supabaseAdmin
        .from('images')
        .update({ model_id: null })
        .eq('model_id', id)
    }

    // Delete model from DB
    const { error } = await supabaseAdmin.from('models').delete().eq('id', id)
    if (error) throw new Error(error.message)

    // Cleanup Cloudinary thumbnail
    if (model?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(model.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/models')
    if (model?.slug) revalidatePath(`/models/${model.slug}`)
    revalidatePath('/admin/models')
    revalidatePath('/')

    await invalidateAfterModelChange([model?.slug], {
      relatedChanged: true,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
