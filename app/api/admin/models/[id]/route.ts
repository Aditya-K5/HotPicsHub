import { createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { cloudinary } from '@/lib/cloudinary'
import { getAdminUser } from '@/lib/admin-guard'
import { revalidatePath } from 'next/cache'
import { invalidateAfterModelChange } from '@/lib/cache/invalidate'

const MODELS_FOLDER = process.env.CLOUDINARY_MODELS_FOLDER || 'Models/Thumbnails'

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * PUT /api/admin/models/[id]
 * Update a model. Accepts multipart/form-data.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getAdminUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const formData = await request.formData()
    const supabaseAdmin = await createAdminClient()

    const updates: Record<string, unknown> = {}

    const name = (formData.get('name') as string | null)?.trim()
    if (name !== undefined && name !== null) {
      if (!name) return NextResponse.json({ error: 'Name cannot be empty' }, { status: 400 })
      updates.name = name
    }

    const slugInput = (formData.get('slug') as string | null)?.trim()
    if (slugInput !== undefined && slugInput !== null && slugInput !== '') {
      // Check uniqueness
      const { data: existing } = await supabaseAdmin
        .from('models')
        .select('id')
        .eq('slug', slugInput)
        .neq('id', id)
        .maybeSingle()
      if (existing) return NextResponse.json({ error: `Slug "${slugInput}" already exists` }, { status: 409 })
      updates.slug = slugInput
    } else if (name) {
      // Auto-generate slug from new name if slug not supplied
      const newSlug = generateSlug(name)
      if (newSlug) {
        const { data: existing } = await supabaseAdmin
          .from('models')
          .select('id')
          .eq('slug', newSlug)
          .neq('id', id)
          .maybeSingle()
        if (!existing) updates.slug = newSlug
      }
    }

    const description = formData.get('description') as string | null
    if (description !== null) {
      updates.description = description.trim() || null
    }

    const seoTitle = formData.get('seo_title') as string | null
    if (seoTitle !== null) {
      updates.seo_title = seoTitle.trim() || null
    }

    const seoDescription = formData.get('seo_description') as string | null
    if (seoDescription !== null) {
      updates.seo_description = seoDescription.trim() || null
    }

    const removeThumbnail = formData.get('removeThumbnail') === 'true'
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (thumbnailFile && thumbnailFile.size > 0) {
      // Get current thumbnail for cleanup
      const { data: current } = await supabaseAdmin
        .from('models')
        .select('thumbnail_public_id')
        .eq('id', id)
        .single()

      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      const { data: current } = await supabaseAdmin
        .from('models')
        .select('thumbnail_public_id')
        .eq('id', id)
        .single()
      if (current?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(current.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: model, error } = await supabaseAdmin
      .from('models')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    await invalidateAfterModelChange([model.slug], { searchChanged: true })

    revalidatePath('/models')
    revalidatePath(`/models/${model.slug}`)
    revalidatePath('/admin/models')
    return NextResponse.json({ model })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/models/[id]?force=true
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getAdminUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const force = searchParams.get('force') === 'true'
    const supabaseAdmin = await createAdminClient()

    // Count images
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('model_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get model info for cleanup
    const { data: model } = await supabaseAdmin
      .from('models')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ model_id: null }).eq('model_id', id)
    }

    const { error } = await supabaseAdmin.from('models').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (model?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(model.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/models')
    if (model?.slug) revalidatePath(`/models/${model.slug}`)
    revalidatePath('/admin/models')
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
