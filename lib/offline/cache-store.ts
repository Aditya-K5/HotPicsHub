import {
  getCachedData,
  setCachedData,
  updateCachedEntity,
  addCachedEntity,
  removeCachedEntity,
  isIndexedDBAvailable,
} from './db'

export const CACHE_KEYS = {
  IMAGES: 'images',
  CATEGORIES: 'categories',
  TAGS: 'tags',
  MODELS: 'models',
  CELEBRITIES: 'celebrities',
  CREATORS: 'creators',
} as const

// ---------------------------------------------------------------------------
// High-Level Cache Accessors
// ---------------------------------------------------------------------------

export async function cacheImages(images: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !images || images.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.IMAGES, images)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache images:', err)
  }
}

export async function getCachedImages(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.IMAGES)
  } catch {
    return null
  }
}

export async function cacheCategories(categories: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !categories || categories.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.CATEGORIES, categories)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache categories:', err)
  }
}

export async function getCachedCategories(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.CATEGORIES)
  } catch {
    return null
  }
}

export async function cacheTags(tags: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !tags || tags.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.TAGS, tags)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache tags:', err)
  }
}

export async function getCachedTags(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.TAGS)
  } catch {
    return null
  }
}

export async function cacheModels(models: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !models || models.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.MODELS, models)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache models:', err)
  }
}

export async function getCachedModels(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.MODELS)
  } catch {
    return null
  }
}

export async function cacheCelebrities(celebrities: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !celebrities || celebrities.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.CELEBRITIES, celebrities)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache celebrities:', err)
  }
}

export async function getCachedCelebrities(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.CELEBRITIES)
  } catch {
    return null
  }
}

export async function cacheCreators(creators: any[]): Promise<void> {
  if (!isIndexedDBAvailable() || !creators || creators.length === 0) return
  try {
    await setCachedData(CACHE_KEYS.CREATORS, creators)
  } catch (err) {
    console.warn('[OfflineCache] Failed to cache creators:', err)
  }
}

export async function getCachedCreators(): Promise<any[] | null> {
  if (!isIndexedDBAvailable()) return null
  try {
    return await getCachedData(CACHE_KEYS.CREATORS)
  } catch {
    return null
  }
}

// ---------------------------------------------------------------------------
// Optimistic Cache Modifiers
// ---------------------------------------------------------------------------

export async function optimisticUpdateEntity(key: string, id: string, updates: Record<string, any>): Promise<void> {
  if (!isIndexedDBAvailable()) return
  try {
    await updateCachedEntity(key, id, updates)
  } catch (err) {
    console.warn(`[OfflineCache] Failed to optimistically update ${key}:`, err)
  }
}

export async function optimisticAddEntity(key: string, entity: any): Promise<void> {
  if (!isIndexedDBAvailable()) return
  try {
    await addCachedEntity(key, entity)
  } catch (err) {
    console.warn(`[OfflineCache] Failed to optimistically add to ${key}:`, err)
  }
}

export async function optimisticRemoveEntity(key: string, id: string): Promise<void> {
  if (!isIndexedDBAvailable()) return
  try {
    await removeCachedEntity(key, id)
  } catch (err) {
    console.warn(`[OfflineCache] Failed to optimistically remove from ${key}:`, err)
  }
}

