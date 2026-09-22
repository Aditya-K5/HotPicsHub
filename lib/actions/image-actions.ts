'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { v2 as cloudinary } from 'cloudinary'
import { revalidatePath } from 'next/cache'
import { isUserAdmin } from '@/lib/auth-admin'
import { invalidateAfterImageChange } from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'
import { randomUUID } from 'node:crypto'
import { invalidateTags } from '@/lib/cache'
import { CACHE_TAG } from '@/lib/cache/keys'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    throw new Error('Unauthorized')
  }
  return user!.id
}

export async function uploadImage(formData: FormData) {
  try {
    const adminUserId = await checkAdmin()
    
    const file = formData.get('file') as File
    const title = (formData.get('title') as string | null) ?? ''
    const altText = (formData.get('altText') as string | null) ?? ''
    const description = (formData.get('description') as string | null) ?? ''
    const categoryId = formData.get('categoryId') as string
    const modelId = (formData.get('modelId') as string | null) || null
    const celebrityId = (formData.get('celebrityId') as string | null) || null
    const creatorId = (formData.get('creatorId') as string | null) || null
    const tags = formData.getAll('tags') as string[] // array of tag UUIDs
    const isPublished = formData.get('isPublished') === 'true'

    // Title is optional — the schema requires a non-null value, so an
    // untitled upload is stored as an empty string (no fake titles).
    if (!file) throw new Error('File is required')

    // Convert file to base64 for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const base64Data = buffer.toString('base64')
    const fileUri = `data:${file.type};base64,${base64Data}`

    // Upload to Cloudinary
    const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
    const uploadResult = await cloudinary.uploader.upload(fileUri, {
      folder: uploadFolder,
    })

    const supabaseAdmin = await createAdminClient()

    // Insert image record
    const { data: image, error: imageError } = await supabaseAdmin
      .from('images')
      .insert({
        title: title.trim(),
        alt_text: altText.trim() || null,
        description: description.trim() || null,
        image_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        category_id: categoryId || null,
        model_id: modelId || null,
        celebrity_id: celebrityId || null,
        content_creator_id: creatorId || null,
        creator_id: adminUserId,
        is_published: isPublished,
      })
      .select()
      .single()

    if (imageError) {
      // Cleanup Cloudinary if DB insert fails
      await cloudinary.uploader.destroy(uploadResult.public_id)
      throw new Error(`Database error: ${imageError.message}`)
    }

    // Insert tags
    if (tags.length > 0) {
      const tagRecords = tags.map(tagId => ({
        image_id: image.id,
        tag_id: tagId,
      }))
      const { error: tagsError } = await supabaseAdmin.from('image_tags').insert(tagRecords)
      if (tagsError) {
        console.error('Failed to insert tags:', tagsError)
        // Cleanup on tag association failure to maintain consistency
        await supabaseAdmin.from('images').delete().eq('id', image.id)
        await cloudinary.uploader.destroy(uploadResult.public_id)
        throw new Error(`Failed to associate tags: ${tagsError.message}`)
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    // Revalidate model page if image was assigned to one
    if (modelId) {
      revalidatePath('/models')
      revalidatePath('/models/[slug]', 'page')
      revalidatePath('/pornstar')
    }
    // Revalidate celebrity page if image was assigned to one
    if (celebrityId) {
      revalidatePath('/celebrity')
      revalidatePath('/celebrity/[slug]', 'page')
    }
    // Revalidate creator page if image was assigned to one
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
      ]).catch((err) => console.error('[IndexNow] uploadImage auto-ping failed:', err))
    }

    return { success: true, image }
  } catch (error: any) {
    console.error('Upload error:', error)
    return { error: error.message }
  }
}

export interface UpdateImageMetadataInput {
  title?: string
  altText?: string | null
  description?: string
  categoryId?: string | null
  modelId?: string | null
  celebrityId?: string | null
  creatorId?: string | null
  tagIds?: string[]
}

/**
 * Update an image's editable metadata (title, description, category) and
 * atomically synchronize its tag relationships.
 *
 * - Only fields explicitly provided are changed.
 * - Title is optional: an empty string clears it (the schema requires a
 *   non-null title, so no fake "Untitled" values are ever written).
 * - Tag sync is diff-based: only the relationships that changed are
 *   inserted/deleted. Removing a tag from an image NEVER deletes the
 *   global tag — other images keep it.
 * - Guarded by the existing admin authorization (checkAdmin); all database
 *   access happens server-side via the service-role client, never exposed
 *   to the browser.
 */
export async function updateImageMetadata(imageId: string, data: UpdateImageMetadataInput) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    if (!imageId) throw new Error('Image ID is required')

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const oldCatSlug = Array.isArray(currentImage?.category)
      ? (currentImage?.category[0] as any)?.slug
      : (currentImage?.category as any)?.slug
    const oldModelSlug = Array.isArray(currentImage?.model)
      ? (currentImage?.model[0] as any)?.slug
      : (currentImage?.model as any)?.slug
    const oldCelebritySlug = Array.isArray(currentImage?.celebrity)
      ? (currentImage?.celebrity[0] as any)?.slug
      : (currentImage?.celebrity as any)?.slug
    const oldCreatorSlug = Array.isArray(currentImage?.creator)
      ? (currentImage?.creator[0] as any)?.slug
      : (currentImage?.creator as any)?.slug

    const updates: Record<string, unknown> = {}
    if (data.title !== undefined) updates.title = data.title.trim()
    if (data.altText !== undefined) updates.alt_text = data.altText?.trim() || null
    if (data.description !== undefined) updates.description = data.description.trim() || null
    if (data.categoryId !== undefined) updates.category_id = data.categoryId || null
    if (data.modelId !== undefined) updates.model_id = data.modelId || null
    if (data.celebrityId !== undefined) updates.celebrity_id = data.celebrityId || null
    if (data.creatorId !== undefined) updates.content_creator_id = data.creatorId || null

    if (Object.keys(updates).length > 0) {
      const { error } = await supabaseAdmin
        .from('images')
        .update(updates)
        .eq('id', imageId)
      if (error) throw new Error(error.message)
    }

    let tags: { id: string; name: string }[] | undefined
    if (data.tagIds !== undefined) {
      const uniqueTagIds = Array.from(new Set(data.tagIds.filter(Boolean)))

      const { data: existingRows, error: fetchError } = await supabaseAdmin
        .from('image_tags')
        .select('tag_id')
        .eq('image_id', imageId)
      if (fetchError) throw new Error(fetchError.message)
      const existingIds = new Set((existingRows || []).map(row => row.tag_id))

      const toAdd = uniqueTagIds.filter(id => !existingIds.has(id))
      const toRemove = Array.from(existingIds).filter(id => !uniqueTagIds.includes(id))

      if (toRemove.length > 0) {
        const { error } = await supabaseAdmin
          .from('image_tags')
          .delete()
          .eq('image_id', imageId)
          .in('tag_id', toRemove)
        if (error) throw new Error(`Failed to remove tags: ${error.message}`)
      }

      if (toAdd.length > 0) {
        const { error } = await supabaseAdmin
          .from('image_tags')
          .insert(toAdd.map(tag_id => ({ image_id: imageId, tag_id })))
        if (error) throw new Error(`Failed to add tags: ${error.message}`)
      }

      if (uniqueTagIds.length > 0) {
        const { data: tagRows, error: tagsError } = await supabaseAdmin
          .from('tags')
          .select('id, name')
          .in('id', uniqueTagIds)
        if (tagsError) throw new Error(tagsError.message)
        tags = tagRows || []
      } else {
        tags = []
      }
    }

    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/pornstar')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    // Invalidate Redis caches
    let newCatSlug = oldCatSlug
    if (data.categoryId !== undefined) {
      if (data.categoryId) {
        const { data: cat } = await supabaseAdmin.from('categories').select('slug').eq('id', data.categoryId).maybeSingle()
        newCatSlug = cat?.slug
      } else {
        newCatSlug = undefined
      }
    }
    let newModelSlug = oldModelSlug
    if (data.modelId !== undefined) {
      if (data.modelId) {
        const { data: mdl } = await supabaseAdmin.from('models').select('slug').eq('id', data.modelId).maybeSingle()
        newModelSlug = mdl?.slug
      } else {
        newModelSlug = undefined
      }
    }
    let newCelebritySlug = oldCelebritySlug
    if (data.celebrityId !== undefined) {
      if (data.celebrityId) {
        const { data: celeb } = await supabaseAdmin.from('celebrities').select('slug').eq('id', data.celebrityId).maybeSingle()
        newCelebritySlug = celeb?.slug
      } else {
        newCelebritySlug = undefined
      }
    }
    let newCreatorSlug = oldCreatorSlug
    if (data.creatorId !== undefined) {
      if (data.creatorId) {
        const { data: crt } = await supabaseAdmin.from('creators').select('slug').eq('id', data.creatorId).maybeSingle()
        newCreatorSlug = crt?.slug
      } else {
        newCreatorSlug = undefined
      }
    }
    const catChanged = oldCatSlug !== newCatSlug
    const modelChanged = oldModelSlug !== newModelSlug
    const celebChanged = oldCelebritySlug !== newCelebritySlug
    const creatorChanged = oldCreatorSlug !== newCreatorSlug
    const tagsChanged = data.tagIds !== undefined
    const textChanged = data.title !== undefined || data.description !== undefined

    await invalidateAfterImageChange({
      categorySlugs: [oldCatSlug, newCatSlug],
      modelSlugs: [oldModelSlug, newModelSlug],
      celebritySlugs: [oldCelebritySlug, newCelebritySlug],
      creatorSlugs: [oldCreatorSlug, newCreatorSlug],
      relatedChanged: catChanged || modelChanged || celebChanged || creatorChanged || tagsChanged,
      searchChanged: textChanged || tagsChanged,
    })

    return { success: true, tags }
  } catch (error: any) {
    console.error('Update image metadata error:', error)
    return { error: error.message }
  }
}

export async function deleteImage(imageId: string, cloudinaryPublicId: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const catSlug = Array.isArray(currentImage?.category)
      ? (currentImage?.category[0] as any)?.slug
      : (currentImage?.category as any)?.slug
    const modelSlug = Array.isArray(currentImage?.model)
      ? (currentImage?.model[0] as any)?.slug
      : (currentImage?.model as any)?.slug
    const celebSlug = Array.isArray(currentImage?.celebrity)
      ? (currentImage?.celebrity[0] as any)?.slug
      : (currentImage?.celebrity as any)?.slug
    const creatorSlug = Array.isArray(currentImage?.creator)
      ? (currentImage?.creator[0] as any)?.slug
      : (currentImage?.creator as any)?.slug

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(cloudinaryPublicId)

    // Delete from Supabase (cascade will handle related records)
    const { error } = await supabaseAdmin.from('images').delete().eq('id', imageId)
    if (error) throw new Error(error.message)

    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    await invalidateAfterImageChange({
      categorySlugs: [catSlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebSlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: true,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function togglePublishImage(imageId: string, currentStatus: boolean) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const { data: currentImage } = await supabaseAdmin
      .from('images')
      .select('category:categories(slug), model:models(slug), celebrity:celebrities(slug), creator:creators(slug)')
      .eq('id', imageId)
      .maybeSingle()
    const catSlug = Array.isArray(currentImage?.category)
      ? (currentImage?.category[0] as any)?.slug
      : (currentImage?.category as any)?.slug
    const modelSlug = Array.isArray(currentImage?.model)
      ? (currentImage?.model[0] as any)?.slug
      : (currentImage?.model as any)?.slug
    const celebSlug = Array.isArray(currentImage?.celebrity)
      ? (currentImage?.celebrity[0] as any)?.slug
      : (currentImage?.celebrity as any)?.slug
    const creatorSlug = Array.isArray(currentImage?.creator)
      ? (currentImage?.creator[0] as any)?.slug
      : (currentImage?.creator as any)?.slug
    
    const { error } = await supabaseAdmin
      .from('images')
      .update({ is_published: !currentStatus })
      .eq('id', imageId)
      
    if (error) throw new Error(error.message)
    
    revalidatePath('/')
    revalidatePath('/admin/images')
    revalidatePath('/models')
    revalidatePath('/models/[slug]', 'page')
    revalidatePath('/celebrity')
    revalidatePath('/celebrity/[slug]', 'page')
    revalidatePath('/creator')
    revalidatePath('/creator/[slug]', 'page')
    revalidatePath('/creators')

    await invalidateAfterImageChange({
      categorySlugs: [catSlug],
      modelSlugs: [modelSlug],
      celebritySlugs: [celebSlug],
      creatorSlugs: [creatorSlug],
      relatedChanged: false,
      searchChanged: true,
    })

    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function toggleFavorite(imageId: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      return { error: 'Must be logged in to favorite images' }
    }

    // Using the toggle_favorite RPC from schema
    const { data, error } = await supabase.rpc('toggle_favorite', {
      p_user_id: user.id,
      p_image_id: imageId,
    })

    if (error) {
      throw new Error(error.message)
    }

    // The RPC returns a boolean (true = favorited). Support the composite
    // shape too in case the RPC is later widened to return the count.
    const isFavorited =
      typeof data === 'boolean' ? data : !!data?.is_favorited

    // Read the authoritative favorite counter for this image. The count is
    // maintained by the favorites_count_sync trigger (see
    // favorites-counter-migration.sql) and is publicly readable on published
    // images, so this works for every logged-in user.
    const { data: image } = await supabase
      .from('images')
      .select('favorites_count')
      .eq('id', imageId)
      .maybeSingle()

    revalidatePath('/')
    return {
      success: true,
      isFavorited,
      favoritesCount: image?.favorites_count ?? null,
    }
  } catch (error: any) {
    return { error: error.message }
  }
}


// ===========================================================================
// Recommendation event actions (spec §1, §9, §10)
// The user_id is always derived server-side from the auth session —
// client-supplied user ids are never trusted.
// ===========================================================================

/**
 * Record a dwell event directly from the server (spec §10).
 *
 * The client normally reports dwell time in batches via /api/events
 * (see lib/hooks/use-dwell-tracker.ts + lib/event-buffer.ts); this action
 * is the direct server-side path for callers that already have a server
 * round-trip in flight.
 */
export async function reportDwell(imageId: string, dwellMs: number) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }
    if (!imageId || typeof dwellMs !== 'number' || Number.isNaN(dwellMs)) {
      return { error: 'Invalid dwell payload' }
    }

    // Mirrors the spec's dwell lifecycle: minimum 2s to be meaningful,
    // capped at 30s so idling provides no extra signal
    const MIN_DWELL_MS = 2_000
    const MAX_DWELL_MS = 30_000
    const capped = Math.min(Math.max(0, Math.round(dwellMs)), MAX_DWELL_MS)
    if (capped < MIN_DWELL_MS) {
      return { success: true, skipped: true }
    }

    const adminClient = await createAdminClient()
    const { error } = await adminClient.from('user_events').insert({
      event_key: randomUUID(),
      user_id: user.id,
      image_id: imageId,
      event_type: 'dwell',
      payload: { dwell_ms: capped },
    })

    if (error) throw new Error(error.message)
    await adminClient
      .from('profiles')
      .update({ profile_updated_at: null })
      .eq('id', user.id)
    await invalidateTags([CACHE_TAG.personalizedFeed(user.id)])
    return { success: true }
  } catch (error: any) {
    console.error('Failed to record dwell:', error)
    return { error: error.message }
  }
}

export async function incrementViewCount(imageId: string) {
  try {
    const supabaseAdmin = await createAdminClient()

    // Atomic increment to avoid losing views under concurrency
    const { data, error } = await supabaseAdmin
      .rpc('increment_image_views', { p_image_id: imageId })

    if (error) {
      // Fallback: read-then-write if the RPC is not present in the database.
      // Postgres reports missing functions with code 42883 ("... does not exist").
      const rpcMissing = error.code === '42883' || /does not exist|not found/i.test(error.message || '')
      if (rpcMissing) {
        const { data: image, error: fetchError } = await supabaseAdmin
          .from('images')
          .select('views')
          .eq('id', imageId)
          .single()
        if (fetchError) throw new Error(fetchError.message)

        const newViews = (image.views || 0) + 1
        const { error: updateError } = await supabaseAdmin
          .from('images')
          .update({ views: newViews })
          .eq('id', imageId)
        if (updateError) throw new Error(updateError.message)
        return { success: true, views: newViews }
      }
      throw new Error(error.message)
    }

    return { success: true, views: data }
  } catch (error: any) {
    console.error('Failed to increment view count:', error)
    return { error: error.message }
  }
}

/**
 * Record a search → click pair (spec §1b, §10).
 *
 * Writes both the structured search event (short-term intent, 7-day window,
 * read by rebuild_user_profile) and the corresponding search_click
 * engagement event used by the long-term profile builder.
 */
export async function recordSearchClick(imageId: string, query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const trimmed = (query ?? '').trim().slice(0, 200)
    if (!trimmed || !imageId) {
      return { error: 'Missing query or image' }
    }

    const adminClient = await createAdminClient()

    // Short-term intent (7-day sliding window)
    const { error: searchError } = await adminClient
      .from('search_events')
      .insert({
        user_id: user.id,
        query: trimmed,
        image_id: imageId,
        clicked: true,
      })
    if (searchError) throw new Error(searchError.message)

    // Search intent is a repeatable signal; only network retries share a key.
    const { error: eventError } = await adminClient.from('user_events').insert({
      event_key: randomUUID(),
      user_id: user.id,
      image_id: imageId,
      event_type: 'search_click',
      payload: { query: trimmed },
    })
    if (eventError) throw new Error(eventError.message)

    await adminClient
      .from('profiles')
      .update({ profile_updated_at: null })
      .eq('id', user.id)
    await invalidateTags([CACHE_TAG.personalizedFeed(user.id)])

    return { success: true }
  } catch (error: any) {
    console.error('Failed to record search click:', error)
    return { error: error.message }
  }
}

/**
 * Privacy control (spec §9): "Reset my recommendations".
 *
 * Deletes all recommendation signals for the current user and clears the
 * cached preference profile. Explicit user data (favorites) is NOT touched.
 */
export async function resetRecommendations() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const adminClient = await createAdminClient()

    // Raw engagement events + short-term intent + quality metrics
    const { error: eventsError } = await adminClient
      .from('user_events')
      .delete()
      .eq('user_id', user.id)
    if (eventsError) throw new Error(eventsError.message)

    const { error: searchError } = await adminClient
      .from('search_events')
      .delete()
      .eq('user_id', user.id)
    if (searchError) throw new Error(searchError.message)

    // Impressions are best-effort; failure is non-fatal
    await adminClient
      .from('recommendation_impressions')
      .delete()
      .eq('user_id', user.id)

    // Clear the cached profile so the next request rebuilds from scratch
    const { error: profileError } = await adminClient
      .from('profiles')
      .update({ recommendation_profile: {}, profile_updated_at: null })
      .eq('id', user.id)
    if (profileError) throw new Error(profileError.message)

    await invalidateTags([CACHE_TAG.personalizedFeed(user.id)])

    return { success: true }
  } catch (error: any) {
    console.error('Failed to reset recommendations:', error)
    return { error: error.message }
  }
}

/**
 * Record a committed search query (powers the search-history dropdown).
 *
 * Stores the query with clicked = false. Unlike recordSearchClick this row
 * carries no image_id, so it never feeds the short-term-intent tag
 * aggregation in the profile builder — it exists purely so the search box
 * can offer the user's previous queries.
 */
export async function recordSearchQuery(query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const trimmed = (query ?? '').trim().slice(0, 200)
    if (!trimmed) {
      return { error: 'Missing query' }
    }

    const adminClient = await createAdminClient()
    const { error } = await adminClient.from('search_events').insert({
      user_id: user.id,
      query: trimmed,
      clicked: false,
    })
    if (error) throw new Error(error.message)

    return { success: true }
  } catch (error: any) {
    console.error('Failed to record search query:', error)
    return { error: error.message }
  }
}

/**
 * Return the user's previous searches (most recent first, deduplicated
 * case-insensitively, capped at `limit` — the dropdown shows 8).
 */
export async function getSearchHistory(limit = 8) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const adminClient = await createAdminClient()
    const { data, error } = await adminClient
      .from('search_events')
      .select('query')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(60)
    if (error) throw new Error(error.message)

    const seen = new Set<string>()
    const queries: string[] = []
    for (const row of data ?? []) {
      const q = (row.query ?? '').trim()
      const key = q.toLowerCase()
      if (!q || seen.has(key)) continue
      seen.add(key)
      queries.push(q)
      if (queries.length >= limit) break
    }

    return { queries }
  } catch (error: any) {
    console.error('Failed to load search history:', error)
    return { error: error.message }
  }
}

/**
 * Remove one query from the user's search history (the ✕ in the dropdown).
 * Deletes every stored occurrence of the exact query string.
 */
export async function deleteSearchHistoryItem(query: string) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return { error: 'Must be logged in' }
    }

    const trimmed = (query ?? '').trim()
    if (!trimmed) {
      return { error: 'Missing query' }
    }

    const adminClient = await createAdminClient()
    const { error } = await adminClient
      .from('search_events')
      .delete()
      .eq('user_id', user.id)
      .eq('query', trimmed)
    if (error) throw new Error(error.message)

    return { success: true }
  } catch (error: any) {
    console.error('Failed to delete search history item:', error)
    return { error: error.message }
  }
}
