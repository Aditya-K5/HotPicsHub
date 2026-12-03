import { createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { getAdminUser } from '@/lib/admin-guard'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'

/**
 * Admin upload endpoint used by the Bulk Upload queue.
 *
 * Supports both single-image uploads (`file`) and multi-photo carousel uploads (`files`),
 * uploading concurrently to Cloudinary and storing extra slides in `images.extra_images`.
 */

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const MAX_CAROUSEL_PHOTOS = 20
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
    const user = await getAdminUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const rawFiles = formData
      .getAll('files')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    const singleFile = formData.get('file')
    const files =
      rawFiles.length > 0
        ? rawFiles
        : singleFile instanceof File && singleFile.size > 0
          ? [singleFile]
          : []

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
    if (files.length === 0) {
      return NextResponse.json({ error: 'File is required' }, { status: 400 })
    }
    if (files.length > MAX_CAROUSEL_PHOTOS) {
      return NextResponse.json({ error: `Maximum ${MAX_CAROUSEL_PHOTOS} photos allowed per post` }, { status: 400 })
    }
    for (const f of files) {
      if (!ALLOWED_MIME_TYPES.has(f.type)) {
        return NextResponse.json({ error: `Unsupported file type: ${f.type || 'unknown'}` }, { status: 400 })
      }
      if (f.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json({ error: `File "${f.name}" is too large (max ${MAX_FILE_SIZE_MB} MB)` }, { status: 400 })
      }
    }

    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const supabaseAdmin = await createAdminClient()

    let uploadedPhotos
    try {
      uploadedPhotos = await uploadPhotosToCloudinary(files, uploadFolder, 3)
    } catch (error: any) {
      console.error('Bulk upload storage error:', error)
      return NextResponse.json({ error: `Storage error: ${error?.message || 'failed to upload file'}` }, { status: 502 })
    }

    const uploadedPublicIds = uploadedPhotos.map((p) => p.public_id)
    const primary = uploadedPhotos[0]
    const extraImages = uploadedPhotos.slice(1).map((p) => ({
      url: p.secure_url,
      public_id: p.public_id,
      width: p.width,
      height: p.height,
    }))

    const basePayload = {
      title,
      alt_text: altText || null,
      description: description || null,
      image_url: primary.secure_url,
      cloudinary_public_id: primary.public_id,
      width: primary.width,
      height: primary.height,
      category_id: categoryId || null,
      model_id: modelId || null,
      celebrity_id: celebrityId || null,
      content_creator_id: creatorId || null,
      creator_id: user!.id,
      is_published: isPublished,
    }

    // Insert the image record (gracefully handle unmigrated extra_images column)
    let { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        ...basePayload,
        ...(extraImages.length > 0 ? { extra_images: extraImages } : {}),
      })
      .select()
      .single()

    if (imageError && imageError.message?.includes('extra_images')) {
      const retry = await supabaseAdmin
        .from('images')
        .insert(basePayload)
        .select()
        .single()
      image = retry.data
      imageError = retry.error
      if (!imageError && extraImages.length > 0) {
        await destroyCloudinaryAssets(extraImages.map((item) => item.public_id))
      }
    }

    if (imageError || !image) {
      // Cleanup Cloudinary if the DB insert fails
      await destroyCloudinaryAssets(uploadedPublicIds)
      console.error('Bulk upload database error:', imageError)
      return NextResponse.json({ error: `Database error: ${imageError?.message || 'Insert failed'}` }, { status: 500 })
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
        await destroyCloudinaryAssets(uploadedPublicIds)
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
