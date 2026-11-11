import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { ensureInstagramCategory } from '@/lib/services/instagram-sync'

export const dynamic = 'force-dynamic'

/**
 * POST /api/admin/instagram/categories
 * Quick-creates or matches an existing category from the extension UI.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: Admin session required.' },
        { status: 401 }
      )
    }

    const contentType = (request.headers.get('content-type') || '').toLowerCase()
    let name = ''
    let isTopCategory = false

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      name = String(formData.get('name') || '').trim()
      isTopCategory = String(formData.get('isTopCategory') || '') === 'true'
    } else {
      const rawText = await request.text()
      const body = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {}
      name = typeof body.name === 'string' ? body.name.trim() : ''
      isTopCategory = body.isTopCategory === true
    }

    if (!name) {
      return NextResponse.json({ error: 'Category name is required' }, { status: 400 })
    }

    const result = await ensureInstagramCategory({ name, isTopCategory })
    return NextResponse.json(
      { success: true, ...result },
      { status: result.created ? 201 : 200 }
    )
  } catch (err: unknown) {
    console.error('[/api/admin/instagram/categories] Error:', err)
    const message = err instanceof Error ? err.message : 'Failed to create category'
    const status = /required|must include/i.test(message) ? 400 : 500
    return NextResponse.json({ error: message }, { status })
  }
}
