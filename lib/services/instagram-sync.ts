import 'server-only'

import { revalidatePath } from 'next/cache'
import { cloudinary } from '@/lib/cloudinary'
import { createAdminClient } from '@/lib/supabase/server'
import {
  invalidateAfterCategoryChange,
  invalidateAfterCelebrityChange,
  invalidateAfterCreatorChange,
  invalidateAfterImageChange,
  invalidateAfterModelChange,
  invalidateAfterTagChange,
} from '@/lib/cache/invalidate'
import { submitUrlsToIndexNow } from '@/lib/seo/indexnow'
import {
  buildCloudinaryInstagramFolder,
  buildInstagramEntityDescription,
  extractIgKeyFromPublicId,
  generateEntitySlug,
  generateTagSlug,
  normalizeCategorySlug,
  normalizeInstagramHandle,
  normalizeTagName,
  resolveAllowedImageMime,
  sanitizeIgKey,
  smartMatchEntity,
  type SyncEntitySummary,
  type SyncEntityType,
} from './instagram-sync-utils'

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024

interface EntityConfig {
  table: 'models' | 'celebrities' | 'creators'
  cloudinaryFolder: string
  transformation: Array<Record<string, unknown>>
  listPaths: string[]
  adminPath: string
  detailPrefix: string
}

function getEntityConfig(entityType: SyncEntityType): EntityConfig {
  switch (entityType) {
    case 'model':
      return {
        table: 'models',
        cloudinaryFolder: process.env.CLOUDINARY_MODELS_FOLDER || 'Models/Thumbnails',
        transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }],
        listPaths: ['/models', '/pornstar'],
        adminPath: '/admin/models',
        detailPrefix: '/models',
      }
    case 'celebrity':
      return {
        table: 'celebrities',
        cloudinaryFolder: process.env.CLOUDINARY_CELEBRITIES_FOLDER || 'Celebrities/Thumbnails',
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
        listPaths: ['/celebrity'],
        adminPath: '/admin/celebrities',
        detailPrefix: '/celebrity',
      }
    case 'creator':
      return {
        table: 'creators',
        cloudinaryFolder: process.env.CLOUDINARY_CREATORS_FOLDER || 'Creators/Thumbnails',
        transformation: [{ width: 468, height: 468, crop: 'fill', gravity: 'auto' }],
        listPaths: ['/creator', '/creators'],
        adminPath: '/admin/creators',
        detailPrefix: '/creator',
      }
  }
}

async function invalidateAndRevalidateEntity(
  entityType: SyncEntityType,
  slugs: Array<string | null | undefined>,
  options: { searchChanged?: boolean; submitIndexNow?: boolean } = {}
): Promise<void> {
  const cfg = getEntityConfig(entityType)
  for (const listPath of cfg.listPaths) {
    revalidatePath(listPath)
  }
  revalidatePath(cfg.adminPath)
  if (entityType === 'model') {
    revalidatePath('/admin/pornstars')
  }

  const cleanSlugs = Array.from(new Set(slugs.filter((s): s is string => Boolean(s))))
  for (const slug of cleanSlugs) {
    revalidatePath(`${cfg.detailPrefix}/${slug}`)
  }

  if (entityType === 'model') {
    await invalidateAfterModelChange(cleanSlugs, { searchChanged: options.searchChanged === true })
  } else if (entityType === 'celebrity') {
    await invalidateAfterCelebrityChange(cleanSlugs, { searchChanged: options.searchChanged === true })
  } else {
    await invalidateAfterCreatorChange(cleanSlugs, { searchChanged: options.searchChanged === true })
  }

  if (options.submitIndexNow && cleanSlugs.length > 0) {
    const urls = [...cfg.listPaths, ...cleanSlugs.map((slug) => `${cfg.detailPrefix}/${slug}`)]
    submitUrlsToIndexNow(urls).catch((err) => {
      console.error(`[InstagramSync] IndexNow ${entityType} ping failed:`, err)
    })
  }
}

export interface InstagramBootstrapPayload {
  ok: true
  admin: {
    id: string
    email: string | null
  }
  cloudinaryConfigured: boolean
  models: SyncEntitySummary[]
  celebrities: SyncEntitySummary[]
  creators: SyncEntitySummary[]
  categories: Array<{
    id: string
    name: string
    slug: string
    is_top_category?: boolean | null
  }>
  tags: Array<{
    id: string
    name: string
    slug: string
  }>
  importedKeys: string[]
  recentImports: Array<{
    id: string
    title: string
    image_url: string
    cloudinary_public_id: string | null
    igKey: string
    model_id: string | null
    celebrity_id: string | null
    content_creator_id: string | null
    created_at: string
  }>
}

/**
 * Fetches entities, taxonomy, and already-imported Instagram keys for the
 * Chrome extension side panel and `/admin/instagram` studio page.
 */
export async function getInstagramBootstrapData(adminUser: {
  id: string
  email?: string | null
}): Promise<InstagramBootstrapPayload> {
  const supabase = await createAdminClient()

  const [modelsRes, celebsRes, creatorsRes, categoriesRes, tagsRes, importedRes] = await Promise.all([
    supabase
      .from('models')
      .select('id, name, slug, description, thumbnail_url, seo_title, seo_description')
      .order('name')
      .limit(2000),
    supabase
      .from('celebrities')
      .select('id, name, slug, description, thumbnail_url, seo_title, seo_description')
      .order('name')
      .limit(1000),
    supabase
      .from('creators')
      .select('id, name, slug, description, thumbnail_url, seo_title, seo_description')
      .order('name')
      .limit(1000),
    supabase
      .from('categories')
      .select('id, name, slug, is_top_category')
      .order('name')
      .limit(500),
    supabase
      .from('tags')
      .select('id, name, slug')
      .order('name')
      .limit(2500),
    supabase
      .from('images')
      .select('id, title, image_url, cloudinary_public_id, model_id, celebrity_id, content_creator_id, created_at')
      .ilike('cloudinary_public_id', '%ig_%')
      .order('created_at', { ascending: false })
      .limit(3000),
  ])

  const importedKeysSet = new Set<string>()
  const recentImports: InstagramBootstrapPayload['recentImports'] = []

  for (const row of importedRes.data || []) {
    const key = extractIgKeyFromPublicId(row.cloudinary_public_id)
    if (!key) continue
    importedKeysSet.add(key)
    if (recentImports.length < 24) {
      recentImports.push({
        id: row.id,
        title: row.title || '',
        image_url: row.image_url,
        cloudinary_public_id: row.cloudinary_public_id,
        igKey: key,
        model_id: row.model_id ?? null,
        celebrity_id: row.celebrity_id ?? null,
        content_creator_id: row.content_creator_id ?? null,
        created_at: row.created_at,
      })
    }
  }

  return {
    ok: true,
    admin: {
      id: adminUser.id,
      email: adminUser.email ?? null,
    },
    cloudinaryConfigured: Boolean(
      process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY &&
        process.env.CLOUDINARY_API_SECRET
    ),
    models: (modelsRes.data || []) as SyncEntitySummary[],
    celebrities: (celebsRes.data || []) as SyncEntitySummary[],
    creators: (creatorsRes.data || []) as SyncEntitySummary[],
    categories: categoriesRes.data || [],
    tags: tagsRes.data || [],
    importedKeys: Array.from(importedKeysSet),
    recentImports,
  }
}

export interface SyncEntityInput {
  entityType: SyncEntityType
  entityId?: string | null
  name?: string | null
  slug?: string | null
  username?: string | null
  bio?: string | null
  matchExisting?: boolean
  updateName?: boolean
  overwriteBio?: boolean
  overwriteAvatar?: boolean
  avatarFile?: File | null
}

export interface SyncEntityOutput {
  action: 'created' | 'matched' | 'updated'
  entityType: SyncEntityType
  entity: SyncEntitySummary
  avatarUpdated: boolean
  bioUpdated: boolean
}

/**
 * Matches, updates, or creates a Model / Celebrity / Creator synced from an
 * Instagram profile (name, slug, IG bio + Social link, and Cloudinary avatar).
 */
export async function syncInstagramEntity(input: SyncEntityInput): Promise<SyncEntityOutput> {
  const cfg = getEntityConfig(input.entityType)
  const supabase = await createAdminClient()

  const handle = normalizeInstagramHandle(input.username)
  const cleanName = (input.name || '').trim() || (handle ? `@${handle}` : '')
  const matchExisting = input.matchExisting !== false

  // Helper to upload an avatar File to the entity's Cloudinary folder
  const uploadAvatarFile = async (
    file: File
  ): Promise<{ secure_url: string; public_id: string }> => {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new Error('Cloudinary environment variables are missing on localhost')
    }
    if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error(`Avatar image must be between 1 byte and ${MAX_FILE_SIZE_MB} MB`)
    }
    const bytes = new Uint8Array(await file.arrayBuffer())
    const mime = resolveAllowedImageMime(bytes, file.type)
    if (!mime) {
      throw new Error(`Unsupported avatar image type: ${file.type || 'unknown'}`)
    }
    const fileUri = `data:${mime};base64,${Buffer.from(bytes).toString('base64')}`
    const uploaded = await cloudinary.uploader.upload(fileUri, {
      folder: cfg.cloudinaryFolder,
      transformation: cfg.transformation,
    })
    return { secure_url: uploaded.secure_url, public_id: uploaded.public_id }
  }

  // Resolve target existing record (either explicit ID or smart match)
  let existingRow: (SyncEntitySummary & { thumbnail_public_id?: string | null }) | null = null

  if (input.entityId) {
    const { data, error } = await supabase
      .from(cfg.table)
      .select('id, name, slug, description, thumbnail_url, thumbnail_public_id, seo_title, seo_description')
      .eq('id', input.entityId)
      .maybeSingle()
    if (error) throw new Error(error.message)
    if (!data) throw new Error(`${input.entityType} not found`)
    existingRow = data
  } else if (matchExisting) {
    const { data: candidates, error } = await supabase
      .from(cfg.table)
      .select('id, name, slug, description, thumbnail_url, thumbnail_public_id, seo_title, seo_description')
      .limit(2000)
    if (error) throw new Error(error.message)

    // First honor requested slug if present
    const requestedSlug = input.slug ? generateEntitySlug(input.slug) : ''
    if (requestedSlug) {
      existingRow =
        (candidates || []).find((row) => row.slug.toLowerCase() === requestedSlug) || null
    }
    if (!existingRow) {
      const matched = smartMatchEntity({
        entities: (candidates || []) as Array<SyncEntitySummary & { thumbnail_public_id?: string | null }>,
        username: handle,
        fullName: cleanName,
      })
      existingRow = matched?.entity ?? null
    }
  }

  // Case 1: Existing record found -> enrich missing/requested avatar, bio, or name
  if (existingRow) {
    const updates: Record<string, unknown> = {}
    let newAvatarPublicId: string | null = null
    let avatarUpdated = false
    let bioUpdated = false

    if (input.updateName && cleanName && cleanName !== existingRow.name) {
      updates.name = cleanName
    }

    const nextDescription = buildInstagramEntityDescription({
      bio: input.bio,
      username: handle,
      fullName: cleanName || existingRow.name,
      existingDescription: existingRow.description,
      overwriteBio: Boolean(input.overwriteBio),
    })

    if (nextDescription !== null && nextDescription !== (existingRow.description || null)) {
      updates.description = nextDescription
      bioUpdated = true
    }

    const shouldUploadAvatar =
      Boolean(input.avatarFile && input.avatarFile.size > 0) &&
      (Boolean(input.overwriteAvatar) || !existingRow.thumbnail_url)

    if (shouldUploadAvatar && input.avatarFile) {
      const uploaded = await uploadAvatarFile(input.avatarFile)
      updates.thumbnail_url = uploaded.secure_url
      updates.thumbnail_public_id = uploaded.public_id
      newAvatarPublicId = uploaded.public_id
      avatarUpdated = true
    }

    if (Object.keys(updates).length === 0) {
      return {
        action: 'matched',
        entityType: input.entityType,
        entity: existingRow,
        avatarUpdated: false,
        bioUpdated: false,
      }
    }

    const { data: updated, error: updateError } = await supabase
      .from(cfg.table)
      .update(updates)
      .eq('id', existingRow.id)
      .select('id, name, slug, description, thumbnail_url, seo_title, seo_description')
      .single()

    if (updateError) {
      if (newAvatarPublicId) {
        await cloudinary.uploader.destroy(newAvatarPublicId).catch(() => {})
      }
      throw new Error(updateError.message)
    }

    if (
      newAvatarPublicId &&
      existingRow.thumbnail_public_id &&
      existingRow.thumbnail_public_id !== newAvatarPublicId
    ) {
      await cloudinary.uploader.destroy(existingRow.thumbnail_public_id).catch(() => {})
    }

    await invalidateAndRevalidateEntity(input.entityType, [existingRow.slug, updated.slug], {
      searchChanged: Boolean(updates.name),
    })

    return {
      action: 'updated',
      entityType: input.entityType,
      entity: updated as SyncEntitySummary,
      avatarUpdated,
      bioUpdated,
    }
  }

  // Case 2: Create new entity
  if (!cleanName) {
    throw new Error('Name or Instagram username is required to create a profile')
  }

  let baseSlug =
    generateEntitySlug(input.slug || cleanName) ||
    generateEntitySlug(handle) ||
    'profile'

  // Check if explicit non-matching slug collided
  const { data: slugTaken } = await supabase
    .from(cfg.table)
    .select('id')
    .eq('slug', baseSlug)
    .maybeSingle()

  if (slugTaken) {
    if (!matchExisting) {
      throw new Error(`Slug "${baseSlug}" already exists`)
    }
    const handleSuffix = handle ? generateEntitySlug(handle) : ''
    let candidate = handleSuffix && handleSuffix !== baseSlug ? `${baseSlug}-${handleSuffix}` : `${baseSlug}-ig`
    const { data: candidateTaken } = await supabase
      .from(cfg.table)
      .select('id')
      .eq('slug', candidate)
      .maybeSingle()
    if (candidateTaken) {
      candidate = `${baseSlug}-${Date.now().toString(36)}`
    }
    baseSlug = candidate
  }

  let thumbnailUrl: string | null = null
  let thumbnailPublicId: string | null = null
  let avatarUpdated = false

  if (input.avatarFile && input.avatarFile.size > 0) {
    const uploaded = await uploadAvatarFile(input.avatarFile)
    thumbnailUrl = uploaded.secure_url
    thumbnailPublicId = uploaded.public_id
    avatarUpdated = true
  }

  const description = buildInstagramEntityDescription({
    bio: input.bio,
    username: handle,
    fullName: cleanName,
    overwriteBio: true,
  })

  const entityLabel =
    input.entityType === 'model'
      ? 'Model'
      : input.entityType === 'celebrity'
        ? 'Celebrity'
        : 'Creator'

  const { data: created, error: createError } = await supabase
    .from(cfg.table)
    .insert({
      name: cleanName,
      slug: baseSlug,
      description,
      seo_title: `${cleanName}${handle ? ` (@${handle})` : ''} Photos & Gallery`,
      seo_description: `Browse curated high-resolution ${entityLabel.toLowerCase()} photos and gallery sets for ${cleanName}.`,
      thumbnail_url: thumbnailUrl,
      thumbnail_public_id: thumbnailPublicId,
    })
    .select('id, name, slug, description, thumbnail_url, seo_title, seo_description')
    .single()

  if (createError) {
    if (thumbnailPublicId) {
      await cloudinary.uploader.destroy(thumbnailPublicId).catch(() => {})
    }
    throw new Error(createError.message)
  }

  await invalidateAndRevalidateEntity(input.entityType, [created.slug], {
    searchChanged: true,
    submitIndexNow: true,
  })

  return {
    action: 'created',
    entityType: input.entityType,
    entity: created as SyncEntitySummary,
    avatarUpdated,
    bioUpdated: Boolean(description),
  }
}

/**
 * Finds or creates a category from the extension quick-create form.
 */
export async function ensureInstagramCategory(input: {
  name: string
  isTopCategory?: boolean
}): Promise<{
  category: { id: string; name: string; slug: string; is_top_category?: boolean | null }
  created: boolean
}> {
  const trimmedName = input.name.trim()
  if (!trimmedName) {
    throw new Error('Category name is required')
  }
  const slug = normalizeCategorySlug(trimmedName)
  if (!slug) {
    throw new Error('Category name must include letters or numbers')
  }

  const supabase = await createAdminClient()

  const { data: existing, error: fetchError } = await supabase
    .from('categories')
    .select('id, name, slug, is_top_category')
    .eq('slug', slug)
    .maybeSingle()

  if (fetchError) throw new Error(fetchError.message)
  if (existing) {
    return { category: existing, created: false }
  }

  const { data: created, error: insertError } = await supabase
    .from('categories')
    .insert({
      name: trimmedName,
      slug,
      is_top_category: Boolean(input.isTopCategory),
    })
    .select('id, name, slug, is_top_category')
    .single()

  if (insertError) throw new Error(insertError.message)

  revalidatePath('/admin/categories')
  revalidatePath('/admin/tags')
  revalidatePath('/categories')
  revalidatePath('/')
  await invalidateAfterCategoryChange([slug], { searchChanged: true })
  submitUrlsToIndexNow([`/categories/${slug}`, '/categories', '/']).catch((err) => {
    console.error('[InstagramSync] IndexNow category ping failed:', err)
  })

  return { category: created, created: true }
}

export interface ImportInstagramPhotoInput {
  userId: string
  file: File
  igKey?: string | null
  title?: string | null
  altText?: string | null
  description?: string | null
  categoryId?: string | null
  modelId?: string | null
  celebrityId?: string | null
  creatorId?: string | null
  tagIds?: string[]
  tagNames?: string[]
  isPublished?: boolean
  skipDuplicates?: boolean
}

export interface ImportInstagramPhotoResult {
  success: true
  duplicate: boolean
  igKey: string | null
  image: {
    id: string
    title: string
    image_url: string
    cloudinary_public_id: string | null
    width: number | null
    height: number | null
    model_id: string | null
    celebrity_id: string | null
    content_creator_id: string | null
    category_id: string | null
    is_published: boolean
  }
  tagsAttached: number
}

/**
 * Validates, deduplicates, uploads to Cloudinary, inserts into `images` +
 * `image_tags`, invalidates caches, and pings IndexNow for a single IG photo.
 */
export async function importInstagramPhoto(
  input: ImportInstagramPhotoInput
): Promise<ImportInstagramPhotoResult> {
  const { file, userId } = input
  if (!file || typeof file === 'string' || file.size <= 0) {
    throw new Error('Image file is required')
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(`Image exceeds maximum ${MAX_FILE_SIZE_MB} MB limit`)
  }

  const bytes = new Uint8Array(await file.arrayBuffer())
  const resolvedMime = resolveAllowedImageMime(bytes, file.type)
  if (!resolvedMime) {
    throw new Error(`Unsupported file type: ${file.type || 'unknown'}`)
  }

  const cleanIgKey = sanitizeIgKey(input.igKey)
  const skipDuplicates = input.skipDuplicates !== false
  const isPublished = input.isPublished !== false
  const categoryId = input.categoryId?.trim() || null
  const modelId = input.modelId?.trim() || null
  const celebrityId = input.celebrityId?.trim() || null
  const creatorId = input.creatorId?.trim() || null

  const supabase = await createAdminClient()

  // 1. Check duplicate BEFORE touching Cloudinary
  if (cleanIgKey && skipDuplicates) {
    const { data: candidates } = await supabase
      .from('images')
      .select('id, title, image_url, cloudinary_public_id, width, height, model_id, celebrity_id, content_creator_id, category_id, is_published')
      .ilike('cloudinary_public_id', `%${cleanIgKey}%`)
      .limit(20)

    const exactDuplicate = (candidates || []).find(
      (row) => extractIgKeyFromPublicId(row.cloudinary_public_id) === cleanIgKey
    )

    if (exactDuplicate) {
      return {
        success: true,
        duplicate: true,
        igKey: cleanIgKey,
        image: exactDuplicate,
        tagsAttached: 0,
      }
    }
  }

  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error('Cloudinary environment variables are missing on localhost')
  }

  // 2. Look up linked entity/category slugs in parallel for Cloudinary folder & cache invalidation
  const [categoryRow, modelRow, celebrityRow, creatorRow] = await Promise.all([
    categoryId
      ? supabase.from('categories').select('id, slug').eq('id', categoryId).maybeSingle()
      : Promise.resolve({ data: null }),
    modelId
      ? supabase.from('models').select('id, slug, name').eq('id', modelId).maybeSingle()
      : Promise.resolve({ data: null }),
    celebrityId
      ? supabase.from('celebrities').select('id, slug, name').eq('id', celebrityId).maybeSingle()
      : Promise.resolve({ data: null }),
    creatorId
      ? supabase.from('creators').select('id, slug, name').eq('id', creatorId).maybeSingle()
      : Promise.resolve({ data: null }),
  ])

  if (categoryId && !categoryRow.data) throw new Error('Selected category no longer exists')
  if (modelId && !modelRow.data) throw new Error('Selected model no longer exists')
  if (celebrityId && !celebrityRow.data) throw new Error('Selected celebrity no longer exists')
  if (creatorId && !creatorRow.data) throw new Error('Selected creator no longer exists')

  const categorySlug = categoryRow.data?.slug
  const modelSlug = modelRow.data?.slug
  const celebritySlug = celebrityRow.data?.slug
  const creatorSlug = creatorRow.data?.slug
  const primaryEntitySlug = modelSlug || celebritySlug || creatorSlug || null
  const primaryEntityName =
    modelRow.data?.name || celebrityRow.data?.name || creatorRow.data?.name || ''

  // 3. Resolve existing tagIds + normalize/create tagNames
  const resolvedTagIds = new Set<string>(
    (input.tagIds || []).map((id) => id.trim()).filter(Boolean)
  )
  let createdNewTags = false

  const uniqueTagNames = Array.from(
    new Set(
      (input.tagNames || [])
        .map((t) => normalizeTagName(t))
        .filter((t) => Boolean(t && generateTagSlug(t)))
    )
  )

  for (const tagName of uniqueTagNames) {
    const slug = generateTagSlug(tagName)
    if (!slug) continue

    const { data: existingTag } = await supabase
      .from('tags')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()

    if (existingTag?.id) {
      resolvedTagIds.add(existingTag.id)
      continue
    }

    const { data: insertedTag, error: tagInsertErr } = await supabase
      .from('tags')
      .insert({ name: tagName, slug })
      .select('id')
      .maybeSingle()

    if (insertedTag?.id) {
      resolvedTagIds.add(insertedTag.id)
      createdNewTags = true
    } else if (tagInsertErr) {
      // Handle concurrent request race: re-select by slug
      const { data: raceTag } = await supabase
        .from('tags')
        .select('id')
        .eq('slug', slug)
        .maybeSingle()
      if (raceTag?.id) {
        resolvedTagIds.add(raceTag.id)
      }
    }
  }

  // 4. Upload binary directly to Cloudinary
  const baseFolder = process.env.CLOUDINARY_UPLOAD_FOLDER || 'Home/Girls'
  const uploadFolder = buildCloudinaryInstagramFolder(baseFolder, primaryEntitySlug)
  const fileUri = `data:${resolvedMime};base64,${Buffer.from(bytes).toString('base64')}`

  const publicIdForUpload = cleanIgKey
    ? skipDuplicates
      ? cleanIgKey
      : `${cleanIgKey}__re_${Date.now()}`
    : undefined

  let uploadResult
  try {
    uploadResult = await cloudinary.uploader.upload(fileUri, {
      folder: uploadFolder,
      resource_type: 'image',
      ...(publicIdForUpload
        ? {
            public_id: publicIdForUpload,
            unique_filename: false,
            overwrite: true,
          }
        : {}),
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'failed to upload photo to Cloudinary'
    throw new Error(`Storage error: ${message}`)
  }

  const finalTitle = (input.title || '').trim()
  const fallbackAlt = [finalTitle, primaryEntityName].filter(Boolean).join(' - ')
  const finalAlt = (input.altText || '').trim() || fallbackAlt || null
  const finalDescription = (input.description || '').trim() || null

  // 5. Insert DB row with compensating Cloudinary cleanup on failure
  const { data: insertedImage, error: insertError } = await supabase
    .from('images')
    .insert({
      title: finalTitle,
      alt_text: finalAlt,
      description: finalDescription,
      image_url: uploadResult.secure_url,
      cloudinary_public_id: uploadResult.public_id,
      width: uploadResult.width,
      height: uploadResult.height,
      category_id: categoryRow.data?.id ?? null,
      model_id: modelRow.data?.id ?? null,
      celebrity_id: celebrityRow.data?.id ?? null,
      content_creator_id: creatorRow.data?.id ?? null,
      creator_id: userId,
      is_published: isPublished,
    })
    .select(
      'id, title, image_url, cloudinary_public_id, width, height, model_id, celebrity_id, content_creator_id, category_id, is_published'
    )
    .single()

  if (insertError || !insertedImage) {
    await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {})
    throw new Error(`Database error: ${insertError?.message || 'Failed to save image record'}`)
  }

  // 6. Link `image_tags` with full compensating rollback on failure
  const finalTagIds = Array.from(resolvedTagIds)
  if (finalTagIds.length > 0) {
    const { error: tagLinkError } = await supabase.from('image_tags').upsert(
      finalTagIds.map((tag_id) => ({ image_id: insertedImage.id, tag_id })),
      {
        onConflict: 'image_id,tag_id',
        ignoreDuplicates: true,
      }
    )

    if (tagLinkError) {
      await supabase.from('images').delete().eq('id', insertedImage.id)
      await cloudinary.uploader.destroy(uploadResult.public_id).catch(() => {})
      throw new Error(`Failed to associate tags: ${tagLinkError.message}`)
    }
  }

  // 7. Revalidate paths + invalidate caches + IndexNow
  revalidatePath('/')
  revalidatePath('/admin/images')
  if (createdNewTags) {
    revalidatePath('/admin/tags')
  }
  if (modelSlug) {
    revalidatePath('/models')
    revalidatePath(`/models/${modelSlug}`)
    revalidatePath('/pornstar')
  }
  if (celebritySlug) {
    revalidatePath('/celebrity')
    revalidatePath(`/celebrity/${celebritySlug}`)
  }
  if (creatorSlug) {
    revalidatePath('/creator')
    revalidatePath('/creators')
    revalidatePath(`/creator/${creatorSlug}`)
  }
  if (categorySlug) {
    revalidatePath('/categories')
    revalidatePath(`/categories/${categorySlug}`)
  }

  await invalidateAfterImageChange({
    categorySlugs: [categorySlug],
    modelSlugs: [modelSlug],
    celebritySlugs: [celebritySlug],
    creatorSlugs: [creatorSlug],
    relatedChanged: false,
    searchChanged: true,
  })

  if (createdNewTags) {
    await invalidateAfterTagChange()
  }

  if (isPublished) {
    submitUrlsToIndexNow([
      `/photo/${insertedImage.id}`,
      '/',
      ...(categorySlug ? [`/categories/${categorySlug}`] : []),
      ...(modelSlug ? [`/models/${modelSlug}`] : []),
      ...(celebritySlug ? [`/celebrity/${celebritySlug}`] : []),
      ...(creatorSlug ? [`/creator/${creatorSlug}`] : []),
    ]).catch((err) => console.error('[InstagramSync] IndexNow photo ping failed:', err))
  }

  return {
    success: true,
    duplicate: false,
    igKey: cleanIgKey,
    image: insertedImage,
    tagsAttached: finalTagIds.length,
  }
}
