import { createClient, createAdminClient } from '@/lib/supabase/server'
import { cloudinary } from '@/lib/cloudinary'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { invalidateAfterImageChange, invalidateAfterTagChange } from '@/lib/cache/invalidate'
import { unwrapJoin } from '@/lib/supabase/unwrap'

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
    // 1. Authenticate user
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json(
        { error: 'You must be logged in to upload images.' },
        { status: 401 }
      )
    }

    // 2. Parse form data
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    let title = ((formData.get('title') as string | null) ?? '').trim()
    const categoryId = ((formData.get('categoryId') as string | null) ?? '').trim()
    const rawTags = Array.from(new Set(formData.getAll('tags').map(String).map((t) => t.trim()).filter(Boolean)))
    let description = ((formData.get('description') as string | null) ?? '').trim()
    if (!description && rawTags.length > 0) {
      description = rawTags.join(', ')
    }

    // 3. Validation
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Please select an image to upload.' }, { status: 400 })
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file format (${file.type || 'unknown'}). Please upload a JPG, PNG, WEBP, or GIF.` },
        { status: 400 }
      )
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.` },
        { status: 400 }
      )
    }

    // Default title if empty: use humanized file name
    if (!title && file.name) {
      title = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
    }

    // 4. Convert file to buffer for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const fileUri = `data:${file.type};base64,${buffer.toString('base64')}`
    const uploadFolder = (process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls') + '/UserUploads'

    let uploadResult: any
    try {
      uploadResult = await cloudinary.uploader.upload(fileUri, {
        folder: uploadFolder,
        resource_type: 'image',
      })
    } catch (uploadError: any) {
      console.error('[API /upload] Cloudinary error:', uploadError)
      return NextResponse.json(
        { error: `Upload storage failed: ${uploadError?.message || 'network error'}` },
        { status: 502 }
      )
    }

    // 5. Insert record into Supabase using admin client to ensure permissions
    const supabaseAdmin = await createAdminClient()

    const { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title: title || 'Untitled',
        alt_text: title || null,
        description: description || null,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
        creator_id: user.id,
        is_published: true, // Option 1: Live immediately
      })
      .select('*, category:categories(slug)')
      .single()

    if (imageError) {
      console.error('[API /upload] Database insert error:', imageError)
      // Cleanup Cloudinary image if DB insert failed
      await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {})
      return NextResponse.json(
        { error: `Database error: ${imageError.message}` },
        { status: 500 }
      )
    }

    // 6. Associate tags if provided (either tag IDs or tag names to be found or created)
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

        // Check if tag already exists
        const { data: existingTag } = await supabaseAdmin
          .from('tags')
          .select('id')
          .eq('slug', slug)
          .maybeSingle()

        if (existingTag?.id) {
          resolvedTagIds.push(existingTag.id)
        } else {
          // Create new tag in database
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
