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
 * GET /api/admin/creators?q=<query>
 * Search creators by name for the creator selector combobox or list.
 */
export async function GET(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.trim() || ''

  const supabase = await createAdminClient()
  let query = supabase
    .from('creators')
    .select('id, name, slug, thumbnail_url')
    .order('name')
    .limit(50)

  if (q) {
    query = query.ilike('name', `%${q}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ creators: data || [] })
}

/**
 * POST /api/admin/creators
 * Create a new creator. Accepts multipart/form-data with optional thumbnail.
 */
export async function POST(request: Request) {
  const user = await checkAdmin()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const formData = await request.formData()
    const name = (formData.get('name') as string || '').trim()
    const description = (formData.get('description') as string || '').trim()
    let slug = (formData.get('slug') as string || '').trim()
    const thumbnailFile = formData.get('thumbnail') as File | null

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    if (!slug) slug = generateSlug(name)
    if (!slug) return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })

    const supabaseAdmin = await createAdminClient()

    // Check uniqueness
    const { data: existing } = await supabaseAdmin
      .from('creators')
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
        folder: CREATORS_FOLDER,
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
      })
      thumbnailUrl = uploadResult.secure_url
      thumbnailPublicId = uploadResult.public_id
    }

    const { data: creator, error } = await supabaseAdmin
      .from('creators')
      .insert({
        name,
        slug,
        description: description || null,
        thumbnail_url: thumbnailUrl,
        thumbnail_public_id: thumbnailPublicId,
      })
      .select()
      .single()

    if (error) {
      if (thumbnailPublicId) await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    revalidatePath('/creator')
    revalidatePath('/creators')
    revalidatePath('/admin/creators')
    await invalidateAfterCreatorChange([slug])

    return NextResponse.json({ creator }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
