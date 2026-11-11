/**
 * Pure shared helpers used by Service Worker, Side Panel, and unit tests.
 */

export const DEFAULT_LOCALHOST_URL = 'http://localhost:3000'

export const DEFAULT_SETTINGS = {
  localhostUrl: DEFAULT_LOCALHOST_URL,
  defaultEntityType: 'model',
  autoMatchEntity: true,
  autoExtractHashtags: true,
  syncAvatar: true,
  syncBio: true,
  overwriteAvatar: false,
  overwriteBio: false,
  isPublished: true,
  skipDuplicates: true,
  includeVideoCovers: false,
  autoSelectOnScan: false,
  titleTemplateMode: 'model-caption', // 'model-caption' | 'clean-caption' | 'entity-numbered' | 'custom' | 'empty'
  customTitleTemplate: '{model} (@{username}) - {caption}',
  uploadConcurrency: 2,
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

/**
 * Normalizes a user-configured localhost/127.0.0.1 base URL.
 */
export function normalizeLocalhostUrl(raw) {
  const input = String(raw || '').trim()
  if (!input) return DEFAULT_LOCALHOST_URL
  const withScheme = /^https?:\/\//i.test(input) ? input : `http://${input}`
  try {
    const parsed = new URL(withScheme)
    return `${parsed.protocol}//${parsed.host}`.replace(/\/+$/g, '')
  } catch {
    return DEFAULT_LOCALHOST_URL
  }
}

export function normalizeHandle(input) {
  if (!input) return ''
  let raw = String(input).trim()
  if (!raw) return ''

  if (/instagram\.com\//i.test(raw)) {
    try {
      const normalizedUrl = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
      const parsed = new URL(normalizedUrl)
      const segments = parsed.pathname.split('/').map((s) => s.trim()).filter(Boolean)
      const candidate = segments[0]?.toLowerCase() || ''
      if (!candidate || RESERVED_IG_ROUTES.has(candidate)) return ''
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

export function generateEntitySlug(name) {
  return String(name || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s._-]/g, '')
    .replace(/[._\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function normalizeTagName(raw) {
  return String(raw || '')
    .replace(/^#+/, '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 64)
}

export function extractHashtags(caption) {
  if (!caption) return []
  const matches = String(caption).match(/#([A-Za-z0-9_]{2,48})/g) || []
  const out = []
  const seen = new Set()
  for (const raw of matches) {
    const cleaned = normalizeTagName(raw)
    if (cleaned && !seen.has(cleaned)) {
      seen.add(cleaned)
      out.push(cleaned)
    }
  }
  return out
}

export function stripHashtagsFromCaption(caption) {
  return String(caption || '')
    .replace(/#[A-Za-z0-9_]+/g, ' ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function truncateAtWord(text, maxLength = 90) {
  const clean = String(text || '').trim()
  if (clean.length <= maxLength) return clean
  const sliced = clean.slice(0, maxLength)
  const lastSpace = sliced.lastIndexOf(' ')
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).trim()
}

/**
 * Matches an Instagram profile against localhost entities using the exact
 * priority order as the backend sync service.
 */
export function findSmartEntityMatch(entities, profile) {
  if (!Array.isArray(entities) || entities.length === 0 || !profile) return null

  const handle = normalizeHandle(profile.username)
  const fullName = String(profile.fullName || '').trim()
  const cleanName = fullName.toLowerCase()
  const nameSlug = fullName ? generateEntitySlug(fullName) : ''
  const handleSlug = handle ? generateEntitySlug(handle) : ''

  if (handle) {
    const handleNeedle = `@${handle}`
    const urlNeedle = `instagram.com/${handle}`
    for (const entity of entities) {
      const desc = String(entity.description || '').toLowerCase()
      if (desc && (desc.includes(handleNeedle) || desc.includes(urlNeedle))) {
        return { entity, reason: 'handle-in-bio' }
      }
    }
  }

  if (nameSlug) {
    const byNameSlug = entities.find((e) => String(e.slug || '').toLowerCase() === nameSlug)
    if (byNameSlug) return { entity: byNameSlug, reason: 'exact-slug' }
  }

  if (cleanName) {
    const byName = entities.find((e) => String(e.name || '').trim().toLowerCase() === cleanName)
    if (byName) return { entity: byName, reason: 'exact-name' }
  }

  if (handleSlug) {
    const byHandle = entities.find(
      (e) =>
        String(e.slug || '').toLowerCase() === handleSlug ||
        String(e.name || '').trim().toLowerCase() === handle ||
        String(e.name || '').trim().toLowerCase() === handleSlug
    )
    if (byHandle) return { entity: byHandle, reason: 'username-slug' }
  }

  return null
}

/**
 * Computes clean title, SEO altText, description, and tagNames for an Instagram photo item.
 * @param {{
 *   item?: Record<string, any> | null,
 *   entityName?: string,
 *   username?: string,
 *   templateMode?: string,
 *   customTemplate?: string,
 *   autoExtractHashtags?: boolean,
 *   baseTagNames?: string[],
 * }} params
 */
export function buildPhotoMetadata({
  item,
  entityName = '',
  username = '',
  templateMode = 'model-caption',
  customTemplate = '{model} (@{username}) - {caption}',
  autoExtractHashtags = true,
  baseTagNames = [],
}) {
  const effectiveHandle = normalizeHandle(item?.ownerUsername || username)
  const effectiveEntity =
    String(entityName || '').trim() ||
    String(item?.ownerFullName || '').trim() ||
    (effectiveHandle ? `@${effectiveHandle}` : '')

  const rawCaption = String(item?.caption || '').trim()
  const cleanCaption = truncateAtWord(stripHashtagsFromCaption(rawCaption), 88)
  const shortcode = String(item?.shortcode || 'post')
  const slideTotal = Number(item?.slideCount || 1)
  const slideIdx = Number(item?.slideIndex || 0)
  const slideLabel = slideTotal > 1 ? ` [${slideIdx + 1}/${slideTotal}]` : ''

  let title = ''
  if (item?.customTitle !== undefined && item?.customTitle !== null && item.customTitle !== '') {
    title = String(item.customTitle).trim()
  } else {
    switch (templateMode) {
      case 'clean-caption':
        title = cleanCaption
          ? `${cleanCaption}${slideLabel}`
          : effectiveEntity
            ? `${effectiveEntity}${slideLabel}`
            : ''
        break
      case 'entity-numbered':
        title = `${effectiveEntity || 'Instagram'} — ${shortcode}${slideLabel}`
        break
      case 'custom':
        title = String(customTemplate || '{model} - {caption}')
          .replace(/\{model\}/gi, effectiveEntity)
          .replace(/\{username\}/gi, effectiveHandle ? `@${effectiveHandle}` : '')
          .replace(/\{caption\}/gi, cleanCaption)
          .replace(/\{shortcode\}/gi, shortcode)
          .replace(/\{index\}/gi, String(slideIdx + 1))
          .replace(/\s+/g, ' ')
          .replace(/^\s*[-—|]\s*|\s*[-—|]\s*$/g, '')
          .trim()
        break
      case 'empty':
        title = ''
        break
      case 'model-caption':
      default:
        if (effectiveEntity && cleanCaption) {
          title = `${effectiveEntity} — ${cleanCaption}${slideLabel}`
        } else if (effectiveEntity) {
          title = `${effectiveEntity} (${shortcode})${slideLabel}`
        } else {
          title = cleanCaption || shortcode
        }
        break
    }
  }

  let altText = String(item?.customAltText || '').trim()
  if (!altText) {
    const baseDesc = cleanCaption || (effectiveEntity ? `Photo by ${effectiveEntity}` : 'Instagram photo')
    const handlePart = effectiveHandle ? ` (@${effectiveHandle})` : ''
    altText = effectiveEntity
      ? `${effectiveEntity}${handlePart} — ${cleanCaption || `Instagram photo${slideLabel}`}`
      : baseDesc
    altText = truncateAtWord(altText, 160)
  }

  const captionTags = autoExtractHashtags ? extractHashtags(rawCaption) : []
  const customItemTags = Array.isArray(item?.customTagNames) ? item.customTagNames : []
  const mergedTagNames = []
  const seenTags = new Set()
  for (const t of [...baseTagNames, ...captionTags, ...customItemTags]) {
    const clean = normalizeTagName(t)
    if (clean && !seenTags.has(clean)) {
      seenTags.add(clean)
      mergedTagNames.push(clean)
    }
  }

  return {
    title,
    altText,
    description: rawCaption || (effectiveHandle ? `Synced from @${effectiveHandle} on Instagram` : ''),
    tagNames: mergedTagNames,
  }
}
