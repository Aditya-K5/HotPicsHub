export type ParsedRedgifs = {
  id: string
  embedUrl: string
  watchUrl: string
}

const REDGIFS_HOSTS = new Set([
  'redgifs.com',
  'www.redgifs.com',
  'v3.redgifs.com',
  'gifdeliverynetwork.com',
  'www.gifdeliverynetwork.com',
])

/**
 * Parse a RedGIFs watch/iframe URL and return a sanitized embed + watch URL.
 * Supports:
 *   - https://www.redgifs.com/watch/<id>
 *   - https://redgifs.com/ifr/<id>
 *   - https://v3.redgifs.com/watch/<id>
 */
export function parseRedgifsUrl(rawUrl: string | null | undefined): ParsedRedgifs | null {
  if (!rawUrl) return null
  const trimmed = rawUrl.trim()
  if (!trimmed) return null

  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const parsed = new URL(withProto)
    const host = parsed.hostname.toLowerCase()
    if (!REDGIFS_HOSTS.has(host)) return null

    const segments = parsed.pathname.split('/').filter(Boolean)
    if (segments.length === 0) return null

    let rawId = ''
    if ((segments[0] === 'watch' || segments[0] === 'ifr') && segments[1]) {
      rawId = segments[1]
    } else if (host.includes('gifdeliverynetwork.com') && segments[0]) {
      rawId = segments[0]
    } else if (segments.length === 1) {
      rawId = segments[0]
    }

    // Strip any file extension or invalid characters; RedGIFs IDs are alphanumeric/underscore/hyphen
    const cleanId = rawId.replace(/\.[a-z0-9]+$/i, '').trim()
    if (!cleanId || !/^[a-zA-Z0-9_-]{3,80}$/.test(cleanId)) {
      return null
    }

    return {
      id: cleanId,
      embedUrl: `https://www.redgifs.com/ifr/${cleanId}`,
      watchUrl: `https://www.redgifs.com/watch/${cleanId}`,
    }
  } catch {
    return null
  }
}
