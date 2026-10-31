import 'server-only'

/**
 * Security utilities for authentication, origin validation, and rate limiting.
 */

const ALLOWED_HOST_PATTERNS = [
  /^localhost(:\d+)?$/,
  /^127\.0\.0\.1(:\d+)?$/,
  /^hotpicshub\.online$/,
  /^www\.hotpicshub\.online$/,
  /^[a-zA-Z0-9_-]+\.vercel\.app$/,
]

/**
 * Extracts the true client IP safely from request headers, preventing
 * client spoofing via forged leftmost X-Forwarded-For headers.
 */
export function getClientIp(
  headerList: Headers | { get(name: string): string | null }
): string {
  // 1. x-real-ip is set directly by ingress proxies (Vercel, Nginx) and cannot be spoofed by clients
  const realIp = headerList.get('x-real-ip')?.trim()
  if (realIp) return realIp

  // 2. cf-connecting-ip is set by Cloudflare edge
  const cfIp = headerList.get('cf-connecting-ip')?.trim()
  if (cfIp) return cfIp

  // 3. For x-forwarded-for, reverse proxies append the client address to the end
  const xff = headerList.get('x-forwarded-for')
  if (xff) {
    const parts = xff
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
    if (parts.length > 0) {
      // Return the rightmost IP appended by the trusted infrastructure
      return parts[parts.length - 1]
    }
  }

  return 'unknown'
}

/**
 * Derives a strictly validated site origin to prevent Host Header Poisoning
 * in password reset, magic link, and signup confirmation emails.
 */
export function getTrustedSiteOrigin(
  headerList?: Headers | { get(name: string): string | null } | null
): string {
  // 1. Prefer explicit canonical site URL if configured
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      const url = new URL(process.env.NEXT_PUBLIC_SITE_URL)
      return url.origin
    } catch {
      return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
    }
  }

  // 2. Vercel system production domain
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }

  // 3. If reading from incoming request, strictly check host against allowlist
  if (headerList) {
    const rawHost = headerList.get('host')?.trim()
    if (rawHost) {
      const isAllowed = ALLOWED_HOST_PATTERNS.some((pattern) => pattern.test(rawHost))
      if (isAllowed) {
        const proto = headerList.get('x-forwarded-proto') || (rawHost.includes('localhost') ? 'http' : 'https')
        return `${proto}://${rawHost}`
      }
    }
  }

  // 4. Safe fallback
  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3000'
  }
  return 'https://www.hotpicshub.online'
}

/**
 * Validates that an incoming state-changing request (POST/PUT/DELETE)
 * originates from the same site to prevent CSRF.
 */
export function verifySameOrigin(request: Request): boolean {
  // Check Sec-Fetch-Site if provided by modern browsers
  const secFetchSite = request.headers.get('sec-fetch-site')
  if (secFetchSite === 'cross-site') {
    return false
  }

  const origin = request.headers.get('origin')
  const host = request.headers.get('host')

  if (!origin) {
    // If no origin header, check Referer
    const referer = request.headers.get('referer')
    if (referer && host) {
      try {
        return new URL(referer).host === host
      } catch {
        return false
      }
    }
    return true
  }

  if (origin && host) {
    try {
      return new URL(origin).host === host
    } catch {
      return false
    }
  }

  return true
}
