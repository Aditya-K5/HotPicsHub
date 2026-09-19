import { NextResponse } from 'next/server'

import {
  buildPublicCacheControl,
  PRIVATE_NO_STORE,
  type HttpCachePolicy,
} from './policy'

// ---------------------------------------------------------------------------
// HTTP response caching helpers (phases 4, 5).
//
// Vercel's CDN caches a function response when it is a GET, carries no
// `Authorization` header, does not `Set-Cookie`, has no `private` / `no-cache` /
// `no-store` directive and does not `Vary` on a high-cardinality header such as
// `Cookie`. Every public endpoint below therefore produces a response that is
// byte-identical for anonymous and authenticated callers — user-specific
// endpoints must use `jsonPrivate`/`withNoStore` instead.
// ---------------------------------------------------------------------------

function withHeaders(init: ResponseInit | undefined, extra: Record<string, string>): Headers {
  const headers = new Headers(init?.headers)
  for (const [name, value] of Object.entries(extra)) headers.set(name, value)
  return headers
}

/** Public GET endpoint whose payload is identical for every visitor. */
export function jsonPublic<T>(
  body: T,
  policy: HttpCachePolicy,
  init: ResponseInit = {}
): NextResponse {
  return NextResponse.json(body, {
    ...init,
    headers: withHeaders(init, { 'Cache-Control': buildPublicCacheControl(policy) }),
  })
}

/**
 * Anything that depends on identity, session, favorites or admin rights.
 * `private, no-store` keeps it out of the CDN and out of the browser cache.
 */
export function jsonPrivate<T>(body: T, init: ResponseInit = {}): NextResponse {
  return NextResponse.json(body, {
    ...init,
    headers: withHeaders(init, { 'Cache-Control': PRIVATE_NO_STORE }),
  })
}

/** Error / mutation responses: never cacheable. */
export function jsonNoStore<T>(body: T, init: ResponseInit = {}): NextResponse {
  return jsonPrivate(body, init)
}

/** Stamp `private, no-store` onto an already-built response. */
export function withNoStore(response: NextResponse): NextResponse {
  response.headers.set('Cache-Control', PRIVATE_NO_STORE)
  return response
}

/** Stamp a public cache policy onto an already-built response. */
export function withPublicCache(
  response: NextResponse,
  policy: HttpCachePolicy
): NextResponse {
  response.headers.set('Cache-Control', buildPublicCacheControl(policy))
  return response
}