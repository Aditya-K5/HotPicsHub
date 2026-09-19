// ---------------------------------------------------------------------------
// Cache observability (implementation plan, phase 19).
//
// Verbosity is controlled by an environment variable so production traffic can
// stay quiet without a code change:
//
//   CACHE_LOGGING=on     → always log
//   CACHE_LOGGING=off    → never log
//   (unset)              → log in development, silent in production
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

export type CacheLogMeta = Record<string, string | number | boolean | undefined>

function resolveLoggingEnabled(): boolean {
  const raw = (process.env.CACHE_LOGGING ?? '').trim().toLowerCase()
  if (raw === 'on' || raw === 'true' || raw === '1') return true
  if (raw === 'off' || raw === 'false' || raw === '0') return false
  return process.env.NODE_ENV !== 'production'
}

export function isCacheLoggingEnabled(): boolean {
  return resolveLoggingEnabled()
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
  if (!resolveLoggingEnabled()) return

  let suffix = ''
  if (meta) {
    const parts = Object.entries(meta)
      .filter(([, value]) => value !== undefined)
      .map(([name, value]) => `${name}=${String(value)}`)
    if (parts.length > 0) suffix = ` ${parts.join(' ')}`
  }

  // eslint-disable-next-line no-console -- cache observability is intentional
  console.log(`[CACHE] ${event} ${message}${suffix}`)
}