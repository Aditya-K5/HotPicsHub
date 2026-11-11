import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { importInstagramPhoto } from '@/lib/services/instagram-sync'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

function parseTagNamesField(values: FormDataEntryValue[]): string[] {
  const result: string[] = []
  for (const val of values) {
    if (typeof val !== 'string') continue
    const trimmed = val.trim()
    if (!trimmed) continue
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed)
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            if (typeof item === 'string' && item.trim()) result.push(item.trim())
          }
          continue
        }
      } catch {
        // Fall through to comma splitting
      }
    }
    for (const part of trimmed.split(',')) {
      const cleaned = part.trim()
      if (cleaned) result.push(cleaned)
    }
  }
  return result
}

/**
 * POST /api/admin/instagram/import-photo
 * Accepts multipart/form-data containing the browser-fetched Instagram image
 * binary plus model/celebrity/creator/category/tags/SEO metadata.
 */
export async function POST(request: Request) {
  try {
    const user = await getAdminUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: Sign in as admin on localhost first.' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get('file')
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Image file is required' }, { status: 400 })
    }

    const igKey = (formData.get('igKey') as string | null)?.trim() || null
    const title = (formData.get('title') as string | null) ?? ''
    const altText = (formData.get('altText') as string | null) ?? ''
    const description = (formData.get('description') as string | null) ?? ''
    const categoryId = (formData.get('categoryId') as string | null)?.trim() || null
    const modelId = (formData.get('modelId') as string | null)?.trim() || null
    const celebrityId = (formData.get('celebrityId') as string | null)?.trim() || null
    const creatorId = (formData.get('creatorId') as string | null)?.trim() || null
    const isPublished = (formData.get('isPublished') as string | null) !== 'false'
    const skipDuplicates = (formData.get('skipDuplicates') as string | null) !== 'false'

    const tagIds = Array.from(
      new Set(
        formData
          .getAll('tags')
          .filter((v): v is string => typeof v === 'string')
          .map((s) => s.trim())
          .filter(Boolean)
      )
    )
    const tagNames = parseTagNamesField(formData.getAll('tagNames'))

    const result = await importInstagramPhoto({
      userId: user.id,
      file,
      igKey,
      title,
      altText,
      description,
      categoryId,
      modelId,
      celebrityId,
      creatorId,
      tagIds,
      tagNames,
      isPublished,
      skipDuplicates,
    })

    return NextResponse.json(result, { status: result.duplicate ? 200 : 201 })
  } catch (err: unknown) {
    console.error('[/api/admin/instagram/import-photo] Error:', err)
    const message = err instanceof Error ? err.message : 'Failed to import Instagram photo'
    const status = /required|unsupported|exceeds|no longer exists/i.test(message)
      ? 400
      : /storage error/i.test(message)
        ? 502
        : 500
    return NextResponse.json({ error: message }, { status })
  }
}
