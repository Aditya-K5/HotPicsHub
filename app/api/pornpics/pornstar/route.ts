import { NextResponse } from 'next/server';
import { getPornpicsPornstar } from '@/lib/services/pornpics';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/**
 * GET /api/pornpics/pornstar?slug=<slug_or_name>&limit=20&offset=0
 *
 * Retrieves pornstar information and all galleries featuring them.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slugOrName = searchParams.get('slug') || searchParams.get('name');
  const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '20', 10) || 20, 1), 60);
  const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10) || 0, 0);

  if (!slugOrName) {
    return NextResponse.json(
      { success: false, error: 'Missing "slug" or "name" query parameter' },
      { status: 400 }
    );
  }

  try {
    const pornstar = await getPornpicsPornstar(slugOrName, { limit, offset });
    return NextResponse.json(
      {
        success: true,
        pornstar,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1800',
        },
      }
    );
  } catch (error: any) {
    console.error('[/api/pornpics/pornstar] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch pornstar profile',
      },
      { status: 500 }
    );
  }
}
