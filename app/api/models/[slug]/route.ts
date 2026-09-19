import { jsonNoStore, jsonPublic } from '@/lib/cache/http'
import { HTTP_CACHE } from '@/lib/cache/policy'
import { getModelDetail, getModelImagesPage } from '@/lib/data/public-gallery'

/**
 * GET /api/models/[slug]?page=1&limit=24
 * Returns model info and paginated images for the individual model page.
 *
 * Caching: model metadata (10 min) and its paginated image pages (60 s) are
 * cached under `model:<slug>` tags, so editing or deleting the model drops both
 * immediately. The payload contains no user-specific data, so the response is
 * cacheable at the CDN; `page` / `limit` are part of the cache key.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const { searchParams } = new URL(request.url)

    // Guard against NaN / out-of-range values from malformed query params
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '24', 10) || 24))

    const model = await getModelDetail(slug)
    if (!model) {
      return jsonNoStore({ error: 'Model not found' }, { status: 404 })
    }

    const result = await getModelImagesPage(slug, model.id, page, limit)

    return jsonPublic(
      { model, images: result.images, pagination: result.pagination },
      HTTP_CACHE.modelDetail
    )
  } catch (error) {
    console.error('[/api/models/[slug]] error:', error)
    return jsonNoStore(
      { error: error instanceof Error ? error.message : 'Failed to load model' },
      { status: 500 }
    )
  }
}