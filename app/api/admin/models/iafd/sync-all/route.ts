import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { syncAllIafdModels } from '@/lib/services/iafd-service'
import { revalidatePath } from 'next/cache'

export const dynamic = 'force-dynamic'
export const maxDuration = 300 // Allow extended duration for batch scraping

export async function POST(request: Request) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 })
  }

  let forceAll = false
  try {
    const body = await request.json().catch(() => ({}))
    if (body && body.forceAll === true) {
      forceAll = true
    }
  } catch {
    // Body is optional
  }

  try {
    const result = await syncAllIafdModels({ forceAll })

    // Revalidate paths so cached server components show updated bios immediately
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
      message: `IAFD sync complete: ${result.updatedCount} updated, ${result.skippedCount} up to date.`,
      totalModels: result.totalModels,
      updatedCount: result.updatedCount,
      skippedCount: result.skippedCount,
      failedCount: result.failedCount,
      updatedModels: result.updatedModels,
      timestamp: result.timestamp,
    })
  } catch (error: any) {
    console.error('[/api/admin/models/iafd/sync-all] Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred while syncing IAFD data',
      },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  return POST(request)
}

