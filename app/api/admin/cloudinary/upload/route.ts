import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

export const runtime = 'nodejs'

function isCreator(userId: string) {
  return Boolean(process.env.ADMIN_USER_ID && userId === process.env.ADMIN_USER_ID)
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user || !isCreator(user.id)) {
    return NextResponse.json({ error: 'Access denied' }, { status: 403 })
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME
  const apiKey = process.env.CLOUDINARY_API_KEY
  const apiSecret = process.env.CLOUDINARY_API_SECRET
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'

  if (!cloudName || !apiKey || !apiSecret || !serviceRoleKey) {
    return NextResponse.json({ error: 'Cloudinary is not configured' }, { status: 503 })
  }

  const adminSupabase = createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } })

  const form = await request.formData()
  const file = form.get('file')
  const title = String(form.get('title') || '').trim()
  const description = String(form.get('description') || '').trim()
  const categoryId = String(form.get('category_id') || '').trim() || null
  const tags = String(form.get('tags') || '').split(',').map((tag) => tag.trim()).filter(Boolean)

  if (!(file instanceof File) || !file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'Please select a valid image file' }, { status: 400 })
  }
  if (!title) return NextResponse.json({ error: 'A title is required' }, { status: 400 })
  if (file.size > 15 * 1024 * 1024) return NextResponse.json({ error: 'Images must be 15MB or smaller' }, { status: 400 })

  const timestamp = Math.floor(Date.now() / 1000)
  const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`
  const signature = createHash('sha1').update(signatureBase).digest('hex')
  const upload = new FormData()
  upload.append('file', file)
  upload.append('api_key', apiKey)
  upload.append('timestamp', String(timestamp))
  upload.append('folder', folder)
  upload.append('signature', signature)

  const cloudinaryResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: 'POST', body: upload })
  const cloudinary = await cloudinaryResponse.json()
  if (!cloudinaryResponse.ok) return NextResponse.json({ error: cloudinary.error?.message || 'Cloudinary upload failed' }, { status: 502 })

  const { data: image, error: imageError } = await adminSupabase.from('images').insert({
    title,
    description: description || null,
    image_url: cloudinary.secure_url,
    cloudinary_public_id: cloudinary.public_id,
    category_id: categoryId,
    creator_id: user.id,
    width: cloudinary.width,
    height: cloudinary.height,
    is_published: true,
  }).select('id, title, image_url, cloudinary_public_id').single()

  if (imageError) return NextResponse.json({ error: imageError.message }, { status: 500 })
  return NextResponse.json({ image, tags })
}
