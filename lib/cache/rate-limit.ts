import 'server-only'

import { CACHE_NAMESPACE } from './keys'
import { cacheLog } from './logger'
import { getRedisClient } from './redis'

export interface RateLimitOptions {
  limit: number
  windowSeconds: number
}

export interface RateLimitResult {
  success: boolean
  limit: number
  remaining: number
  resetInSeconds: number
}

/** In-memory fallback if Redis is disabled or temporarily unavailable */
const inMemoryRateWindows = new Map<string, number[]>()

function checkInMemoryRateLimit(
  identifier: string,
  options: RateLimitOptions
): RateLimitResult {
  const now = Date.now()
  const windowMs = options.windowSeconds * 1000
  const recent = (inMemoryRateWindows.get(identifier) ?? []).filter(
    (ts) => now - ts < windowMs
  )

  if (recent.length >= options.limit) {
    inMemoryRateWindows.set(identifier, recent)
    return {
      success: false,
      limit: options.limit,
      remaining: 0,
      resetInSeconds: options.windowSeconds,
    }
  }

  recent.push(now)
  inMemoryRateWindows.set(identifier, recent)

  // Bound memory footprint
  if (inMemoryRateWindows.size > 2_000) {
    for (const [id, timestamps] of inMemoryRateWindows) {
      if (timestamps.every((t) => now - t >= windowMs)) {
        inMemoryRateWindows.delete(id)
      }
    }
  }

  return {
    success: true,
    limit: options.limit,
    remaining: options.limit - recent.length,
    resetInSeconds: options.windowSeconds,
  }
}

/**
 * Distributed rate limiter powered by Upstash Redis with automatic in-memory fallback.
 *
 * Uses Redis atomic INCR and EXPIRE to enforce limits across all serverless instances.
 */
export async function checkRateLimit(
  identifier: string,
  options: RateLimitOptions
): Promise<RateLimitResult> {
  const client = getRedisClient()
  if (!client) {
    return checkInMemoryRateLimit(identifier, options)
  }

  const key = `${CACHE_NAMESPACE}:ratelimit:${identifier}`

  try {
    const current = await client.incr(key)
    if (current === 1) {
      await client.expire(key, options.windowSeconds)
    }

    const remaining = Math.max(0, options.limit - current)
    const success = current <= options.limit

    if (!success) {
      cacheLog('RATELIMIT', `Rate limit exceeded for ${identifier}`, {
        current,
        limit: options.limit,
      })
    }

    return {
      success,
      limit: options.limit,
      remaining,
      resetInSeconds: options.windowSeconds,
    }
  } catch (error) {
    cacheLog('ERROR', `Rate limit check failed for ${identifier}, falling back to memory`, {
      message: error instanceof Error ? error.message : 'unknown',
    })
    return checkInMemoryRateLimit(identifier, options)
  }
}
