import { createAdminClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { cloudinary } from '@/lib/cloudinary'
import { getAdminUser } from '@/lib/admin-guard'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCelebrityChange } from '@/lib/cache/invalidate'

const CELEBRITIES_FOLDER = process.env.CLOUDINARY_CELEBRITIES_FOLDER || 'Celebrities/Thumbnails'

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
 * PUT /api/admin/celebrities/[id]
 * Update a celebrity. Accepts multipart/form-data.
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

    const { data: oldCelebrity } = await supabaseAdmin
      .from('celebrities')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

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
        .from('celebrities')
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
          .from('celebrities')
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
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CELEBRITIES_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (oldCelebrity?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCelebrity.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      if (oldCelebrity?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCelebrity.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: celebrity, error } = await supabaseAdmin
      .from('celebrities')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    revalidatePath('/celebrity')
    revalidatePath(`/celebrity/${celebrity.slug}`)
    if (oldCelebrity?.slug && oldCelebrity.slug !== celebrity.slug) {
      revalidatePath(`/celebrity/${oldCelebrity.slug}`)
    }
    revalidatePath('/admin/celebrities')
    await invalidateAfterCelebrityChange([oldCelebrity?.slug, celebrity.slug])

    return NextResponse.json({ celebrity })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/celebrities/[id]?force=true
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
      .eq('celebrity_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get celebrity info for cleanup
    const { data: celebrity } = await supabaseAdmin
      .from('celebrities')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ celebrity_id: null }).eq('celebrity_id', id)
    }

    const { error } = await supabaseAdmin.from('celebrities').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (celebrity?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(celebrity.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/celebrity')
    if (celebrity?.slug) revalidatePath(`/celebrity/${celebrity.slug}`)
    revalidatePath('/admin/celebrities')
    await invalidateAfterCelebrityChange([celebrity?.slug])

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
