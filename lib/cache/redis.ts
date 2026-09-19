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

let resolved: CacheStoreClient | null | undefined

function resolveClient(): CacheStoreClient | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()

  if (!url || !token) {
    cacheLog(
      'DISABLED',
      'UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not set — serving from Supabase directly'
    )
    return null
  }

  try {
    return new Redis({
      url,
      token,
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

export function isRedisConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL?.trim() &&
      process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  )
}