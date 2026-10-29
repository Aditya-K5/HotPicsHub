import { NextResponse } from 'next/server';
import { searchPornpics } from '@/lib/services/pornpics';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/**
 * GET /api/pornpics/search?q=<query>&limit=20&offset=0
 *
 * Searches Pornpics galleries and returns structured metadata.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') ?? '';
  const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '60', 10) || 60, 1), 100);
  const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10) || 0, 0);

  if (!query.trim()) {
    return NextResponse.json({ success: true, count: 0, results: [] });
  }

  try {
    const results = await searchPornpics(query, { limit, offset });
    return NextResponse.json(
      {
        success: true,
        query,
        count: results.length,
        limit,
        offset,
        results,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        },
      }
    );
  } catch (error: any) {
    console.error('[/api/pornpics/search] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to search Pornpics',
      },
      { status: 500 }
    );
  }
}
