import { cacheKeys } from './keys'
import { cacheLog, maskKeyForLog, recordHealthSuccess } from './logger'
import {
  CACHE_TAG_SET_TTL,
  MAX_CACHE_VALUE_BYTES,
  MAX_TAG_SET_MEMBERS,
} from './policy'

// ---------------------------------------------------------------------------
// Cache-aside engine (phases 9, 11, 15, 17, 18).
//
// Deliberately dependency-free: the Redis client is injected through
// `getClient` so this engine can be unit tested against an in-memory fake, and
// so the module never reaches for credentials on its own.
//
// Guarantees:
//   1. Redis is never a single point of failure — every failure path falls back
//      to calling the fetcher and returning a valid value.
//   2. Concurrent requests for the same key within one server instance share a
//      single fetcher promise (simple stampede protection).
//   3. Only plain, serialisable data is stored, wrapped in a versioned envelope
//      so a cached `null` is distinguishable from a miss.
//   4. Invalidation uses per-tag key sets — never `KEYS *`.
// ---------------------------------------------------------------------------

/** The slice of the Upstash Redis API this engine needs. */
export interface CacheStoreClient {
  get<TData = unknown>(key: string): Promise<TData | null>
  set(key: string, value: unknown, opts?: { ex?: number }): Promise<unknown>
  del(...keys: string[]): Promise<unknown>
  sadd(key: string, member: string, ...members: string[]): Promise<unknown>
  expire(key: string, seconds: number): Promise<unknown>
  smembers(key: string): Promise<string[]>
  incr(key: string): Promise<number>
  scan(
    cursor: string | number,
    opts: { match: string; count?: number }
  ): Promise<[string, string[]]>
}

export interface CacheStoreOptions {
  /** Returns the Redis client, or null when Redis is not configured. */
  getClient: () => CacheStoreClient | null
  /** Namespace prefix, used for diagnostics. */
  namespace: string
}

export interface GetOrSetOptions {
  /** Invalidation tags to register the key under. */
  tags?: string[]
}

export interface CacheStore {
  read<T>(key: string): Promise<{ hit: boolean; value: T | null }>
  write(key: string, value: unknown, ttlSeconds: number, tags?: string[]): Promise<void>
  getOrSet<T>(
    key: string,
    ttlSeconds: number,
    fetcher: () => Promise<T>,
    options?: GetOrSetOptions
  ): Promise<T>
  invalidateKeys(keys: string[]): Promise<number>
  invalidateTags(tags: string[]): Promise<number>
  deleteByPattern(pattern: string, maxIterations?: number): Promise<number>
  getCounter(key: string): Promise<number>
  incrementCounter(key: string): Promise<number | null>
}

const ENVELOPE_VERSION = 1
const DEL_CHUNK_SIZE = 100

interface CacheEnvelope {
  __cache: number
  data: unknown
  storedAt: number
}

function isCacheEnvelope(value: unknown): value is CacheEnvelope {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return record.__cache === ENVELOPE_VERSION && 'data' in record
}

function byteLength(value: unknown): number {
  try {
    const json = JSON.stringify(value)
    if (typeof json !== 'string') return Number.POSITIVE_INFINITY
    return typeof Buffer !== 'undefined' ? Buffer.byteLength(json, 'utf8') : json.length
  } catch {
    // Circular references / BigInt etc. must never be cached (phase 17).
    return Number.POSITIVE_INFINITY
  }
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  return out
}

export function createCacheStore(options: CacheStoreOptions): CacheStore {
  /** In-flight fetchers, keyed by cache key (per server instance). */
  const inflight = new Map<string, Promise<unknown>>()

  async function read<T>(key: string): Promise<{ hit: boolean; value: T | null }> {
    const client = options.getClient()
    if (!client) return { hit: false, value: null }

    try {
      const raw = await client.get(key)
      recordHealthSuccess()
      if (isCacheEnvelope(raw)) {
        cacheLog('HIT', maskKeyForLog(key))
        return { hit: true, value: raw.data as T }
      }
      cacheLog('MISS', maskKeyForLog(key))
      return { hit: false, value: null }
    } catch (error) {
      // Phase 18: a Redis outage must never break the request.
      cacheLog('ERROR', `read failed for ${maskKeyForLog(key)}`, {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return { hit: false, value: null }
    }
  }

  async function write(
    key: string,
    value: unknown,
    ttlSeconds: number,
    tags: string[] = []
  ): Promise<void> {
    const client = options.getClient()
    if (!client) return

    const envelope: CacheEnvelope = {
      __cache: ENVELOPE_VERSION,
      data: value,
      storedAt: Date.now(),
    }

    const size = byteLength(envelope)
    if (size > MAX_CACHE_VALUE_BYTES) {
      // Phase 21: never park an enormous, unbounded result set in Redis.
      cacheLog('SKIP', maskKeyForLog(key), { bytes: size, limit: MAX_CACHE_VALUE_BYTES })
      return
    }

    try {
      await client.set(key, envelope, { ex: ttlSeconds })
      recordHealthSuccess()
      cacheLog('SET', maskKeyForLog(key), { ttl: ttlSeconds })

      for (const tag of tags) {
        const setKey = cacheKeys.tagSet(tag)
        await client.sadd(setKey, key)
        await client.expire(setKey, CACHE_TAG_SET_TTL)
      }
    } catch (error) {
      cacheLog('ERROR', `write failed for ${maskKeyForLog(key)}`, {
        message: error instanceof Error ? error.message : 'unknown',
      })
    }
  }

  async function getOrSet<T>(
    key: string,
    ttlSeconds: number,
    fetcher: () => Promise<T>,
    options: GetOrSetOptions = {}
  ): Promise<T> {
    // 1. Share an already-running fetch for this key (stampede protection).
    const existing = inflight.get(key)
    if (existing) return existing as Promise<T>

    // 2. Cache hit → done.
    const cached = await read<T>(key)
    if (cached.hit) return cached.value as T

    // 3. Another request may have started the fetch while we awaited Redis.
    const racer = inflight.get(key)
    if (racer) return racer as Promise<T>

    // 4. Miss → fetch once, store it, and share the promise with any waiter.
    const promise = (async () => {
      try {
        const fresh = await fetcher()
        await write(key, fresh, ttlSeconds, options.tags)
        return fresh
      } finally {
        inflight.delete(key)
      }
    })()

    inflight.set(key, promise)
    return promise
  }

  async function invalidateKeys(keys: string[]): Promise<number> {
    const client = options.getClient()
    const unique = [...new Set(keys.filter(Boolean))]
    if (!client) {
      if (unique.length > 0) {
        cacheLog('INVALIDATE', `${unique.length} key(s)`, {
          redis: 'disabled',
          namespace: options.namespace,
        })
      }
      return 0
    }

    let deleted = 0
    try {
      for (const group of chunk(unique, DEL_CHUNK_SIZE)) {
        await client.del(...group)
        deleted += group.length
      }
      if (deleted > 0) cacheLog('INVALIDATE', `${deleted} key(s)`)
    } catch (error) {
      cacheLog('ERROR', 'invalidateKeys failed', {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return 0
    }
    return deleted
  }

  /**
   * Delete every key registered under the given tags.
   *
   * Uses the explicit tag sets maintained on write — never `KEYS *` (phase 15).
   */
  async function invalidateTags(tags: string[]): Promise<number> {
    const client = options.getClient()
    const unique = [...new Set(tags.filter(Boolean))]
    if (!client) {
      if (unique.length > 0) {
        cacheLog('INVALIDATE', unique.join(','), {
          redis: 'disabled',
          namespace: options.namespace,
        })
      }
      return 0
    }

    let deleted = 0
    try {
      for (const tag of unique) {
        const setKey = cacheKeys.tagSet(tag)
        const members = await client.smembers(setKey)
        deleted += await invalidateKeys(members)
        await client.del(setKey)
        cacheLog('INVALIDATE', tag, { keys: members.length })
      }
    } catch (error) {
      cacheLog('ERROR', 'invalidateTags failed', {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return 0
    }
    return deleted
  }

  /**
   * Cursor-based pattern delete.
   *
   * Operational escape hatch only — bounded iteration count and page size so it
   * can never block production traffic. Do not call this from a mutation hot
   * path; use `invalidateTags` instead.
   */
  async function deleteByPattern(pattern: string, maxIterations = 10): Promise<number> {
    const client = options.getClient()
    if (!client) return 0

    let cursor: string | number = 0
    let iterations = 0
    let deleted = 0

    try {
      do {
        const [nextCursor, keys] = await client.scan(cursor, { match: pattern, count: 100 })
        deleted += await invalidateKeys(keys)
        cursor = nextCursor
        iterations += 1
      } while (String(cursor) !== '0' && iterations < maxIterations)

      cacheLog('INVALIDATE', `pattern ${pattern}`, { keys: deleted, iterations })
    } catch (error) {
      cacheLog('ERROR', 'deleteByPattern failed', {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return 0
    }

    return deleted
  }

  async function getCounter(key: string): Promise<number> {
    const client = options.getClient()
    if (!client) return 0
    try {
      const raw = await client.get<unknown>(key)
      if (typeof raw === 'number') return raw
      if (typeof raw === 'string') {
        const parsed = Number.parseInt(raw, 10)
        return Number.isFinite(parsed) ? parsed : 0
      }
      return 0
    } catch (error) {
      cacheLog('ERROR', `counter read failed for ${maskKeyForLog(key)}`, {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return 0
    }
  }

  async function incrementCounter(key: string): Promise<number | null> {
    const client = options.getClient()
    if (!client) return null
    try {
      return await client.incr(key)
    } catch (error) {
      cacheLog('ERROR', `counter increment failed for ${maskKeyForLog(key)}`, {
        message: error instanceof Error ? error.message : 'unknown',
      })
      return null
    }
  }

  return {
    read,
    write,
    getOrSet,
    invalidateKeys,
    invalidateTags,
    deleteByPattern,
    getCounter,
    incrementCounter,
  }
}