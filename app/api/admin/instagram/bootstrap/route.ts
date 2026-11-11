import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { getInstagramBootstrapData } from '@/lib/services/instagram-sync'

export const dynamic = 'force-dynamic'

/**
 * GET /api/admin/instagram/bootstrap
 * Returns existing entities (models, celebrities, creators), taxonomy
 * (categories, tags), and already-imported Instagram keys for extension sync.
 */
export async function GET() {
  try {
    const user = await getAdminUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: Sign in as admin on HotPicsHub first.' },
        { status: 401 }
      )
    }

    const payload = await getInstagramBootstrapData({
      id: user.id,
      email: user.email ?? null,
    })

    return NextResponse.json(payload)
  } catch (err: unknown) {
    console.error('[/api/admin/instagram/bootstrap] Error:', err)
    const message = err instanceof Error ? err.message : 'Failed to load Instagram sync bootstrap data'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
