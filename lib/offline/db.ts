import { OfflineOperation, CachedEntityList, OfflineEntityType } from './types'

const DB_NAME = 'hotpicshub_admin_offline'
const DB_VERSION = 1
const STORE_OPERATIONS = 'operations'
const STORE_CACHE = 'entity_cache'

let dbPromise: Promise<IDBDatabase> | null = null

export function isIndexedDBAvailable(): boolean {
  return typeof window !== 'undefined' && 'indexedDB' in window
}

export function openDB(): Promise<IDBDatabase> {
  if (!isIndexedDBAvailable()) {
    return Promise.reject(new Error('IndexedDB is not supported or not running in a browser environment'))
  }

  if (dbPromise) return dbPromise

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result

      // Operations store
      if (!db.objectStoreNames.contains(STORE_OPERATIONS)) {
        const opStore = db.createObjectStore(STORE_OPERATIONS, { keyPath: 'id' })
        opStore.createIndex('status', 'status', { unique: false })
        opStore.createIndex('createdAt', 'createdAt', { unique: false })
        opStore.createIndex('entityId', 'entityId', { unique: false })
        opStore.createIndex('entityType', 'entityType', { unique: false })
      }

      // Entity cache store
      if (!db.objectStoreNames.contains(STORE_CACHE)) {
        db.createObjectStore(STORE_CACHE, { keyPath: 'key' })
      }
    }

    request.onsuccess = () => {
      const db = request.result
      db.onversionchange = () => {
        db.close()
        dbPromise = null
      }
      resolve(db)
    }

    request.onerror = () => {
      dbPromise = null
      reject(request.error)
    }
  })

  return dbPromise
}

// ---------------------------------------------------------------------------
// Generic Transaction Helpers
// ---------------------------------------------------------------------------

function runTx<T>(
  storeName: string,
  mode: IDBTransactionMode,
  callback: (store: IDBObjectStore) => IDBRequest<T> | void
): Promise<T> {
  return openDB().then((db) => {
    return new Promise<T>((resolve, reject) => {
      const tx = db.transaction(storeName, mode)
      const store = tx.objectStore(storeName)
      let req: IDBRequest<T> | void

      try {
        req = callback(store)
      } catch (err) {
        reject(err)
        return
      }

      tx.oncomplete = () => {
        if (req && 'result' in req) {
          resolve(req.result)
        } else {
          resolve(undefined as unknown as T)
        }
      }

      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error || new Error('Transaction aborted'))
    })
  })
}

// ---------------------------------------------------------------------------
// Operations Queue
// ---------------------------------------------------------------------------

export async function addOperation(op: OfflineOperation): Promise<void> {
  await runTx(STORE_OPERATIONS, 'readwrite', (store) => {
    store.put(op)
  })
}

export async function getPendingOperations(): Promise<OfflineOperation[]> {
  return runTx(STORE_OPERATIONS, 'readonly', (store) => {
    const index = store.index('status')
    return index.getAll(IDBKeyRange.only('pending'))
  }).then((ops) => (ops || []).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()))
}

export async function getAllOperations(): Promise<OfflineOperation[]> {
  return runTx(STORE_OPERATIONS, 'readonly', (store) => {
    return store.getAll()
  }).then((ops) => (ops || []).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()))
}

export async function getOperation(id: string): Promise<OfflineOperation | undefined> {
  return runTx(STORE_OPERATIONS, 'readonly', (store) => {
    return store.get(id)
  })
}

export async function updateOperation(op: OfflineOperation): Promise<void> {
  await runTx(STORE_OPERATIONS, 'readwrite', (store) => {
    store.put(op)
  })
}

export async function updateOperationStatus(
  id: string,
  status: OfflineOperation['status'],
  errorMessage?: string
): Promise<void> {
  const op = await getOperation(id)
  if (!op) return
  op.status = status
  if (errorMessage !== undefined) op.errorMessage = errorMessage
  await updateOperation(op)
}

export async function removeOperation(id: string): Promise<void> {
  await runTx(STORE_OPERATIONS, 'readwrite', (store) => {
    store.delete(id)
  })
}

export async function clearCompletedOperations(): Promise<void> {
  const ops = await getAllOperations()
  const completed = ops.filter((o) => o.status === 'completed')
  if (completed.length === 0) return

  await runTx(STORE_OPERATIONS, 'readwrite', (store) => {
    for (const op of completed) {
      store.delete(op.id)
    }
  })
}

export async function getOperationsCount(): Promise<{ pending: number; failed: number; total: number }> {
  const ops = await getAllOperations()
  let pending = 0
  let failed = 0
  for (const op of ops) {
    if (op.status === 'pending' || op.status === 'syncing') pending++
    else if (op.status === 'failed') failed++
  }
  return { pending, failed, total: ops.length }
}

// ---------------------------------------------------------------------------
// Entity Cache Store
// ---------------------------------------------------------------------------

export async function getCachedData<T = any>(key: string): Promise<T[] | null> {
  const entry: CachedEntityList<T> | undefined = await runTx(STORE_CACHE, 'readonly', (store) => {
    return store.get(key)
  })
  return entry ? entry.data : null
}

export async function setCachedData<T = any>(key: string, data: T[]): Promise<void> {
  const entry: CachedEntityList<T> = {
    key,
    data,
    cachedAt: new Date().toISOString(),
    version: Date.now(),
  }
  await runTx(STORE_CACHE, 'readwrite', (store) => {
    store.put(entry)
  })
}

export async function updateCachedEntity<T extends Record<string, any> = any>(
  key: string,
  entityId: string,
  updates: Partial<T>
): Promise<void> {
  const items = (await getCachedData<T>(key)) || []
  let found = false
  const updated = items.map((item) => {
    if (item.id === entityId) {
      found = true
      return { ...item, ...updates }
    }
    return item
  })
  if (found) {
    await setCachedData(key, updated)
  }
}

export async function addCachedEntity<T extends { id: string }>(key: string, entity: T): Promise<void> {
  const items = (await getCachedData<T>(key)) || []
  // Check if exists
  const existingIdx = items.findIndex((i) => i.id === entity.id)
  if (existingIdx >= 0) {
    items[existingIdx] = entity
  } else {
    items.unshift(entity)
  }
  await setCachedData(key, items)
}

export async function removeCachedEntity(key: string, entityId: string): Promise<void> {
  const items = (await getCachedData<any>(key)) || []
  const filtered = items.filter((item) => item.id !== entityId)
  await setCachedData(key, filtered)
}

/**
 * Get map of entity IDs that currently have pending or failed offline operations
 */
export async function getEntityOfflineStatusMap(
  entityType?: OfflineEntityType
): Promise<Map<string, 'pending' | 'failed'>> {
  const ops = await getAllOperations()
  const map = new Map<string, 'pending' | 'failed'>()

  for (const op of ops) {
    if (entityType && op.entityType !== entityType) continue
    if (op.status === 'failed') {
      map.set(op.entityId, 'failed')
    } else if (op.status === 'pending' || op.status === 'syncing') {
      // Don't overwrite 'failed' with 'pending'
      if (!map.has(op.entityId) || map.get(op.entityId) !== 'failed') {
        map.set(op.entityId, 'pending')
      }
    }
  }

  return map
}
