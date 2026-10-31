import { NextResponse } from 'next/server'
import { syncPornhubRankings } from '@/lib/services/pornhub-rank-sync'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import crypto from 'node:crypto'

export const maxDuration = 60 // Allow up to 60s for Vercel serverless execution
export const dynamic = 'force-dynamic'

function safeCompare(a: string, b: string): boolean {
  if (!a || !b) return false
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

/**
 * Verify if request is authorized to trigger the weekly Pornhub sync.
 * Authorized by:
 * 1. Authorization: Bearer <CRON_SECRET> (Vercel Cron standard)
 * 2. URL query param: ?secret=<CRON_SECRET> (with timing-safe comparison)
 * 3. Authenticated Supabase Admin user session
 * 4. Local development environment (if no CRON_SECRET configured yet)
 */
async function isAuthorized(request: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET

  // 1. Check Bearer token
  const authHeader = request.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim()
    if (cronSecret && safeCompare(token, cronSecret)) return true
  }

  // 2. Check query parameter
  const { searchParams } = new URL(request.url)
  const querySecret = searchParams.get('secret')
  if (cronSecret && querySecret && safeCompare(querySecret, cronSecret)) {
    return true
  }

  // 3. Allow in local development if no CRON_SECRET is set
  if (process.env.NODE_ENV === 'development' && !cronSecret) {
    return true
  }

  // 4. Check admin session
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return isUserAdmin(user)
  } catch {
    return false
  }
}

export async function GET(request: Request) {
  const authorized = await isAuthorized(request)
  if (!authorized) {
    return NextResponse.json(
      { error: 'Unauthorized. Provide valid Bearer token or ?secret= query param.' },
      { status: 401 }
    )
  }

  const { searchParams } = new URL(request.url)
  const forceBenchmark = searchParams.get('benchmark') === 'true'

  try {
    const result = await syncPornhubRankings({
      forceBenchmark,
      timeoutMs: 12000,
    })

    return NextResponse.json({
      success: true,
      message: 'Pornhub performer rankings synchronized successfully.',
      source: result.source,
      modelsUpdated: result.matchedCount,
      totalModels: result.totalDbModels,
      timestamp: result.timestamp,
      performers: result.updatedModels.map((m) => ({
        name: m.name,
        rank: m.rank,
        views: m.views,
        slug: m.slug,
      })),
    })
  } catch (error: any) {
    console.error('[/api/cron/sync-pornhub-ranks] Error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error during sync',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  return GET(request)
}
