import { NextResponse } from 'next/server';
import { getPornpicsGallery, parsePornpicsGalleryHtml } from '@/lib/services/pornpics';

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

/**
 * POST /api/pornpics/gallery
 * Body: { html: string, url?: string }
 *
 * Parses raw gallery page HTML directly with zero outbound network calls.
 * Works 100% on Vercel even when cloud datacenter IPs are blocked by Cloudflare/Pornpics.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { html, url = 'https://www.pornpics.com/' } = body || {};

    if (!html || typeof html !== 'string' || html.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'HTML source content is required in the request body' },
        { status: 400 }
      );
    }

    const gallery = parsePornpicsGalleryHtml(html, url);
    if (!gallery || gallery.images.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Could not find gallery photos in the pasted HTML. Please make sure you copied the full page source (Ctrl+U) of a Pornpics gallery page.',
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      gallery,
    });
  } catch (error: any) {
    console.error('[/api/pornpics/gallery POST] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to parse gallery HTML source',
      },
      { status: 500 }
    );
  }
}
