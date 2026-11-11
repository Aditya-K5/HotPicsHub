/**
 * Pure normalization, matching, and deduplication utilities shared between the
 * Instagram localhost sync service and unit tests.
 */

export type SyncEntityType = 'model' | 'celebrity' | 'creator'

export interface SyncEntitySummary {
  id: string
  name: string
  slug: string
  description?: string | null
  thumbnail_url?: string | null
  seo_title?: string | null
  seo_description?: string | null
}

const RESERVED_IG_ROUTES = new Set([
  'p',
  'reel',
  'reels',
  'stories',
  'explore',
  'tv',
  'direct',
  'accounts',
  'about',
  'developer',
  'legal',
  'privacy',
  'terms',
])

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
])

/**
 * Extracts a normalized lowercase Instagram handle (without `@`) from a raw
 * handle, `@handle`, or full `instagram.com/<handle>` profile URL.
 */
export function normalizeInstagramHandle(input: string | null | undefined): string {
  if (!input) return ''
  let raw = input.trim()
  if (!raw) return ''

  if (/instagram\.com\//i.test(raw)) {
    try {
      const normalizedUrl = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
      const parsed = new URL(normalizedUrl)
      const segments = parsed.pathname
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean)
      const candidate = segments[0]?.toLowerCase() ?? ''
      if (!candidate || RESERVED_IG_ROUTES.has(candidate)) {
        return ''
      }
      raw = candidate
    } catch {
      return ''
    }
  }

  const cleaned = raw
    .replace(/^@+/, '')
    .split(/[/?#\s]/)[0]
    .toLowerCase()
    .replace(/[^a-z0-9._]/g, '')

  if (!cleaned || RESERVED_IG_ROUTES.has(cleaned)) return ''
  return cleaned.slice(0, 64)
}

/**
 * Generates an ASCII kebab-case slug matching `/api/admin/models`.
 */
export function generateEntitySlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s._-]/g, '')
    .replace(/[._\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function normalizeTagName(raw: string): string {
  return raw
    .replace(/^#+/, '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 64)
}

export function generateTagSlug(name: string): string {
  const normalized = normalizeTagName(name)
  return normalized.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
}

export function normalizeCategorySlug(name: string): string {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

/**
 * Sanitizes an Instagram item deduplication key (e.g. `ig_C9Abc123_0`) so it
 * can safely be used as a Cloudinary `public_id` segment.
 */
export function sanitizeIgKey(raw: string | null | undefined): string | null {
  if (!raw) return null
  let cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')

  if (!cleaned) return null
  if (!cleaned.startsWith('ig_')) {
    cleaned = `ig_${cleaned}`
  }
  if (cleaned.length < 5) return null
  return cleaned.slice(0, 110)
}

/**
 * Extracts the canonical `ig_<shortcode>_<slide>` key from a Cloudinary
 * `cloudinary_public_id` such as `Home/Girls/Instagram/model-slug/ig_C9Abc_0`.
 */
export function extractIgKeyFromPublicId(publicId: string | null | undefined): string | null {
  if (!publicId) return null
  const trimmed = publicId.trim()
  if (!trimmed) return null
  const lastSegment = trimmed.split('/').pop() || ''
  if (!lastSegment.startsWith('ig_')) return null
  const canonical = lastSegment.replace(/__re_\d+$/, '')
  return canonical.startsWith('ig_') && canonical.length >= 5 ? canonical : null
}

/**
 * Validates and infers allowed image MIME types using declared MIME plus file
 * magic bytes (in case CDN/browser Blobs omit `type` or send `image/jpg`).
 */
export function resolveAllowedImageMime(
  bytes: Uint8Array,
  declaredMime?: string | null
): string | null {
  const normalized = (declaredMime || '').trim().toLowerCase().split(';')[0]
  const mapped = normalized === 'image/jpg' ? 'image/jpeg' : normalized
  if (ALLOWED_IMAGE_MIME_TYPES.has(mapped)) {
    return mapped
  }

  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg'
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png'
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 && // R
    bytes[1] === 0x49 && // I
    bytes[2] === 0x46 && // F
    bytes[3] === 0x46 && // F
    bytes[8] === 0x57 && // W
    bytes[9] === 0x45 && // E
    bytes[10] === 0x42 && // B
    bytes[11] === 0x50 // P
  ) {
    return 'image/webp'
  }
  if (bytes.length >= 12 && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) {
    const brand = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11])
    if (brand === 'avif' || brand === 'avis' || brand === 'mif1') {
      return 'image/avif'
    }
  }

  return null
}

/**
 * Builds profile description compatible with `parseDescription()` in
 * `lib/utils/parse-profile-description.ts`, embedding a `Social:` line so
 * Instagram handle & profile link show cleanly in the Links card.
 */
export function buildInstagramEntityDescription(params: {
  bio?: string | null
  username?: string | null
  fullName?: string | null
  existingDescription?: string | null
  overwriteBio?: boolean
}): string | null {
  const handle = normalizeInstagramHandle(params.username)
  const cleanBio = (params.bio || '').replace(/\r\n/g, '\n').trim()
  const existing = (params.existingDescription || '').replace(/\r\n/g, '\n').trim()
  const socialLine = handle
    ? `Social: @${handle} (https://www.instagram.com/${handle}/)`
    : ''

  if (!existing || params.overwriteBio) {
    const bodyText =
      cleanBio ||
      (params.fullName || handle
        ? `Official photo gallery and profile for ${params.fullName || '@' + handle}.`
        : '')
    const parts = [bodyText, socialLine].filter(Boolean)
    return parts.length > 0 ? parts.join('\n\n') : null
  }

  const lowerExisting = existing.toLowerCase()
  const hasHandleAlready =
    Boolean(handle) &&
    (lowerExisting.includes(`@${handle}`) || lowerExisting.includes(`instagram.com/${handle}`))

  const chunks: string[] = [existing]

  // If the existing description contains only stat lines and no real prose bio, prepend IG bio
  const hasProseBio = existing
    .split('\n')
    .some((line) => line.trim() && !/^[A-Za-z\s_-]{1,35}:/.test(line.trim()))

  if (!hasProseBio && cleanBio) {
    chunks.unshift(cleanBio)
  }

  if (socialLine && !hasHandleAlready) {
    chunks.push(socialLine)
  }

  const merged = chunks.filter(Boolean).join('\n\n').trim()
  return merged || null
}

/**
 * Builds a deterministic, safe Cloudinary folder path scoped under Instagram imports.
 */
export function buildCloudinaryInstagramFolder(
  baseUploadFolder: string,
  entitySlug?: string | null
): string {
  const base = (baseUploadFolder || 'Home/Girls').replace(/\/+$/g, '')
  const safeSlug = (entitySlug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64)
  return `${base}/Instagram/${safeSlug || 'general'}`
}

export interface EntityMatchResult<T extends SyncEntitySummary> {
  entity: T
  reason: 'handle-in-bio' | 'exact-slug' | 'exact-name' | 'username-slug'
}

/**
 * Smartly matches an Instagram profile (`username` + `fullName`) against
 * existing HotPicsHub entities (`models`, `celebrities`, `creators`).
 */
export function smartMatchEntity<T extends SyncEntitySummary>(params: {
  entities: T[]
  username?: string | null
  fullName?: string | null
}): EntityMatchResult<T> | null {
  const { entities } = params
  if (!entities || entities.length === 0) return null

  const handle = normalizeInstagramHandle(params.username)
  const cleanName = (params.fullName || '').trim().toLowerCase()
  const nameSlug = params.fullName ? generateEntitySlug(params.fullName) : ''
  const handleSlug = handle ? generateEntitySlug(handle) : ''

  // 1. Strongest signal: `@handle` or `instagram.com/<handle>` already recorded in description
  if (handle) {
    const handleNeedle = `@${handle}`
    const urlNeedle = `instagram.com/${handle}`
    for (const entity of entities) {
      const desc = (entity.description || '').toLowerCase()
      if (desc && (desc.includes(handleNeedle) || desc.includes(urlNeedle))) {
        return { entity, reason: 'handle-in-bio' }
      }
    }
  }

  // 2. Exact slug match for fullName
  if (nameSlug) {
    const byNameSlug = entities.find((e) => e.slug.toLowerCase() === nameSlug)
    if (byNameSlug) return { entity: byNameSlug, reason: 'exact-slug' }
  }

  // 3. Exact case-insensitive name match
  if (cleanName) {
    const byExactName = entities.find((e) => e.name.trim().toLowerCase() === cleanName)
    if (byExactName) return { entity: byExactName, reason: 'exact-name' }
  }

  // 4. Exact slug / name match against Instagram username
  if (handleSlug) {
    const byHandleSlug = entities.find(
      (e) =>
        e.slug.toLowerCase() === handleSlug ||
        e.name.trim().toLowerCase() === handle ||
        e.name.trim().toLowerCase() === handleSlug
    )
    if (byHandleSlug) return { entity: byHandleSlug, reason: 'username-slug' }
  }

  return null
}

/**
 * Extracts normalized `#hashtags` from an Instagram caption.
 */
export function extractHashtagsFromCaption(caption: string | null | undefined): string[] {
  if (!caption) return []
  const matches = caption.match(/#([A-Za-z0-9_]{2,48})/g) || []
  const result: string[] = []
  const seen = new Set<string>()
  for (const raw of matches) {
    const cleaned = normalizeTagName(raw).replace(/_/g, ' ')
    const slug = generateTagSlug(cleaned)
    if (cleaned && slug && !seen.has(slug)) {
      seen.add(slug)
      result.push(cleaned)
    }
  }
  return result
}
