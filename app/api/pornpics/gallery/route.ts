import { NextResponse } from 'next/server';
import { getPornpicsGallery } from '@/lib/services/pornpics';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/**
 * GET /api/pornpics/gallery?url=<gallery_url>
 * or
 * GET /api/pornpics/gallery?slug=<gallery_slug>
 *
 * Extracts full gallery details, 1280px high-res images, thumbnails, models, tags, and stats.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const urlOrSlug = searchParams.get('url') || searchParams.get('slug');

  if (!urlOrSlug) {
    return NextResponse.json(
      { success: false, error: 'Missing "url" or "slug" query parameter' },
      { status: 400 }
    );
  }

  try {
    const gallery = await getPornpicsGallery(urlOrSlug);
    return NextResponse.json(
      {
        success: true,
        gallery,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1800',
        },
      }
    );
  } catch (error: any) {
    console.error('[/api/pornpics/gallery] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch gallery details',
      },
      { status: 500 }
    );
  }
}
