import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { syncInstagramEntity } from '@/lib/services/instagram-sync'
import type { SyncEntityType } from '@/lib/services/instagram-sync-utils'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

const VALID_ENTITY_TYPES = new Set<SyncEntityType>(['model', 'celebrity', 'creator'])

function parseBool(value: unknown, fallback = false): boolean {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase()
    if (normalized === 'true' || normalized === '1') return true
    if (normalized === 'false' || normalized === '0') return false
  }
  return fallback
}

/**
 * POST /api/admin/instagram/sync-entity
 * Matches, creates, or updates a Model, Celebrity, or Creator from an
 * Instagram profile (name, slug, IG bio + @handle link, and avatar File).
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
    let rawEntityType = 'model'
    let entityId: string | null = null
    let name: string | null = null
    let slug: string | null = null
    let username: string | null = null
    let bio: string | null = null
    let matchExisting = true
    let updateName = false
    let overwriteBio = false
    let overwriteAvatar = false
    let avatarFile: File | null = null

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      rawEntityType = String(formData.get('entityType') || 'model').trim().toLowerCase()
      entityId = (formData.get('entityId') as string | null)?.trim() || null
      name = (formData.get('name') as string | null)?.trim() || null
      slug = (formData.get('slug') as string | null)?.trim() || null
      username = (formData.get('username') as string | null)?.trim() || null
      bio = (formData.get('bio') as string | null) ?? null
      matchExisting = parseBool(formData.get('matchExisting'), true)
      updateName = parseBool(formData.get('updateName'), false)
      overwriteBio = parseBool(formData.get('overwriteBio'), false)
      overwriteAvatar = parseBool(formData.get('overwriteAvatar'), false)
      const maybeFile = formData.get('avatar') ?? formData.get('thumbnail')
      if (maybeFile && typeof maybeFile !== 'string') {
        avatarFile = maybeFile
      }
    } else {
      const rawText = await request.text()
      const body = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : {}
      rawEntityType = String(body.entityType || 'model').trim().toLowerCase()
      entityId = typeof body.entityId === 'string' ? body.entityId.trim() || null : null
      name = typeof body.name === 'string' ? body.name.trim() || null : null
      slug = typeof body.slug === 'string' ? body.slug.trim() || null : null
      username = typeof body.username === 'string' ? body.username.trim() || null : null
      bio = typeof body.bio === 'string' ? body.bio : null
      matchExisting = parseBool(body.matchExisting, true)
      updateName = parseBool(body.updateName, false)
      overwriteBio = parseBool(body.overwriteBio, false)
      overwriteAvatar = parseBool(body.overwriteAvatar, false)
    }

    if (!VALID_ENTITY_TYPES.has(rawEntityType as SyncEntityType)) {
      return NextResponse.json(
        { error: 'entityType must be model, celebrity, or creator' },
        { status: 400 }
      )
    }

    const result = await syncInstagramEntity({
      entityType: rawEntityType as SyncEntityType,
      entityId,
      name,
      slug,
      username,
      bio,
      matchExisting,
      updateName,
      overwriteBio,
      overwriteAvatar,
      avatarFile,
    })

    return NextResponse.json(
      { success: true, ...result },
      { status: result.action === 'created' ? 201 : 200 }
    )
  } catch (err: unknown) {
    console.error('[/api/admin/instagram/sync-entity] Error:', err)
    const message = err instanceof Error ? err.message : 'Entity sync failed'
    const status = /not found/i.test(message)
      ? 404
      : /already exists/i.test(message)
        ? 409
        : /required|unsupported|must be/i.test(message)
          ? 400
          : 500
    return NextResponse.json({ error: message }, { status })
  }
}
