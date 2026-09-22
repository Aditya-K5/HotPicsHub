import { createClient, createAdminClient } from '@/lib/supabase/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { isUserAdmin } from '@/lib/auth-admin'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * Admin-only single-file upload endpoint used by the Bulk Upload queue.
 *
 * It mirrors the exact same storage/database flow as the `uploadImage`
 * server action (Cloudinary → images → image_tags) but is exposed as a
 * route handler so the bulk uploader can track real per-file upload
 * progress with XMLHttpRequest progress events — something server
 * actions cannot provide.
 *
 * Tags are internal search metadata: they are accepted as existing tag
 * UUIDs (created/reused up-front through the shared `createTag` server
 * action) and are never returned to the public site.
 */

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
    // Same admin check as the server actions
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!isUserAdmin(user)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const title = ((formData.get('title') as string | null) ?? '').trim()
    const altText = ((formData.get('altText') as string | null) ?? '').trim()
    const description = ((formData.get('description') as string | null) ?? '').trim()
    const categoryId = ((formData.get('categoryId') as string | null) ?? '').trim()
    const modelId = ((formData.get('modelId') as string | null) ?? '').trim()
    const celebrityId = ((formData.get('celebrityId') as string | null) ?? '').trim()
    const creatorId = ((formData.get('creatorId') as string | null) ?? '').trim()
    const isPublished = formData.get('isPublished') === 'true'
    // Array of existing tag UUIDs (deduped)
    const tagIds = Array.from(new Set(formData.getAll('tags').map(String).filter(Boolean)))

    // Server-side validation (the client validates first, but never trust it)
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'File is required' }, { status: 400 })
    }
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json({ error: `Unsupported file type: ${file.type || 'unknown'}` }, { status: 400 })
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: `File is too large (max ${MAX_FILE_SIZE_MB} MB)` }, { status: 400 })
    }

    // Upload to Cloudinary (same storage system as the single-image uploader)
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'

    const supabaseAdmin = await createAdminClient()

    let uploadResult
    try {
      uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: uploadFolder,
      })
    } catch (error: any) {
      console.error('Bulk upload storage error:', error)
      return NextResponse.json({ error: `Storage error: ${error?.message || 'failed to upload file'}` }, { status: 502 })
    }

    // Insert the image record
    const { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title,
        alt_text: altText || null,
        description: description || null,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
        model_id: modelId || null,
        celebrity_id: celebrityId || null,
        content_creator_id: creatorId || null,
        creator_id: user!.id,
        is_published: isPublished,
      })
      .select()
      .single()

    if (imageError) {
      // Cleanup Cloudinary if the DB insert fails
      await cloudinary.uploader.destroy(uploadResult.public_id)
      console.error('Bulk upload database error:', imageError)
      return NextResponse.json({ error: `Database error: ${imageError.message}` }, { status: 500 })
    }

    // Create image_tags relationships (primary key (image_id, tag_id) makes
    // this idempotent — `on conflict do nothing` guards against races)
    if (tagIds.length > 0) {
      const { error: tagsError } = await supabaseAdmin
        .from('image_tags')
        .upsert(tagIds.map(tag_id => ({ image_id: image.id, tag_id })), {
          onConflict: 'image_id,tag_id',
          ignoreDuplicates: true,
        })
      if (tagsError) {
        console.error('Bulk upload tag association error:', tagsError)
        // Cleanup to maintain consistency
        await supabaseAdmin.from('images').delete().eq('id', image.id)
        await cloudinary.uploader.destroy(uploadResult.public_id)
        return NextResponse.json({ error: `Failed to associate tags: ${tagsError.message}` }, { status: 500 })
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    if (modelId) {
      revalidatePath('/models')
      revalidatePath('/models/[slug]', 'page')
      revalidatePath('/pornstar')
    }
    if (celebrityId) {
      revalidatePath('/celebrity')
      revalidatePath('/celebrity/[slug]', 'page')
    }
    if (creatorId) {
      revalidatePath('/creator')
      revalidatePath('/creator/[slug]', 'page')
      revalidatePath('/creators')
    }

    // Invalidate Redis caches
    let categorySlug: string | undefined
    let modelSlug: string | undefined
    let celebritySlug: string | undefined
    let creatorSlug: string | undefined
    if (categoryId) {
      const { data: cat } = await supabaseAdmin.from('categories').select('slug').eq('id', categoryId).maybeSingle()
      categorySlug = cat?.slug
    }
    if (modelId) {
      const { data: mdl } = await supabaseAdmin.from('models').select('slug').eq('id', modelId).maybeSingle()
      modelSlug = mdl?.slug
    }
    if (celebrityId) {
      const { data: celeb } = await supabaseAdmin.from('celebrities').select('slug').eq('id', celebrityId).maybeSingle()
      celebritySlug = celeb?.slug
    }
    if (creatorId) {
      const { data: crt } = await supabaseAdmin.from('creators').select('slug').eq('id', creatorId).maybeSingle()
      creatorSlug = crt?.slug
    }
    await invalidateAfterImageChange({
      categorySlugs: [categorySlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebritySlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: false,
      searchChanged: true,
    })

    if (isPublished) {
      submitUrlsToIndexNow([
        `/photo/${image.id}`,
        '/',
        ...(categorySlug ? [`/categories/${categorySlug}`] : []),
        ...(modelSlug ? [`/models/${modelSlug}`] : []),
        ...(celebritySlug ? [`/celebrity/${celebritySlug}`] : []),
        ...(creatorSlug ? [`/creator/${creatorSlug}`] : []),
      ]).catch((err) => console.error('[IndexNow] Bulk upload auto-ping failed:', err))
    }

    return NextResponse.json({ success: true, image })
  } catch (error: any) {
    console.error('Bulk upload error:', error)
    return NextResponse.json({ error: error?.message || 'Unexpected server error' }, { status: 500 })
  }
}
