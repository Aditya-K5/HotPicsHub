import { createClient, createAdminClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { invalidateAfterCreatorChange } from '@/lib/cache/invalidate'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const CREATORS_FOLDER = process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) return null
  return user
}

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
 * PUT /api/admin/creators/[id]
 * Update a creator. Accepts multipart/form-data.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const formData = await request.formData()
    const supabaseAdmin = await createAdminClient()

    const { data: oldCreator } = await supabaseAdmin
      .from('creators')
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
        .from('creators')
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
          .from('creators')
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

    const removeThumbnail = formData.get('removeThumbnail') === 'true'
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: CREATORS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      updates.thumbnail_url = uploadResult.secure_url
      updates.thumbnail_public_id = uploadResult.public_id

      if (oldCreator?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCreator.thumbnail_public_id).catch(() => {})
      }
    } else if (removeThumbnail) {
      if (oldCreator?.thumbnail_public_id) {
        await cloudinary.uploader.destroy(oldCreator.thumbnail_public_id).catch(() => {})
      }
      updates.thumbnail_url = null
      updates.thumbnail_public_id = null
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ message: 'No changes' })
    }

    const { data: creator, error } = await supabaseAdmin
      .from('creators')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    revalidatePath('/creator')
    revalidatePath('/creators')
    revalidatePath(`/creator/${creator.slug}`)
    if (oldCreator?.slug && oldCreator.slug !== creator.slug) {
      revalidatePath(`/creator/${oldCreator.slug}`)
    }
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([oldCreator?.slug, creator.slug])

    return NextResponse.json({ creator })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

/**
 * DELETE /api/admin/creators/[id]?force=true
 */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const { searchParams } = new URL(request.url)
    const force = searchParams.get('force') === 'true'
    const supabaseAdmin = await createAdminClient()

    // Count images referencing this creator
    const { count } = await supabaseAdmin
      .from('images')
      .select('*', { count: 'exact', head: true })
      .eq('content_creator_id', id)

    if ((count || 0) > 0 && !force) {
      return NextResponse.json({ requiresConfirm: true, imageCount: count }, { status: 409 })
    }

    // Get creator info for cleanup
    const { data: creator } = await supabaseAdmin
      .from('creators')
      .select('slug, thumbnail_public_id')
      .eq('id', id)
      .single()

    // Disassociate images
    if ((count || 0) > 0) {
      await supabaseAdmin.from('images').update({ content_creator_id: null }).eq('content_creator_id', id)
    }

    const { error } = await supabaseAdmin.from('creators').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    if (creator?.thumbnail_public_id) {
      await cloudinary.uploader.destroy(creator.thumbnail_public_id).catch(() => {})
    }

    revalidatePath('/creator')
    revalidatePath('/creators')
    if (creator?.slug) revalidatePath(`/creator/${creator.slug}`)
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([creator?.slug])

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
