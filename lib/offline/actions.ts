import { addOperation } from './db'
import { OfflineOperation, BinaryPayload } from './types'
import {
  updateImageMetadata,
  deleteImage,
  togglePublishImage,
  takeDownImage,
  restoreImage,
  UpdateImageMetadataInput,
} from '@/lib/actions/image-actions'
import {
  createCategory,
  updateCategory,
  uploadCategoryThumbnail,
  removeCategoryThumbnail,
  deleteCategory,
  createTag,
  deleteTag,
} from '@/lib/actions/taxonomy-actions'
import {
  optimisticUpdateEntity,
  optimisticAddEntity,
  optimisticRemoveEntity,
  CACHE_KEYS,
} from './cache-store'

function isOnline(): boolean {
  return typeof navigator !== 'undefined' ? navigator.onLine : true
}

async function fileToBinaryPayload(file: File, key = 'file'): Promise<BinaryPayload> {
  const arrayBuffer = await file.arrayBuffer()
  return {
    key,
    data: arrayBuffer,
    mimeType: file.type || 'application/octet-stream',
    fileName: file.name,
  }
}

// ===========================================================================
// Images
// ===========================================================================

export async function offlineUpdateImageMetadata(
  imageId: string,
  data: UpdateImageMetadataInput
): Promise<{ success?: boolean; offline?: boolean; error?: string; tags?: any[] }> {
  if (isOnline()) {
    try {
      const res = await updateImageMetadata(imageId, data)
      if (res.success) {
        await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, {
          ...(data.title !== undefined ? { title: data.title } : {}),
          ...(data.altText !== undefined ? { alt_text: data.altText } : {}),
          ...(data.categoryId !== undefined ? { category_id: data.categoryId } : {}),
          ...(data.modelId !== undefined ? { model_id: data.modelId } : {}),
          ...(data.celebrityId !== undefined ? { celebrity_id: data.celebrityId } : {}),
          ...(data.creatorId !== undefined ? { content_creator_id: data.creatorId } : {}),
        })
      }
      return res
    } catch (err: any) {
      // Fallback to queue if network failed
      console.warn('[OfflineAction] updateImageMetadata failed online, falling back to queue:', err)
    }
  }

  // Queue offline operation
  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'UPDATE_IMAGE_METADATA',
    payload: { imageId, data },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: imageId,
    entityType: 'image',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, {
    ...(data.title !== undefined ? { title: data.title } : {}),
    ...(data.altText !== undefined ? { alt_text: data.altText } : {}),
    ...(data.categoryId !== undefined ? { category_id: data.categoryId } : {}),
    ...(data.modelId !== undefined ? { model_id: data.modelId } : {}),
    ...(data.celebrityId !== undefined ? { celebrity_id: data.celebrityId } : {}),
    ...(data.creatorId !== undefined ? { content_creator_id: data.creatorId } : {}),
  })

  return { success: true, offline: true }
}

export async function offlineDeleteImage(
  imageId: string,
  cloudinaryPublicId: string
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await deleteImage(imageId, cloudinaryPublicId)
      if (res.success) {
        await optimisticRemoveEntity(CACHE_KEYS.IMAGES, imageId)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] deleteImage failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_IMAGE',
    payload: { imageId, cloudinaryPublicId },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: imageId,
    entityType: 'image',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.IMAGES, imageId)

  return { success: true, offline: true }
}

export async function offlineTogglePublishImage(
  imageId: string,
  currentStatus: boolean
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await togglePublishImage(imageId, currentStatus)
      if (res.success) {
        await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: !currentStatus })
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] togglePublishImage failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'TOGGLE_PUBLISH_IMAGE',
    payload: { imageId, currentStatus },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: imageId,
    entityType: 'image',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: !currentStatus })

  return { success: true, offline: true }
}

export async function offlineTakeDownImage(
  imageId: string
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await takeDownImage(imageId)
      if (res.success) {
        await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: false })
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] takeDownImage failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'TAKE_DOWN_IMAGE',
    payload: { imageId },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: imageId,
    entityType: 'image',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: false })

  return { success: true, offline: true }
}

export async function offlineRestoreImage(
  imageId: string
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await restoreImage(imageId)
      if (res.success) {
        await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: true })
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] restoreImage failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'RESTORE_IMAGE',
    payload: { imageId },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: imageId,
    entityType: 'image',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.IMAGES, imageId, { is_published: true })

  return { success: true, offline: true }
}

// ===========================================================================
// Categories
// ===========================================================================

export async function offlineCreateCategory(
  name: string,
  slug: string,
  isTopCategory = false,
  seoTitle?: string | null,
  seoDescription?: string | null
): Promise<{ success?: boolean; offline?: boolean; category?: any; error?: string }> {
  if (isOnline()) {
    try {
      const res = await createCategory(name, slug, isTopCategory, seoTitle, seoDescription)
      if (res.category) {
        await optimisticAddEntity(CACHE_KEYS.CATEGORIES, res.category)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] createCategory failed online, falling back to queue:', err)
    }
  }

  const tempId = `temp_${crypto.randomUUID()}`
  const mockCategory = {
    id: tempId,
    name,
    slug,
    is_top_category: isTopCategory,
    seo_title: seoTitle || null,
    seo_description: seoDescription || null,
    thumbnail_url: null,
    created_at: new Date().toISOString(),
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'CREATE_CATEGORY',
    payload: { name, slug, isTopCategory, seoTitle, seoDescription },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: tempId,
    entityType: 'category',
    isNewEntity: true,
    tempId,
  }

  await addOperation(op)
  await optimisticAddEntity(CACHE_KEYS.CATEGORIES, mockCategory)

  return { success: true, offline: true, category: mockCategory }
}

export async function offlineUpdateCategory(
  id: string,
  name: string,
  slug: string,
  isTopCategory = false,
  seoTitle?: string | null,
  seoDescription?: string | null
): Promise<{ success?: boolean; offline?: boolean; category?: any; error?: string }> {
  if (isOnline()) {
    try {
      const res = await updateCategory(id, name, slug, isTopCategory, seoTitle, seoDescription)
      if (res.category) {
        await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, id, res.category)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] updateCategory failed online, falling back to queue:', err)
    }
  }

  const updates = {
    name,
    slug,
    is_top_category: isTopCategory,
    seo_title: seoTitle || null,
    seo_description: seoDescription || null,
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'UPDATE_CATEGORY',
    payload: { id, name, slug, isTopCategory, seoTitle, seoDescription },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'category',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, id, updates)

  return { success: true, offline: true, category: { id, ...updates } }
}

export async function offlineUploadCategoryThumbnail(
  categoryId: string,
  formData: FormData
): Promise<{ success?: boolean; offline?: boolean; category?: any; error?: string }> {
  if (isOnline()) {
    try {
      const res = await uploadCategoryThumbnail(categoryId, formData)
      if (res.category) {
        await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, categoryId, res.category)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] uploadCategoryThumbnail failed online, falling back to queue:', err)
    }
  }

  const file = formData.get('file') as File | null
  const binaryPayloads: BinaryPayload[] = []
  let previewUrl: string | null = null

  if (file) {
    binaryPayloads.push(await fileToBinaryPayload(file, 'file'))
    previewUrl = URL.createObjectURL(file)
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'UPLOAD_CATEGORY_THUMBNAIL',
    payload: { categoryId },
    binaryPayloads,
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: categoryId,
    entityType: 'category',
  }

  await addOperation(op)
  if (previewUrl) {
    await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, categoryId, { thumbnail_url: previewUrl })
  }

  return { success: true, offline: true, category: { id: categoryId, thumbnail_url: previewUrl } }
}

export async function offlineRemoveCategoryThumbnail(
  categoryId: string
): Promise<{ success?: boolean; offline?: boolean; category?: any; error?: string }> {
  if (isOnline()) {
    try {
      const res = await removeCategoryThumbnail(categoryId)
      if (res.category) {
        await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, categoryId, { thumbnail_url: null })
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] removeCategoryThumbnail failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'REMOVE_CATEGORY_THUMBNAIL',
    payload: { categoryId },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: categoryId,
    entityType: 'category',
  }

  await addOperation(op)
  await optimisticUpdateEntity(CACHE_KEYS.CATEGORIES, categoryId, { thumbnail_url: null })

  return { success: true, offline: true, category: { id: categoryId, thumbnail_url: null } }
}

export async function offlineDeleteCategory(
  id: string
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await deleteCategory(id)
      if (res.success) {
        await optimisticRemoveEntity(CACHE_KEYS.CATEGORIES, id)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] deleteCategory failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_CATEGORY',
    payload: { id },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'category',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.CATEGORIES, id)

  return { success: true, offline: true }
}

// ===========================================================================
// Tags
// ===========================================================================

export async function offlineCreateTag(
  name: string
): Promise<{ success?: boolean; offline?: boolean; tag?: any; error?: string }> {
  if (isOnline()) {
    try {
      const res = await createTag(name)
      if (res.tag) {
        await optimisticAddEntity(CACHE_KEYS.TAGS, res.tag)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] createTag failed online, falling back to queue:', err)
    }
  }

  const normalized = name.trim().toLowerCase().replace(/\s+/g, ' ')
  const slug = normalized.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
  const tempId = `temp_${crypto.randomUUID()}`
  const mockTag = { id: tempId, name: normalized, slug }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'CREATE_TAG',
    payload: { name: normalized },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: tempId,
    entityType: 'tag',
    isNewEntity: true,
    tempId,
  }

  await addOperation(op)
  await optimisticAddEntity(CACHE_KEYS.TAGS, mockTag)

  return { success: true, offline: true, tag: mockTag }
}

export async function offlineDeleteTag(
  id: string
): Promise<{ success?: boolean; offline?: boolean; error?: string }> {
  if (isOnline()) {
    try {
      const res = await deleteTag(id)
      if (res.success) {
        await optimisticRemoveEntity(CACHE_KEYS.TAGS, id)
      }
      return res
    } catch (err: any) {
      console.warn('[OfflineAction] deleteTag failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_TAG',
    payload: { id },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'tag',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.TAGS, id)

  return { success: true, offline: true }
}

// ===========================================================================
// Models (Pornstars)
// ===========================================================================

export interface SaveModelData {
  id?: string
  name: string
  slug: string
  description?: string
  seo_title?: string
  seo_description?: string
  thumbnailFile?: File | null
  removeThumbnail?: boolean
}

export async function offlineSaveModel(
  data: SaveModelData
): Promise<{ success?: boolean; offline?: boolean; model?: any; error?: string }> {
  const isEdit = Boolean(data.id)

  if (isOnline()) {
    try {
      const form = new FormData()
      form.append('name', data.name)
      form.append('slug', data.slug)
      if (data.description) form.append('description', data.description)
      if (data.seo_title) form.append('seo_title', data.seo_title)
      if (data.seo_description) form.append('seo_description', data.seo_description)
      if (data.thumbnailFile) form.append('thumbnail', data.thumbnailFile)
      if (data.removeThumbnail) form.append('removeThumbnail', 'true')

      const url = isEdit ? `/api/admin/models/${data.id}` : '/api/admin/models'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, { method, body: form })
      const resData = await res.json()

      if (!res.ok) throw new Error(resData.error || 'Failed to save model')

      if (isEdit) {
        await optimisticUpdateEntity(CACHE_KEYS.MODELS, data.id!, resData.model)
      } else {
        await optimisticAddEntity(CACHE_KEYS.MODELS, resData.model)
      }

      return { success: true, model: resData.model }
    } catch (err: any) {
      console.warn('[OfflineAction] saveModel failed online, falling back to queue:', err)
    }
  }

  const binaryPayloads: BinaryPayload[] = []
  let thumbUrl: string | null = null

  if (data.thumbnailFile) {
    binaryPayloads.push(await fileToBinaryPayload(data.thumbnailFile, 'thumbnail'))
    thumbUrl = URL.createObjectURL(data.thumbnailFile)
  }

  const entityId = data.id || `temp_${crypto.randomUUID()}`
  const mockModel = {
    id: entityId,
    name: data.name,
    slug: data.slug,
    description: data.description || null,
    seo_title: data.seo_title || null,
    seo_description: data.seo_description || null,
    thumbnail_url: data.removeThumbnail ? null : thumbUrl,
    created_at: new Date().toISOString(),
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: isEdit ? 'UPDATE_MODEL' : 'CREATE_MODEL',
    payload: {
      ...(data.id ? { id: data.id } : {}),
      name: data.name,
      slug: data.slug,
      description: data.description || '',
      seo_title: data.seo_title || '',
      seo_description: data.seo_description || '',
      ...(data.removeThumbnail ? { removeThumbnail: true } : {}),
    },
    binaryPayloads,
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId,
    entityType: 'model',
    isNewEntity: !isEdit,
    tempId: !isEdit ? entityId : undefined,
  }

  await addOperation(op)
  if (isEdit) {
    await optimisticUpdateEntity(CACHE_KEYS.MODELS, entityId, mockModel)
  } else {
    await optimisticAddEntity(CACHE_KEYS.MODELS, mockModel)
  }

  return { success: true, offline: true, model: mockModel }
}

export async function offlineDeleteModel(
  id: string,
  force = false
): Promise<{ success?: boolean; offline?: boolean; error?: string; requiresConfirm?: boolean; imageCount?: number }> {
  if (isOnline()) {
    try {
      const res = await fetch(`/api/admin/models/${id}${force ? '?force=true' : ''}`, {
        method: 'DELETE',
      })
      const resData = await res.json()
      if (res.status === 409 && resData.requiresConfirm) {
        return { requiresConfirm: true, imageCount: resData.imageCount }
      }
      if (!res.ok) throw new Error(resData.error || 'Failed to delete model')

      await optimisticRemoveEntity(CACHE_KEYS.MODELS, id)
      return { success: true }
    } catch (err: any) {
      console.warn('[OfflineAction] deleteModel failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_MODEL',
    payload: { id, force },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'model',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.MODELS, id)

  return { success: true, offline: true }
}

// ===========================================================================
// Celebrities
// ===========================================================================

export interface SaveCelebrityData {
  id?: string
  name: string
  slug?: string
  description?: string
  seo_title?: string
  seo_description?: string
  thumbnailFile?: File | null
  removeThumbnail?: boolean
}

export async function offlineSaveCelebrity(
  data: SaveCelebrityData
): Promise<{ success?: boolean; offline?: boolean; celebrity?: any; error?: string }> {
  const isEdit = Boolean(data.id)

  if (isOnline()) {
    try {
      const form = new FormData()
      form.append('name', data.name)
      if (data.slug) form.append('slug', data.slug)
      if (data.description) form.append('description', data.description)
      if (data.seo_title) form.append('seo_title', data.seo_title)
      if (data.seo_description) form.append('seo_description', data.seo_description)
      if (data.thumbnailFile) form.append('thumbnail', data.thumbnailFile)
      if (data.removeThumbnail) form.append('removeThumbnail', 'true')

      const url = isEdit ? `/api/admin/celebrities/${data.id}` : '/api/admin/celebrities'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, { method, body: form })
      const resData = await res.json()

      if (!res.ok) throw new Error(resData.error || 'Failed to save celebrity')

      if (isEdit) {
        await optimisticUpdateEntity(CACHE_KEYS.CELEBRITIES, data.id!, resData.celebrity)
      } else {
        await optimisticAddEntity(CACHE_KEYS.CELEBRITIES, resData.celebrity)
      }

      return { success: true, celebrity: resData.celebrity }
    } catch (err: any) {
      console.warn('[OfflineAction] saveCelebrity failed online, falling back to queue:', err)
    }
  }

  const binaryPayloads: BinaryPayload[] = []
  let thumbUrl: string | null = null

  if (data.thumbnailFile) {
    binaryPayloads.push(await fileToBinaryPayload(data.thumbnailFile, 'thumbnail'))
    thumbUrl = URL.createObjectURL(data.thumbnailFile)
  }

  const entityId = data.id || `temp_${crypto.randomUUID()}`
  const mockCelebrity = {
    id: entityId,
    name: data.name,
    slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    description: data.description || null,
    seo_title: data.seo_title || null,
    seo_description: data.seo_description || null,
    thumbnail_url: data.removeThumbnail ? null : thumbUrl,
    created_at: new Date().toISOString(),
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: isEdit ? 'UPDATE_CELEBRITY' : 'CREATE_CELEBRITY',
    payload: {
      ...(data.id ? { id: data.id } : {}),
      name: data.name,
      slug: data.slug || '',
      description: data.description || '',
      seo_title: data.seo_title || '',
      seo_description: data.seo_description || '',
      ...(data.removeThumbnail ? { removeThumbnail: true } : {}),
    },
    binaryPayloads,
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId,
    entityType: 'celebrity',
    isNewEntity: !isEdit,
    tempId: !isEdit ? entityId : undefined,
  }

  await addOperation(op)
  if (isEdit) {
    await optimisticUpdateEntity(CACHE_KEYS.CELEBRITIES, entityId, mockCelebrity)
  } else {
    await optimisticAddEntity(CACHE_KEYS.CELEBRITIES, mockCelebrity)
  }

  return { success: true, offline: true, celebrity: mockCelebrity }
}

export async function offlineDeleteCelebrity(
  id: string,
  force = false
): Promise<{ success?: boolean; offline?: boolean; error?: string; requiresConfirm?: boolean; imageCount?: number }> {
  if (isOnline()) {
    try {
      const res = await fetch(`/api/admin/celebrities/${id}${force ? '?force=true' : ''}`, {
        method: 'DELETE',
      })
      const resData = await res.json()
      if (res.status === 409 && resData.requiresConfirm) {
        return { requiresConfirm: true, imageCount: resData.imageCount }
      }
      if (!res.ok) throw new Error(resData.error || 'Failed to delete celebrity')

      await optimisticRemoveEntity(CACHE_KEYS.CELEBRITIES, id)
      return { success: true }
    } catch (err: any) {
      console.warn('[OfflineAction] deleteCelebrity failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_CELEBRITY',
    payload: { id, force },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'celebrity',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.CELEBRITIES, id)

  return { success: true, offline: true }
}

// ===========================================================================
// Creators
// ===========================================================================

export interface SaveCreatorData {
  id?: string
  name: string
  slug?: string
  description?: string
  seo_title?: string
  seo_description?: string
  thumbnailFile?: File | null
  removeThumbnail?: boolean
}

export async function offlineSaveCreator(
  data: SaveCreatorData
): Promise<{ success?: boolean; offline?: boolean; creator?: any; error?: string }> {
  const isEdit = Boolean(data.id)

  if (isOnline()) {
    try {
      const form = new FormData()
      form.append('name', data.name)
      if (data.slug) form.append('slug', data.slug)
      if (data.description) form.append('description', data.description)
      if (data.seo_title) form.append('seo_title', data.seo_title)
      if (data.seo_description) form.append('seo_description', data.seo_description)
      if (data.thumbnailFile) form.append('thumbnail', data.thumbnailFile)
      if (data.removeThumbnail) form.append('removeThumbnail', 'true')

      const url = isEdit ? `/api/admin/creators/${data.id}` : '/api/admin/creators'
      const method = isEdit ? 'PUT' : 'POST'
      const res = await fetch(url, { method, body: form })
      const resData = await res.json()

      if (!res.ok) throw new Error(resData.error || 'Failed to save creator')

      if (isEdit) {
        await optimisticUpdateEntity(CACHE_KEYS.CREATORS, data.id!, resData.creator)
      } else {
        await optimisticAddEntity(CACHE_KEYS.CREATORS, resData.creator)
      }

      return { success: true, creator: resData.creator }
    } catch (err: any) {
      console.warn('[OfflineAction] saveCreator failed online, falling back to queue:', err)
    }
  }

  const binaryPayloads: BinaryPayload[] = []
  let thumbUrl: string | null = null

  if (data.thumbnailFile) {
    binaryPayloads.push(await fileToBinaryPayload(data.thumbnailFile, 'thumbnail'))
    thumbUrl = URL.createObjectURL(data.thumbnailFile)
  }

  const entityId = data.id || `temp_${crypto.randomUUID()}`
  const mockCreator = {
    id: entityId,
    name: data.name,
    slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    description: data.description || null,
    seo_title: data.seo_title || null,
    seo_description: data.seo_description || null,
    thumbnail_url: data.removeThumbnail ? null : thumbUrl,
    created_at: new Date().toISOString(),
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: isEdit ? 'UPDATE_CREATOR' : 'CREATE_CREATOR',
    payload: {
      ...(data.id ? { id: data.id } : {}),
      name: data.name,
      slug: data.slug || '',
      description: data.description || '',
      seo_title: data.seo_title || '',
      seo_description: data.seo_description || '',
      ...(data.removeThumbnail ? { removeThumbnail: true } : {}),
    },
    binaryPayloads,
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId,
    entityType: 'creator',
    isNewEntity: !isEdit,
    tempId: !isEdit ? entityId : undefined,
  }

  await addOperation(op)
  if (isEdit) {
    await optimisticUpdateEntity(CACHE_KEYS.CREATORS, entityId, mockCreator)
  } else {
    await optimisticAddEntity(CACHE_KEYS.CREATORS, mockCreator)
  }

  return { success: true, offline: true, creator: mockCreator }
}

export async function offlineDeleteCreator(
  id: string,
  force = false
): Promise<{ success?: boolean; offline?: boolean; error?: string; requiresConfirm?: boolean; imageCount?: number }> {
  if (isOnline()) {
    try {
      const res = await fetch(`/api/admin/creators/${id}${force ? '?force=true' : ''}`, {
        method: 'DELETE',
      })
      const resData = await res.json()
      if (res.status === 409 && resData.requiresConfirm) {
        return { requiresConfirm: true, imageCount: resData.imageCount }
      }
      if (!res.ok) throw new Error(resData.error || 'Failed to delete creator')

      await optimisticRemoveEntity(CACHE_KEYS.CREATORS, id)
      return { success: true }
    } catch (err: any) {
      console.warn('[OfflineAction] deleteCreator failed online, falling back to queue:', err)
    }
  }

  const op: OfflineOperation = {
    id: crypto.randomUUID(),
    type: 'DELETE_CREATOR',
    payload: { id, force },
    createdAt: new Date().toISOString(),
    clientVersion: Date.now(),
    status: 'pending',
    retryCount: 0,
    entityId: id,
    entityType: 'creator',
  }

  await addOperation(op)
  await optimisticRemoveEntity(CACHE_KEYS.CREATORS, id)

  return { success: true, offline: true }
}
