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
 * GET /api/admin/models?q=<query>
 * Search models by name for the model selector combobox.
 */
export async function GET(request: Request) {
  const user = await getAdminUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.trim() || ''

  const supabase = await createAdminClient()
  let query = supabase
    .from('models')
    .select('id, name, slug, thumbnail_url')
    .order('name')
    .limit(50)

  if (q) {
    query = query.ilike('name', `%${q}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ models: data || [] })
}

/**
 * POST /api/admin/models
 * Create a new model. Accepts multipart/form-data with optional thumbnail.
 */
export async function POST(request: Request) {
  const user = await getAdminUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const name = (formData.get('name') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()
    const seo_title = (formData.get('seo_title') as string || '').trim() || null
    const seo_description = (formData.get('seo_description') as string || '').trim() || null
    let slug = (formData.get('slug') as string || '').trim()
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    if (!slug) slug = generateSlug(name)
    if (!slug) return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })

    const supabaseAdmin = await createAdminClient()

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('models')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()
    if (existing) return NextResponse.json({ error: `Slug "${slug}" already exists` }, { status: 409 })

    let thumbnailUrl: string | null = null
    let thumbnailPublicId: string | null = null

    if (thumbnailFile && thumbnailFile.size > 0) {
      const arrayBuffer = await thumbnailFile.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      const fileUri = `data:${thumbnailFile.type};base64,${base64Data}`

      const uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: MODELS_FOLDER,
        transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: model, error } = await supabaseAdmin
      .from('models')
      .insert({
        name,
        slug,
        description: description || null,
        seo_title,
        seo_description,
        thumbnail_url: thumbnailUrl,
        thumbnail_public_id: thumbnailPublicId,
      })
      .select()
      .single()

    if (error) {
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    await invalidateAfterModelChange([model.slug], { searchChanged: true })

    revalidatePath('/models')
    revalidatePath('/admin/models')
    return NextResponse.json({ model }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
