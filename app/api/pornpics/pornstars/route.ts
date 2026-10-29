import { NextResponse } from 'next/server';
import { getPornpicsPornstarsList } from '@/lib/services/pornpics';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/**
 * GET /api/pornpics/pornstars?page=1
 *
 * Retrieves the popular pornstars directory from https://www.pornpics.com/pornstars/
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(parseInt(searchParams.get('page') || '1', 10) || 1, 1);

  try {
    const data = await getPornpicsPornstarsList(page);
    return NextResponse.json(
      {
        success: true,
        page,
        count: data.pornstars.length,
        hasMore: data.hasMore,
        pornstars: data.pornstars,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1800',
        },
      }
    );
  } catch (error: any) {
    console.error('[/api/pornpics/pornstars] error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch pornstars list',
      },
      { status: 500 }
    );
  }
}

