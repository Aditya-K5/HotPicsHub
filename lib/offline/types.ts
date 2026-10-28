export type OfflineOperationType =
  // Images
  | 'UPDATE_IMAGE_METADATA'
  | 'TOGGLE_PUBLISH_IMAGE'
  | 'TAKE_DOWN_IMAGE'
  | 'RESTORE_IMAGE'
  | 'DELETE_IMAGE'
  // Categories
  | 'CREATE_CATEGORY'
  | 'UPDATE_CATEGORY'
  | 'UPLOAD_CATEGORY_THUMBNAIL'
  | 'REMOVE_CATEGORY_THUMBNAIL'
  | 'DELETE_CATEGORY'
  // Tags
  | 'CREATE_TAG'
  | 'DELETE_TAG'
  // Models / Pornstars
  | 'CREATE_MODEL'
  | 'UPDATE_MODEL'
  | 'DELETE_MODEL'
  // Celebrities
  | 'CREATE_CELEBRITY'
  | 'UPDATE_CELEBRITY'
  | 'DELETE_CELEBRITY'
  // Creators
  | 'CREATE_CREATOR'
  | 'UPDATE_CREATOR'
  | 'DELETE_CREATOR'

export type OfflineEntityType = 'image' | 'category' | 'tag' | 'model' | 'celebrity' | 'creator'

export interface BinaryPayload {
  key: string
  data: ArrayBuffer
  mimeType: string
  fileName: string
}

export interface OfflineOperation {
  id: string
  type: OfflineOperationType
  payload: Record<string, any>
  binaryPayloads?: BinaryPayload[]
  createdAt: string
  clientVersion: number
  status: 'pending' | 'syncing' | 'failed' | 'completed'
  errorMessage?: string
  retryCount: number
  entityId: string
  entityType: OfflineEntityType
  isNewEntity?: boolean
  tempId?: string
}

export interface CachedEntityList<T = any> {
  key: string
  data: T[]
  cachedAt: string
  version: number
}

export type EntitySyncStatus = 'idle' | 'pending' | 'failed' | 'deleted'

