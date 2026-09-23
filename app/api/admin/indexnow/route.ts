import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isUserAdmin } from '@/lib/auth-admin'
import {
  submitAllSiteUrlsToIndexNow,
  submitUrlsToIndexNow,
  INDEXNOW_KEY,
  getIndexNowHost,
  getIndexNowKeyLocation,
} from '@/lib/seo/indexnow'

/**
 * Admin API route for IndexNow instant indexing (Bing, Yandex, Seznam, Naver).
 *
 * GET: Returns status, configured key info, and host details.
 * POST: Submits either specific URLs or all site URLs across categories,
 * models, tags, photos, and static pages to Bing & IndexNow engines.
 *
 * Authorized by:
 * 1. Active Supabase Admin session, OR
 * 2. Authorization header matching INDEXNOW_KEY (Bearer <key>).
 */
async function authorizeRequest(request: Request): Promise<boolean> {
  // Check Bearer token auth
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim()
    if (token === INDEXNOW_KEY) {
      return true
    }
  }

  // Check Supabase admin session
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
  const isAuthorized = await authorizeRequest(request)
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const host = getIndexNowHost()
  const keyLocation = getIndexNowKeyLocation()

  return NextResponse.json({
    status: 'configured',
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    endpoint: 'https://api.indexnow.org/indexnow',
    searchEngines: ['Bing', 'Yandex', 'Seznam.cz', 'Naver'],
  })
}

export async function POST(request: Request) {
  const isAuthorized = await authorizeRequest(request)
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: any = null
    try {
      body = await request.json()
    } catch {
      // Body can be empty for full site submission
    }

    if (body?.urls && Array.isArray(body.urls) && body.urls.length > 0) {
      const result = await submitUrlsToIndexNow(body.urls)
      return NextResponse.json(result, { status: result.success ? 200 : 200 })
    }

    // Submit all live site URLs
    const report = await submitAllSiteUrlsToIndexNow()
    return NextResponse.json(report, { status: 200 })
  } catch (error: any) {
    console.error('[IndexNow Route] Error:', error)
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to process IndexNow submission' },
      { status: 500 }
    )
  }
}
