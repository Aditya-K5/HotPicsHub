import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'You must be logged in to upload photos.' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const collectionId = ((formData.get('collectionId') as string | null) ?? '').trim()
    let title = ((formData.get('title') as string | null) ?? '').trim()
    const note = ((formData.get('note') as string | null) ?? '').trim() || null

    if (!collectionId) {
      return NextResponse.json({ error: 'Collection ID is required.' }, { status: 400 })
    }

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Please select a photo to upload.' }, { status: 400 })
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported photo format (${file.type || 'unknown'}). Use JPG, PNG, WEBP, GIF, or AVIF.` },
        { status: 400 }
      )
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `Photo is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.` },
        { status: 400 }
      )
    }

    const supabaseAdmin = await createAdminClient()
    const { data: collection } = await supabaseAdmin
      .from('collections')
      .select('id, user_id, slug')
      .eq('id', collectionId)
      .maybeSingle()

    if (!collection || collection.user_id !== user.id) {
      return NextResponse.json({ error: 'Collection not found or permission denied.' }, { status: 403 })
    }

    if (!title && file.name) {
      title = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
    }
    title = (title || 'Photo').slice(0, 160)

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`
    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/Collections'

    let uploadResult: { secure_url: string; public_id: string; width: number; height: number }
    try {
      uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: uploadFolder,
        resource_type: 'image',
      })
    } catch (uploadError: unknown) {
      const message = uploadError instanceof Error ? uploadError.message : 'network error'
      return NextResponse.json({ error: `Photo upload failed: ${message}` }, { status: 502 })
    }

    const { data: item, error: insertError } = await supabaseAdmin
      .from('collection_items')
      .insert({
        collection_id: collection.id,
        user_id: user.id,
        item_type: 'photo',
        title,
        note: note ? note.slice(0, 400) : null,
        photo_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
      })
      .select('*')
      .single()

    if (insertError || !item) {
      await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {})
      return NextResponse.json(
        { error: insertError?.message || 'Failed to save photo to collection.' },
        { status: 500 }
      )
    }

    revalidatePath('/collections')
    revalidatePath(`/collections/${collection.slug}`)
    return NextResponse.json({ item })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected upload error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
