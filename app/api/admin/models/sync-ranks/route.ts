import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { syncPornhubRankings } from '@/lib/services/pornhub-rank-sync'
import { revalidatePath } from 'next/cache'

export const dynamic = 'force-dynamic'
export const maxDuration = 60 // Allow up to 60s for external scraping / proxy pacing

export async function POST(request: Request) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 })
  }

  let forceBenchmark = false
  try {
    const body = await request.json().catch(() => ({}))
    if (body && body.forceBenchmark === true) {
      forceBenchmark = true
    }
  } catch {
    // Body optional
  }

  try {
    const result = await syncPornhubRankings({
      forceBenchmark,
      timeoutMs: 12000,
    })

    // Revalidate paths so cached Server Components immediately show updated rankings
    try {
      revalidatePath('/pornstar')
      revalidatePath('/models')
      revalidatePath('/admin/models')
      revalidatePath('/admin/pornstars')
      revalidatePath('/admin')
    } catch (revalidateError) {
      console.warn('Path revalidation warning:', revalidateError)
    }

    return NextResponse.json({
      success: true,
      message: `Pornstar rankings synced successfully (${result.matchedCount} updated).`,
      source: result.source,
      modelsUpdated: result.matchedCount,
      totalModels: result.totalDbModels,
      timestamp: result.timestamp,
      performers: result.updatedModels,
    })
  } catch (error: any) {
    console.error('[/api/admin/models/sync-ranks] Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred while syncing rankings',
      },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  return POST(request)
}
