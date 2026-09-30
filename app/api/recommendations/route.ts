import { jsonNoStore } from '@/lib/cache/http'

/**
 * GET /api/recommendations
 * Recommendation system removed: returns empty list.
 */
export async function GET() {
  return jsonNoStore({ images: [], nextCursor: null, hasMore: false })
}

