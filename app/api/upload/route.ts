import { createClient, createAdminClient } from '@/lib/supabase/server'
import { uploadPhotosToCloudinary, destroyCloudinaryAssets } from '@/lib/cloudinary-batch'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { invalidateAfterImageChange, invalidateAfterTagChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const MAX_FILES_PER_POST = 20
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

export async function POST(request: Request) {
  try {
    // 1. Authenticate user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'You must be logged in to upload images.' },
        { status: 401 }
      )
    }

    // 2. Parse form data (supports both single `file` and multi-photo `files`)
    const formData = await request.formData()
    const rawMulti = formData.getAll('files').filter((f): f is File => f instanceof File && f.size > 0)
    const singleFile = formData.get('file')
    const files: File[] =
      rawMulti.length > 0
        ? rawMulti
        : singleFile instanceof File && singleFile.size > 0
        ? [singleFile]
        : []

    let title = ((formData.get('title') as string | null) ?? '').trim()
    const categoryId = ((formData.get('categoryId') as string | null) ?? '').trim()
    const rawTags = Array.from(new Set(formData.getAll('tags').map(String).map((t) => t.trim()).filter(Boolean)))

    // 3. Validation
    if (files.length === 0) {
      return NextResponse.json({ error: 'Please select at least one image to upload.' }, { status: 400 })
    }
    if (files.length > MAX_FILES_PER_POST) {
      return NextResponse.json(
        { error: `Maximum ${MAX_FILES_PER_POST} photos per carousel post.` },
        { status: 400 }
      )
    }

    for (const file of files) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: `Unsupported file format (${file.type || 'unknown'}) for ${file.name}. Use JPG, PNG, WEBP, or GIF.` },
          { status: 400 }
        )
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: `${file.name} is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.` },
          { status: 400 }
        )
      }
    }

    // Default title if empty: use humanized first file name
    if (!title && files[0].name) {
      title = files[0].name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
    }

    // 4. Upload all photos to Cloudinary concurrently (batches of 3)
    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/UserUploads'
    let uploaded: Awaited<ReturnType<typeof uploadPhotosToCloudinary>>
    try {
      uploaded = await uploadPhotosToCloudinary(files, uploadFolder, 3)
    } catch (uploadError: any) {
      console.error('[API /upload] Cloudinary error:', uploadError)
      return NextResponse.json(
        { error: `Upload storage failed: ${uploadError?.message || 'network error'}` },
        { status: 502 }
      )
    }

    const primary = uploaded[0]
    const extraImages = uploaded.slice(1).map((u) => ({
      url: u.secure_url,
      public_id: u.public_id,
      width: u.width,
      height: u.height,
    }))

    // 5. Insert record into Supabase using admin client
    const supabaseAdmin = await createAdminClient()

    let { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title: title || 'Untitled',
        alt_text: title || null,
        description: null,
        image_url: primary.secure_url,
        cloudinary_public_id: primary.public_id,
        extra_images: extraImages,
        width: primary.width,
        height: primary.height,
        category_id: categoryId || null,
        creator_id: user.id,
        is_published: true,
      })
      .select('*, category:categories(slug)')
      .single()

    // Fallback if extra_images migration hasn't been applied yet
    if (imageError && imageError.message?.includes('extra_images')) {
      if (extraImages.length > 0) {
        await destroyCloudinaryAssets(extraImages.map((e) => e.public_id))
      }
      const retry = await supabaseAdmin
        .from('images')
        .insert({
          title: title || 'Untitled',
          alt_text: title || null,
          description: null,
          image_url: primary.secure_url,
          cloudinary_public_id: primary.public_id,
          width: primary.width,
          height: primary.height,
          category_id: categoryId || null,
          creator_id: user.id,
          is_published: true,
        })
        .select('*, category:categories(slug)')
        .single()
      image = retry.data
      imageError = retry.error
    }

    if (imageError || !image) {
      console.error('[API /upload] Database insert error:', imageError)
      await destroyCloudinaryAssets(uploaded.map((u) => u.public_id))
      return NextResponse.json(
        { error: `Database error: ${imageError?.message || 'Insert failed'}` },
        { status: 500 }
      )
    }

    // 6. Associate tags if provided
    let hadNewTag = false
    if (rawTags.length > 0) {
      const resolvedTagIds: string[] = []
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

      for (const rawTag of rawTags) {
        if (uuidRegex.test(rawTag)) {
          resolvedTagIds.push(rawTag)
          continue
        }

        const normalizedName = rawTag.toLowerCase().replace(/\s+/g, ' ')
        const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        if (!slug) continue

        const { data: existingTag } = await supabaseAdmin
          .from('tags')
          .select('id')
          .eq('slug', slug)
          .maybeSingle()

        if (existingTag?.id) {
          resolvedTagIds.push(existingTag.id)
        } else {
          const { data: newTag, error: tagInsertErr } = await supabaseAdmin
            .from('tags')
            .insert({ name: normalizedName, slug })
            .select('id')
            .single()

          if (newTag?.id) {
            resolvedTagIds.push(newTag.id)
            hadNewTag = true
          } else {
            console.warn('[API /upload] Tag creation error:', tagInsertErr)
          }
        }
      }

      const uniqueTagIds = Array.from(new Set(resolvedTagIds))
      if (uniqueTagIds.length > 0) {
        const tagRecords = uniqueTagIds.map((tId) => ({
          image_id: image.id,
          tag_id: tId,
        }))
        try {
          await supabaseAdmin.from('image_tags').upsert(tagRecords, {
            onConflict: 'image_id,tag_id',
            ignoreDuplicates: true,
          })
        } catch (tErr) {
          console.warn('[API /upload] Tag association warning:', tErr)
        }
      }
    }

    if (hadNewTag) {
      await invalidateAfterTagChange()
    }

    // 7. Revalidate and invalidate caches
    const catSlug = (unwrapJoin(image.category) as any)?.slug
    revalidatePath('/')
    revalidatePath('/profile')
    revalidatePath(`/user/${user.id}`)
    revalidatePath('/admin/images')
    if (catSlug) {
      revalidatePath(`/categories/${catSlug}`)
    }

    await invalidateAfterImageChange({
      categorySlugs: catSlug ? [catSlug] : [],
      modelSlugs: [],
      celebritySlugs: [],
      creatorSlugs: [],
      relatedChanged: false,
      searchChanged: true,
    })

    return NextResponse.json({
      success: true,
      image: {
        id: image.id,
        title: image.title,
        description: image.description || '',
        image_url: image.image_url,
        extra_images: (image as any).extra_images || extraImages,
        category_id: image.category_id,
        category: unwrapJoin(image.category) as any,
        created_at: image.created_at,
        tags: rawTags,
      },
    })
  } catch (err: any) {
    console.error('[API /upload] Unhandled error:', err)
    return NextResponse.json(
      { error: err?.message || 'An unexpected error occurred during upload.' },
      { status: 500 }
    )
  }
}
