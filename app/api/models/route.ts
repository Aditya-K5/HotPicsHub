import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getModelsWithCounts } from '@/lib/data/public-gallery'

/**
 * GET /api/models
 * Returns all models with image counts for the public models page.
 *
 * Caching: the list is identical for every visitor (published image counts
 * only), so it is mirrored in Redis for 10 minutes — invalidated by the
 * `models` tag on any model mutation — and cached at the CDN for 60s.
 */
export async function GET() {
  try {
    const models = await getModelsWithCounts()
    return jsonPublic({ models }, HTTP_CACHE.models)
  } catch (error) {
    console.error('[/api/models] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load models' },
      { status: 500 }
    )
  }
}