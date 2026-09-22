// ---------------------------------------------------------------------------
// Cache observability (implementation plan, phase 19).
//
// Verbosity is controlled by an environment variable:
//
//   CACHE_LOGGING=on     → log all events (HIT, MISS, SET, etc.)
//   CACHE_LOGGING=off    → silence verbose logs (used in test runners)
//   (unset)              → verbose logs in development, silent in production
//
// CRITICAL:
// 'ERROR' events are NEVER silenced in production. If Redis is unreachable,
// the error is always written to stderr (console.error) and recorded in the
// health telemetry so APMs, Vercel Log Drains, and monitoring services
// immediately detect the degradation while requests gracefully fall back.
//
// Never log secrets: no auth tokens, no cookies and no Redis credentials are
// ever passed to these helpers. Search terms are user input, so the search
// namespace is redacted by `maskKeyForLog()` before it reaches the log.
// ---------------------------------------------------------------------------

export type CacheLogEvent =
  | 'HIT'
  | 'MISS'
  | 'SET'
  | 'SKIP'
  | 'INVALIDATE'
  | 'ERROR'
  | 'DISABLED'
  | 'RATELIMIT'

export type CacheLogMeta = Record<string, string | number | boolean | undefined>

export interface RedisHealthTelemetry {
  status: 'healthy' | 'degraded' | 'disabled'
  consecutiveFailures: number
  totalFailures: number
  lastError: {
    message: string
    timestamp: number
    meta?: CacheLogMeta
  } | null
  lastSuccess: number | null
}

const health: RedisHealthTelemetry = {
  status: 'healthy',
  consecutiveFailures: 0,
  totalFailures: 0,
  lastError: null,
  lastSuccess: null,
}

type ErrorListener = (error: { message: string; timestamp: number; meta?: CacheLogMeta }) => void
const errorListeners = new Set<ErrorListener>()

/**
 * Register a listener for Redis failures. Useful for forwarding incidents
 * to external monitoring tools (e.g. Sentry, Datadog, Slack webhooks).
 */
export function onRedisError(listener: ErrorListener): () => void {
  errorListeners.add(listener)
  return () => errorListeners.delete(listener)
}

function notifyErrorListeners(message: string, meta?: CacheLogMeta) {
  const payload = { message, timestamp: Date.now(), meta }
  for (const listener of errorListeners) {
    try {
      listener(payload)
    } catch (err) {
      console.error('[CACHE] Error listener threw:', err)
    }
  }
}

export function recordHealthSuccess(): void {
  health.status = 'healthy'
  health.consecutiveFailures = 0
  health.lastSuccess = Date.now()
}

export function recordHealthFailure(message: string, meta?: CacheLogMeta): void {
  health.status = 'degraded'
  health.consecutiveFailures += 1
  health.totalFailures += 1
  health.lastError = {
    message,
    timestamp: Date.now(),
    meta,
  }
}

/**
 * Read current Redis health & outage telemetry.
 */
export function getRedisHealth(): RedisHealthTelemetry {
  return { ...health }
}

/**
 * Reset health metrics (primarily for test teardown).
 */
export function resetRedisHealthForTesting(): void {
  health.status = 'healthy'
  health.consecutiveFailures = 0
  health.totalFailures = 0
  health.lastError = null
  health.lastSuccess = null
}

function isExplicitlyDisabled(): boolean {
  const raw = (process.env.CACHE_LOGGING ?? '').trim().toLowerCase()
  return raw === 'off' || raw === 'false' || raw === '0'
}

function resolveVerboseLoggingEnabled(): boolean {
  const raw = (process.env.CACHE_LOGGING ?? '').trim().toLowerCase()
  if (raw === 'on' || raw === 'true' || raw === '1') return true
  if (raw === 'off' || raw === 'false' || raw === '0') return false
  return process.env.NODE_ENV !== 'production'
}

export function isCacheLoggingEnabled(): boolean {
  return resolveVerboseLoggingEnabled()
}

/**
 * Redis keys are safe to log because they only contain public identifiers
 * (slugs, ids, hashes) — with one exception: the search-suggestion namespace
 * embeds the raw user query. Redact that segment.
 */
export function maskKeyForLog(key: string): string {
  const marker = ':suggestions:'
  const index = key.lastIndexOf(marker)
  if (index === -1) return key
  return `${key.slice(0, index + marker.length)}<redacted>`
}

export function cacheLog(
  event: CacheLogEvent,
  message: string,
  meta?: CacheLogMeta
): void {
  let suffix = ''
  if (meta) {
    const parts = Object.entries(meta)
      .filter(([, value]) => value !== undefined)
      .map(([name, value]) => `${name}=${String(value)}`)
    if (parts.length > 0) suffix = ` ${parts.join(' ')}`
  }

  // 1. Errors: NEVER silently ignore, even in production.
  if (event === 'ERROR') {
    recordHealthFailure(message, meta)
    notifyErrorListeners(message, meta)

    // In unit test runs with CACHE_LOGGING=off, suppress stderr output to keep test logs readable
    if (!isExplicitlyDisabled()) {
      console.error(`[CACHE ERROR] ${message}${suffix} — degrading to Supabase database fallback`)
    }
    return
  }

  // 2. Normal events: obey verbose logging rules
  if (isExplicitlyDisabled() || !resolveVerboseLoggingEnabled()) return

  // eslint-disable-next-line no-console -- cache observability is intentional
  console.log(`[CACHE] ${event} ${message}${suffix}`)
}