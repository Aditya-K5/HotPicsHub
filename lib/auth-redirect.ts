/**
 * Validates and sanitizes internal redirect URLs to prevent open redirect vulnerabilities.
 * Ensures destinations strictly resolve to relative paths and prevents protocol-relative
 * or backslash-based URL confusion (e.g., `/\evil.com`, `//evil.com`, etc.).
 */
export function sanitizeRedirectUrl(url?: string | null): string {
  if (!url || typeof url !== 'string') return '/'
  const trimmed = url.trim()

  // Must begin with a single slash, not double slashes, and must not contain backslashes
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/'
  }

  try {
    const parsed = new URL(trimmed, 'http://localhost')
    if (parsed.origin !== 'http://localhost' || parsed.username || parsed.password) {
      return '/'
    }
    return parsed.pathname + parsed.search + parsed.hash
  } catch {
    return '/'
  }
}
