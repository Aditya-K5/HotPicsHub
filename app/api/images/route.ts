import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getImageBrowsePage, getSearchImagePage } from '@/lib/data/public-gallery'

/**
 * Public images API.
 *
 * GET /api/images?q=<query>&page=<n>&limit=<n>&category=<slug>
 *
 * Caching
 * -------
 * The response depends only on the query parameters — never on the caller's
 * identity, session, favorites or permissions — so it is safe to serve from a
 * shared cache:
 *
 *   * Redis mirrors the Supabase result for 60s and is invalidated by the admin
 *     mutations (`images` tag, plus the category/model tags involved).
 *   * Vercel's CDN keeps the JSON for 30s and revalidates in the background.
 *   * The request is answered with a cookie-less anon client, so the response
 *     cannot vary by user and cannot set cookies.
 *
 * Tags are internal search metadata managed from the admin dashboard. They are
 * intentionally excluded from this API's response — the `q` search matches
 * against hidden tags server-side (via the image_tags join), but the tag data
 * itself never leaves the database.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  // Guard against NaN / out-of-range values from malformed query params
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20))
  const categorySlug = searchParams.get('category')
  const rawQuery = searchParams.get('q') ?? ''

  try {
    // Normalise: collapse whitespace, strip PostgREST/LIKE special chars.
    // Both branches share the same cached accessors, so a search and a browse
    // request can never disagree about pagination or ordering.
    const payload = rawQuery.trim()
      ? await getSearchImagePage({ page, limit, categorySlug, query: rawQuery })
      : await getImageBrowsePage({ page, limit, categorySlug })

    return jsonPublic(payload, HTTP_CACHE.images)
  } catch (error) {
    console.error('[/api/images] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load images' },
      { status: 500 }
    )
  }
}