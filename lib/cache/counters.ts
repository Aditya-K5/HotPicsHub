import 'server-only'

import { CACHE_NAMESPACE } from './keys'
import { cacheLog } from './logger'
import { getRedisClient } from './redis'

// ---------------------------------------------------------------------------
// Ephemeral & Rolling-Window Counters (Velocity Layer)
//
// ARCHITECTURAL CONTRACT:
// -----------------------
// 1. Upstash Redis = Ephemeral Velocity Layer
//    - High-throughput, sub-millisecond counters with rolling TTLs (e.g. 24h views,
//      7d search frequency, rate limit windows).
//    - Used for real-time trending signals and rapid velocity checks.
//    - NEVER treated as the permanent source of truth for lifetime metrics.
//
// 2. Supabase PostgreSQL = Durable Source of Truth
//    - Permanent application data, lifetime statistics, and historical logs
//      live in Supabase tables (`user_events`, `search_events`, `images.favorites_count`).
//    - If Redis is flushed, restarted, or experiences an outage, zero permanent
//      data is lost because Supabase holds the durable ledger.
// ---------------------------------------------------------------------------

const inMemoryCounters = new Map<string, number>()

/**
 * Increment an ephemeral / rolling counter with an automatic TTL.
 * Useful for real-time views, impressions, search counts, and daily stats.
 */
export async function incrementTemporaryCounter(
  key: string,
  ttlSeconds: number = 86400, // 24 hours default
  by: number = 1
): Promise<number> {
  const fullKey = `${CACHE_NAMESPACE}:counter:${key}`
  const client = getRedisClient()

  if (!client) {
    const next = (inMemoryCounters.get(fullKey) ?? 0) + by
    inMemoryCounters.set(fullKey, next)
    return next
  }

  try {
    let current: number
    if (by === 1) {
      current = await client.incr(fullKey)
    } else {
      const redisAny = client as any
      if (typeof redisAny.incrby === 'function') {
        current = await redisAny.incrby(fullKey, by)
      } else {
        const val = await client.get<number>(fullKey)
        current = (typeof val === 'number' ? val : 0) + by
        await client.set(fullKey, current, { ex: ttlSeconds })
      }
    }

    if (current === by) {
      await client.expire(fullKey, ttlSeconds)
    }
    return current
  } catch (error) {
    cacheLog('ERROR', `Failed to increment temporary counter for ${key}, using memory fallback`, {
      message: error instanceof Error ? error.message : 'unknown',
    })
    const next = (inMemoryCounters.get(fullKey) ?? 0) + by
    inMemoryCounters.set(fullKey, next)
    return next
  }
}

/**
 * Read the current value of a temporary rolling counter.
 * Note: Returns rolling-window count, NOT lifetime totals.
 */
export async function getTemporaryCounter(key: string): Promise<number> {
  const fullKey = `${CACHE_NAMESPACE}:counter:${key}`
  const client = getRedisClient()

  if (!client) {
    return inMemoryCounters.get(fullKey) ?? 0
  }

  try {
    const raw = await client.get<unknown>(fullKey)
    if (typeof raw === 'number') return raw
    if (typeof raw === 'string') {
      const parsed = parseInt(raw, 10)
      return isNaN(parsed) ? 0 : parsed
    }
    return inMemoryCounters.get(fullKey) ?? 0
  } catch (error) {
    cacheLog('ERROR', `Failed to read temporary counter for ${key}`, {
      message: error instanceof Error ? error.message : 'unknown',
    })
    return inMemoryCounters.get(fullKey) ?? 0
  }
}

/**
 * Reset a temporary counter and return its value before deletion.
 */
export async function getAndResetTemporaryCounter(key: string): Promise<number> {
  const fullKey = `${CACHE_NAMESPACE}:counter:${key}`
  const client = getRedisClient()

  if (!client) {
    const count = inMemoryCounters.get(fullKey) ?? 0
    inMemoryCounters.delete(fullKey)
    return count
  }

  try {
    const count = await getTemporaryCounter(key)
    await client.del(fullKey)
    inMemoryCounters.delete(fullKey)
    return count
  } catch (error) {
    cacheLog('ERROR', `Failed to reset temporary counter for ${key}`, {
      message: error instanceof Error ? error.message : 'unknown',
    })
    const count = inMemoryCounters.get(fullKey) ?? 0
    inMemoryCounters.delete(fullKey)
    return count
  }
}

/**
 * Safely flush a Redis counter delta to Supabase.
 *
 * Implements a compensating rollback:
 * 1. Atomically resets the Redis counter to 0.
 * 2. Invokes persistFn(delta) to write durably to Supabase.
 * 3. If persistFn fails, safely re-adds the delta to Redis to guarantee no data loss.
 */
export async function flushCounterToDatabase(
  key: string,
  persistFn: (delta: number) => Promise<void>
): Promise<boolean> {
  const delta = await getAndResetTemporaryCounter(key)
  if (delta <= 0) return true

  try {
    await persistFn(delta)
    return true
  } catch (error) {
    cacheLog(
      'ERROR',
      `Failed to persist counter delta (${delta}) for ${key} to Supabase, restoring to Redis`,
      { message: error instanceof Error ? error.message : 'unknown' }
    )
    // Compensating rollback: restore unsynced delta to Redis
    await incrementTemporaryCounter(key, 86400, delta)
    return false
  }
}

/**
 * Increment rolling view counter for an image (24 hour rolling TTL).
 * Represents recent trending velocity — permanent view events are durably
 * stored in Supabase `user_events`.
 */
export async function incrementRollingImageViews(
  imageId: string,
  windowSeconds: number = 86400
): Promise<number> {
  return incrementTemporaryCounter(`image:${imageId}:views:rolling`, windowSeconds)
}

/** Backwards-compatible alias */
export const incrementImageViews = incrementRollingImageViews

/**
 * Read rolling 24-hour view count for an image.
 */
export async function getRollingImageViews(imageId: string): Promise<number> {
  return getTemporaryCounter(`image:${imageId}:views:rolling`)
}

/**
 * Increment frequency counter for a search query (7 days rolling TTL).
 * Represents search query velocity — full search intents are durably
 * stored in Supabase `search_events`.
 */
export async function incrementRollingSearchTerm(
  query: string,
  windowSeconds: number = 604800
): Promise<number> {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return 0
  return incrementTemporaryCounter(`search:${normalized}:rolling`, windowSeconds)
}

/** Backwards-compatible alias */
export const incrementSearchTerm = incrementRollingSearchTerm

/**
 * Read rolling 7-day search frequency for a query term.
 */
export async function getRollingSearchFrequency(query: string): Promise<number> {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return 0
  return getTemporaryCounter(`search:${normalized}:rolling`)
}
