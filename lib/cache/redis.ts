import 'server-only'

import { Redis } from '@upstash/redis'
import { cacheLog } from './logger'
import type { CacheStoreClient } from './store'

// ---------------------------------------------------------------------------
// Server-only Upstash Redis client (phases 6, 7, 18).
//
// `server-only` makes the bundler fail loudly if this module is ever reached
// from a client component, which is the strongest guarantee that the Redis
// credentials can never end up in the browser bundle.
//
// Credentials come from server environment variables only:
//
//   UPSTASH_REDIS_REST_URL
//   UPSTASH_REDIS_REST_TOKEN
//
// There is deliberately no NEXT_PUBLIC_ variant. When either variable is
// missing the cache is simply disabled and every caller falls back to Supabase.
// ---------------------------------------------------------------------------

let resolved: (CacheStoreClient & { expire?: (key: string, seconds: number) => Promise<unknown> }) | null | undefined

/**
 * Resolves Upstash Redis credentials.
 *
 * Canonical configuration:
 *   - UPSTASH_REDIS_REST_URL
 *   - UPSTASH_REDIS_REST_TOKEN
 *
 * Fallback detection (only if canonical variables are not provided):
 *   - Vercel Marketplace defaults: UPSTASH_KV_REST_API_URL / UPSTASH_KV_REST_API_TOKEN
 *   - Vercel KV aliases: KV_REST_API_URL / KV_REST_API_TOKEN
 */
export function getRedisCredentials(): {
  url: string
  token: string
  source: 'canonical' | 'vercel-marketplace' | 'vercel-kv'
} | null {
  // 1. Canonical configuration (Standard Upstash convention)
  const canonicalUrl = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const canonicalToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (canonicalUrl && canonicalToken) {
    return { url: canonicalUrl, token: canonicalToken, source: 'canonical' }
  }

  // 2. Fallback: Vercel Integration Marketplace Upstash default names
  const vercelMarketplaceUrl = process.env.UPSTASH_KV_REST_API_URL?.trim()
  const vercelMarketplaceToken = process.env.UPSTASH_KV_REST_API_TOKEN?.trim()
  if (vercelMarketplaceUrl && vercelMarketplaceToken) {
    return {
      url: vercelMarketplaceUrl,
      token: vercelMarketplaceToken,
      source: 'vercel-marketplace',
    }
  }

  // 3. Fallback: Vercel KV standard aliases
  const kvUrl = process.env.KV_REST_API_URL?.trim()
  const kvToken = process.env.KV_REST_API_TOKEN?.trim()
  if (kvUrl && kvToken) {
    return { url: kvUrl, token: kvToken, source: 'vercel-kv' }
  }

  return null
}

function resolveClient(): CacheStoreClient | null {
  const credentials = getRedisCredentials()

  if (!credentials) {
    cacheLog(
      'DISABLED',
      'Upstash Redis environment variables are not set — serving from Supabase directly'
    )
    return null
  }

  try {
    return new Redis({
      url: credentials.url,
      token: credentials.token,
      cache: 'default',
      // Values are stored as JSON envelopes; deserialisation is required for
      // the cache to round-trip objects.
      automaticDeserialization: true,
      // Keep retries low so a slow Redis can never dominate request latency.
      retry: { retries: 1, backoff: () => 50 },
    })
  } catch (error) {
    cacheLog('ERROR', 'Failed to initialise the Upstash Redis client', {
      message: error instanceof Error ? error.message : 'unknown',
    })
    return null
  }
}

/**
 * The shared Redis client, or null when the cache is not configured.
 * Resolved once per server instance.
 */
export function getRedisClient(): CacheStoreClient | null {
  if (resolved === undefined) resolved = resolveClient()
  return resolved
}

/**
 * Direct Redis accessor for features requiring native Upstash Redis commands
 * (e.g. counters, rate-limiting, pipeline, raw operations).
 */
export function getRedis(): Redis | null {
  return (getRedisClient() as Redis) ?? null
}

/**
 * Proxy helper enabling direct `redis.get(...)` style access with lazy initialization.
 */
export const redis = new Proxy({} as Redis, {
  get(_target, prop) {
    const client = getRedisClient()
    if (!client) {
      throw new Error(
        '[Upstash Redis] Client is not configured. Please set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.'
      )
    }
    const val = (client as any)[prop]
    return typeof val === 'function' ? val.bind(client) : val
  },
})

export function isRedisConfigured(): boolean {
  return getRedisCredentials() !== null
}