import {
  getPendingOperations,
  getAllOperations,
  updateOperation,
  updateOperationStatus,
  removeOperation,
  clearCompletedOperations,
  updateCachedEntity,
  addCachedEntity,
  removeCachedEntity,
} from './db'
import { OfflineOperation, BinaryPayload } from './types'
import {
  updateImageMetadata,
  deleteImage,
  togglePublishImage,
  takeDownImage,
  restoreImage,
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
import { CACHE_KEYS } from './cache-store'

export interface SyncProgressEvent {
  total: number
  current: number
  operation: OfflineOperation
  success: boolean
  error?: string
}

export interface SyncSummary {
  totalProcessed: number
  succeeded: number
  failed: number
  errors: Array<{ id: string; error: string }>
}

function binaryPayloadsToFormData(
  payload: Record<string, any>,
  binaryPayloads?: BinaryPayload[]
): FormData {
  const form = new FormData()

  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined || value === null) continue
    if (Array.isArray(value)) {
      for (const item of value) {
        form.append(key, typeof item === 'object' ? JSON.stringify(item) : String(item))
      }
    } else if (typeof value === 'boolean') {
      form.append(key, value ? 'true' : 'false')
    } else {
      form.append(key, String(value))
    }
  }

  if (binaryPayloads && binaryPayloads.length > 0) {
    for (const bin of binaryPayloads) {
      const blob = new Blob([bin.data], { type: bin.mimeType })
      const file = new File([blob], bin.fileName, { type: bin.mimeType })
      form.append(bin.key, file)
    }
  }

  return form
}

class OfflineSyncEngine {
  private isSyncing = false
  private listeners = new Set<(event: SyncProgressEvent) => void>()

  public subscribe(listener: (event: SyncProgressEvent) => void): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private notify(event: SyncProgressEvent) {
    for (const listener of this.listeners) {
      try {
        listener(event)
      } catch (err) {
        console.error('[SyncEngine] Error in progress listener:', err)
      }
    }
  }

  public getSyncingStatus(): boolean {
    return this.isSyncing
  }

  /**
   * Process all pending operations sequentially with deduplication
   */
  public async syncAll(): Promise<SyncSummary> {
    if (this.isSyncing) {
      return { totalProcessed: 0, succeeded: 0, failed: 0, errors: [] }
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return { totalProcessed: 0, succeeded: 0, failed: 0, errors: [] }
    }

    this.isSyncing = true
    const summary: SyncSummary = {
      totalProcessed: 0,
      succeeded: 0,
      failed: 0,
      errors: [],
    }

    try {
      const rawPending = await getPendingOperations()
      if (rawPending.length === 0) {
        this.isSyncing = false
        return summary
      }

      // Deduplicate/compress operations
      const operations = this.deduplicateOperations(rawPending)
      summary.totalProcessed = operations.length

      for (let i = 0; i < operations.length; i++) {
        const op = operations[i]
        await updateOperationStatus(op.id, 'syncing')

        try {
          const result = await this.executeOperation(op)

          if (result && result.error) {
            throw new Error(result.error)
          }

          // Mark completed
          await updateOperationStatus(op.id, 'completed')
          summary.succeeded++

          // Refresh cache with server response data if returned
          await this.refreshCacheFromResult(op, result)

          this.notify({
            total: operations.length,
            current: i + 1,
            operation: op,
            success: true,
          })
        } catch (err: any) {
          const errMsg = err?.message || 'Sync failed'
          op.retryCount = (op.retryCount || 0) + 1
          op.status = 'failed'
          op.errorMessage = errMsg
          await updateOperation(op)

          summary.failed++
          summary.errors.push({ id: op.id, error: errMsg })

          this.notify({
            total: operations.length,
            current: i + 1,
            operation: op,
            success: false,
            error: errMsg,
          })
        }
      }

      // Automatically clean up successfully completed operations
      await clearCompletedOperations()
    } finally {
      this.isSyncing = false
    }

    return summary
  }

  /**
   * Retry all operations currently marked as 'failed'
   */
  public async retryFailed(): Promise<SyncSummary> {
    const all = await getAllOperations()
    const failedOps = all.filter((o) => o.status === 'failed')

    for (const op of failedOps) {
      op.status = 'pending'
      op.errorMessage = undefined
      await updateOperation(op)
    }

    return this.syncAll()
  }

  /**
   * Discard a single failed or pending operation
   */
  public async discardOperation(id: string): Promise<void> {
    await removeOperation(id)
  }

  /**
   * Deduplication logic:
   * 1. If an entity has multiple updates, merge the payload fields into the latest update.
   * 2. If an entity was updated then deleted, remove the update and only keep the delete.
   * 3. If an entity was created then deleted offline, cancel out both.
   */
  private deduplicateOperations(ops: OfflineOperation[]): OfflineOperation[] {
    const entityOpMap = new Map<string, OfflineOperation[]>()

    // Group by entityType:entityId
    for (const op of ops) {
      const key = `${op.entityType}:${op.entityId}`
      if (!entityOpMap.has(key)) entityOpMap.set(key, [])
      entityOpMap.get(key)!.push(op)
    }

    const finalOps: OfflineOperation[] = []

    for (const [key, group] of entityOpMap.entries()) {
      if (group.length === 1) {
        finalOps.push(group[0])
        continue
      }

      const hasDelete = group.some((o) => o.type.startsWith('DELETE_'))
      const hasCreate = group.some((o) => o.type.startsWith('CREATE_'))

      // Created and deleted offline -> both nullified
      if (hasCreate && hasDelete) {
        for (const o of group) {
          removeOperation(o.id).catch(() => {})
        }
        continue
      }

      // Updated then deleted -> only keep the delete
      if (hasDelete) {
        const deleteOp = group.find((o) => o.type.startsWith('DELETE_'))!
        for (const o of group) {
          if (o.id !== deleteOp.id) {
            removeOperation(o.id).catch(() => {})
          }
        }
        finalOps.push(deleteOp)
        continue
      }

      // Multiple updates for the same entity -> merge payloads into the newest one
      const newestOp = group[group.length - 1]
      const mergedPayload: Record<string, any> = {}

      for (const o of group) {
        Object.assign(mergedPayload, o.payload)
        if (o.id !== newestOp.id) {
          removeOperation(o.id).catch(() => {})
        }
      }

      newestOp.payload = mergedPayload
      finalOps.push(newestOp)
    }

    // Re-sort by creation time to preserve dependency order
    return finalOps.sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )
  }

  /**
   * Replay an offline operation against the server
   */
  private async executeOperation(op: OfflineOperation): Promise<any> {
    switch (op.type) {
      // ---------------------------------------------------------------------
      // Images
      // ---------------------------------------------------------------------
      case 'UPDATE_IMAGE_METADATA': {
        const { imageId, data } = op.payload
        return await updateImageMetadata(imageId, data)
      }

      case 'TOGGLE_PUBLISH_IMAGE': {
        const { imageId, currentStatus } = op.payload
        return await togglePublishImage(imageId, currentStatus)
      }

      case 'TAKE_DOWN_IMAGE': {
        const { imageId } = op.payload
        return await takeDownImage(imageId)
      }

      case 'RESTORE_IMAGE': {
        const { imageId } = op.payload
        return await restoreImage(imageId)
      }

      case 'DELETE_IMAGE': {
        const { imageId, cloudinaryPublicId } = op.payload
        return await deleteImage(imageId, cloudinaryPublicId)
      }

      // ---------------------------------------------------------------------
      // Categories
      // ---------------------------------------------------------------------
      case 'CREATE_CATEGORY': {
        const { name, slug, isTopCategory, seoTitle, seoDescription } = op.payload
        return await createCategory(name, slug, isTopCategory, seoTitle, seoDescription)
      }

      case 'UPDATE_CATEGORY': {
        const { id, name, slug, isTopCategory, seoTitle, seoDescription } = op.payload
        return await updateCategory(id, name, slug, isTopCategory, seoTitle, seoDescription)
      }

      case 'UPLOAD_CATEGORY_THUMBNAIL': {
        const { categoryId } = op.payload
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        return await uploadCategoryThumbnail(categoryId, formData)
      }

      case 'REMOVE_CATEGORY_THUMBNAIL': {
        const { categoryId } = op.payload
        return await removeCategoryThumbnail(categoryId)
      }

      case 'DELETE_CATEGORY': {
        const { id } = op.payload
        return await deleteCategory(id)
      }

      // ---------------------------------------------------------------------
      // Tags
      // ---------------------------------------------------------------------
      case 'CREATE_TAG': {
        const { name } = op.payload
        return await createTag(name)
      }

      case 'DELETE_TAG': {
        const { id } = op.payload
        return await deleteTag(id)
      }

      // ---------------------------------------------------------------------
      // Models (Pornstars) via API routes
      // ---------------------------------------------------------------------
      case 'CREATE_MODEL': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch('/api/admin/models', {
          method: 'POST',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to create model')
        return { success: true, model: data.model }
      }

      case 'UPDATE_MODEL': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch(`/api/admin/models/${op.payload.id}`, {
          method: 'PUT',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to update model')
        return { success: true, model: data.model }
      }

      case 'DELETE_MODEL': {
        const force = op.payload.force ? '?force=true' : ''
        const res = await fetch(`/api/admin/models/${op.payload.id}${force}`, {
          method: 'DELETE',
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to delete model')
        return { success: true }
      }

      // ---------------------------------------------------------------------
      // Celebrities via API routes
      // ---------------------------------------------------------------------
      case 'CREATE_CELEBRITY': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch('/api/admin/celebrities', {
          method: 'POST',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to create celebrity')
        return { success: true, celebrity: data.celebrity }
      }

      case 'UPDATE_CELEBRITY': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch(`/api/admin/celebrities/${op.payload.id}`, {
          method: 'PUT',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to update celebrity')
        return { success: true, celebrity: data.celebrity }
      }

      case 'DELETE_CELEBRITY': {
        const force = op.payload.force ? '?force=true' : ''
        const res = await fetch(`/api/admin/celebrities/${op.payload.id}${force}`, {
          method: 'DELETE',
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to delete celebrity')
        return { success: true }
      }

      // ---------------------------------------------------------------------
      // Creators via API routes
      // ---------------------------------------------------------------------
      case 'CREATE_CREATOR': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch('/api/admin/creators', {
          method: 'POST',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to create creator')
        return { success: true, creator: data.creator }
      }

      case 'UPDATE_CREATOR': {
        const formData = binaryPayloadsToFormData(op.payload, op.binaryPayloads)
        const res = await fetch(`/api/admin/creators/${op.payload.id}`, {
          method: 'PUT',
          body: formData,
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to update creator')
        return { success: true, creator: data.creator }
      }

      case 'DELETE_CREATOR': {
        const force = op.payload.force ? '?force=true' : ''
        const res = await fetch(`/api/admin/creators/${op.payload.id}${force}`, {
          method: 'DELETE',
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to delete creator')
        return { success: true }
      }

      default:
        throw new Error(`Unsupported operation type: ${(op as any).type}`)
    }
  }

  /**
   * Refresh IndexedDB cache with fresh server responses
   */
  private async refreshCacheFromResult(op: OfflineOperation, result: any): Promise<void> {
    try {
      if (!result) return

      // Handle categories
      if (result.category) {
        if (op.type === 'CREATE_CATEGORY') {
          await addCachedEntity(CACHE_KEYS.CATEGORIES, result.category)
        } else if (op.type === 'UPDATE_CATEGORY' || op.type === 'UPLOAD_CATEGORY_THUMBNAIL') {
          await updateCachedEntity(CACHE_KEYS.CATEGORIES, result.category.id, result.category)
        }
      } else if (op.type === 'DELETE_CATEGORY') {
        await removeCachedEntity(CACHE_KEYS.CATEGORIES, op.entityId)
      }

      // Handle tags
      if (result.tag) {
        if (op.type === 'CREATE_TAG') {
          await addCachedEntity(CACHE_KEYS.TAGS, result.tag)
        }
      } else if (op.type === 'DELETE_TAG') {
        await removeCachedEntity(CACHE_KEYS.TAGS, op.entityId)
      }

      // Handle images
      if (op.type === 'DELETE_IMAGE') {
        await removeCachedEntity(CACHE_KEYS.IMAGES, op.entityId)
      } else if (op.type === 'TOGGLE_PUBLISH_IMAGE') {
        await updateCachedEntity(CACHE_KEYS.IMAGES, op.entityId, {
          is_published: !op.payload.currentStatus,
        } as any)
      } else if (op.type === 'TAKE_DOWN_IMAGE') {
        await updateCachedEntity(CACHE_KEYS.IMAGES, op.entityId, { is_published: false } as any)
      } else if (op.type === 'RESTORE_IMAGE') {
        await updateCachedEntity(CACHE_KEYS.IMAGES, op.entityId, { is_published: true } as any)
      }

      // Handle models
      if (result.model) {
        if (op.type === 'CREATE_MODEL') {
          await addCachedEntity(CACHE_KEYS.MODELS, result.model)
        } else if (op.type === 'UPDATE_MODEL') {
          await updateCachedEntity(CACHE_KEYS.MODELS, result.model.id, result.model)
        }
      } else if (op.type === 'DELETE_MODEL') {
        await removeCachedEntity(CACHE_KEYS.MODELS, op.entityId)
      }

      // Handle celebrities
      if (result.celebrity) {
        if (op.type === 'CREATE_CELEBRITY') {
          await addCachedEntity(CACHE_KEYS.CELEBRITIES, result.celebrity)
        } else if (op.type === 'UPDATE_CELEBRITY') {
          await updateCachedEntity(CACHE_KEYS.CELEBRITIES, result.celebrity.id, result.celebrity)
        }
      } else if (op.type === 'DELETE_CELEBRITY') {
        await removeCachedEntity(CACHE_KEYS.CELEBRITIES, op.entityId)
      }

      // Handle creators
      if (result.creator) {
        if (op.type === 'CREATE_CREATOR') {
          await addCachedEntity(CACHE_KEYS.CREATORS, result.creator)
        } else if (op.type === 'UPDATE_CREATOR') {
          await updateCachedEntity(CACHE_KEYS.CREATORS, result.creator.id, result.creator)
        }
      } else if (op.type === 'DELETE_CREATOR') {
        await removeCachedEntity(CACHE_KEYS.CREATORS, op.entityId)
      }
    } catch (err) {
      console.warn('[SyncEngine] Failed to refresh cache after operation:', err)
    }
  }
}

export const syncEngine = new OfflineSyncEngine()
