import 'server-only'

import { CACHE_NAMESPACE, cacheKeys } from './keys'
import { cacheLog } from './logger'
import { SEARCH_VERSION_MEMO_MS } from './policy'
import { getRedisClient, isRedisConfigured } from './redis'
import { createCacheStore, type GetOrSetOptions } from './store'

// ---------------------------------------------------------------------------
// The cache API the rest of the server code is allowed to use (phase 9).
//
// Nothing outside `lib/cache` should import `@upstash/redis` or know about
// key naming, serialisation or tag bookkeeping.
// ---------------------------------------------------------------------------

const store = createCacheStore({
  getClient: getRedisClient,
  namespace: CACHE_NAMESPACE,
})

/**
 * Read-through cache helper.
 *
 * A Redis outage degrades to calling `fetcher` directly, so the gallery keeps
 * working without a cache (phase 18).
 */
export function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>,
  options?: GetOrSetOptions
): Promise<T> {
  return store.getOrSet(key, ttlSeconds, fetcher, options)
}

export function getCached<T>(key: string): Promise<{ hit: boolean; value: T | null }> {
  return store.read<T>(key)
}

export function setCached(
  key: string,
  value: unknown,
  ttlSeconds: number,
  tags: string[] = []
): Promise<void> {
  return store.write(key, value, ttlSeconds, tags)
}

export function deleteCached(keys: string[]): Promise<number> {
  return store.invalidateKeys(keys)
}

export function invalidateTags(tags: string[]): Promise<number> {
  return store.invalidateTags(tags)
}

/** Operational escape hatch — bounded SCAN, never `KEYS *`. */
export function deleteByPattern(pattern: string, maxIterations?: number): Promise<number> {
  return store.deleteByPattern(pattern, maxIterations)
}

// ---------------------------------------------------------------------------
// Search namespace version (phase 22).
//
// Search entries are keyed by a version number, so invalidating every cached
// search is a single INCR instead of trying to discover which phrases were
// affected. The version is memoised in-process for a few seconds so the search
// hot path does not pay for an extra round trip.
// ---------------------------------------------------------------------------

let versionMemo: { value: number; expiresAt: number } | null = null

export async function getSearchVersion(): Promise<number> {
  const now = Date.now()
  if (versionMemo && versionMemo.expiresAt > now) return versionMemo.value

  const value = await store.getCounter(cacheKeys.searchVersion())
  versionMemo = { value, expiresAt: now + SEARCH_VERSION_MEMO_MS }
  return value
}

export async function bumpSearchVersion(): Promise<number> {
  const next = await store.incrementCounter(cacheKeys.searchVersion())
  const value = next ?? 0
  versionMemo = { value, expiresAt: Date.now() + SEARCH_VERSION_MEMO_MS }
  if (next !== null) cacheLog('INVALIDATE', 'search namespace', { version: value })
  return value
}

export {
  cacheLog,
  getRedisHealth,
  onRedisError,
  type RedisHealthTelemetry,
} from './logger'
export { isRedisConfigured, getRedisClient, getRedis, redis } from './redis'
export {
  checkRateLimit,
  type RateLimitOptions,
  type RateLimitResult,
} from './rate-limit'
export {
  incrementTemporaryCounter,
  getTemporaryCounter,
  getAndResetTemporaryCounter,
  flushCounterToDatabase,
  incrementRollingImageViews,
  getRollingImageViews,
  incrementRollingSearchTerm,
  getRollingSearchFrequency,
  incrementImageViews,
  incrementSearchTerm,
} from './counters'

