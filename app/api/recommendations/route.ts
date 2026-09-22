import { createClient } from '@/lib/supabase/server'
import { jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'
import {
  fetchTrendingImages,
  normalizeCursor,
  rankUserFeed,
} from '@/lib/recommendation/personalized-feed'

/** Page size when `limit` is absent */
const DEFAULT_LIMIT = 30
/** Hard cap so one caller cannot ask for the whole catalog */
const MAX_LIMIT = 60
/** Page size for the unexpected-error fallback */
const FALLBACK_LIMIT = 30

/**
 * GET /api/recommendations?cursor=<image_id>&limit=<n>
 *
 * JSON surface of the recommendation engine. The ranking itself lives in
 * `lib/recommendation/personalized-feed.ts` and is shared with the home feed's
 * server component, which folds the same ranking into the HTML before first
 * paint (Step 2).
 *
 * Contract (unchanged):
 *   - keyset (cursor) pagination — the cursor is the last image id of the
 *     previous page, guaranteeing no duplicates across pages
 *   - authenticated users with engagement history get a ranked, diversified,
 *     trending-padded page
 *   - anonymous and cold-start users get trending (`hasMore: false`)
 *   - the response is `private, no-store` — personalized, never cached
 */
export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const url = new URL(request.url)
    const limit = Math.min(
      Math.max(
        1,
        parseInt(url.searchParams.get('limit') ?? String(DEFAULT_LIMIT), 10) ||
          DEFAULT_LIMIT
      ),
      MAX_LIMIT
    )
    const cursor = normalizeCursor(url.searchParams.get('cursor'))

    // ── Anonymous user → trending fallback ───────────────────────────
    if (!user) {
      return trendingResponse(limit)
    }

    const page = await rankUserFeed(user.id, {
      limit,
      cursor,
      padWithTrending: true,
      logImpressions: true,
    })

    // Cold-start user or rank failure → trending, exactly as before.
    if (!page) {
      return trendingResponse(limit)
    }

    // Personalised output: never cached anywhere
    return jsonNoStore({
      images: page.images,
      nextCursor: page.nextCursor,
      hasMore: page.hasMore,
    })
  } catch (err: any) {
    console.error('[/api/recommendations] unexpected error:', err)
    return trendingResponse(FALLBACK_LIMIT)
  }
}

/** Trending fallback — identical payload shape, no keyset pagination. */
async function trendingResponse(limit: number): Promise<NextResponse> {
  const images = await fetchTrendingImages(limit)
  return jsonNoStore({ images, nextCursor: null, hasMore: false })
}


