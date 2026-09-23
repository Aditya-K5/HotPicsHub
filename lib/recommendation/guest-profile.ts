// Lightweight, privacy-preserving personalization for signed-out visitors.
// It stores only content ids/labels and aggregate affinities in this browser;
// no IP address, fingerprint, or server-side anonymous identity is created.

export interface GuestProfile {
  categories: Record<string, number>
  models: Record<string, number>
  seen: string[]
  interactions: number
  updatedAt: number
}

export interface GuestImage {
  id: string
  category?: string
  category_slug?: string
  model_name?: string
  model_slug?: string
}

export type GuestSignal = 'view' | 'favorite' | 'download' | 'search_click'

const STORAGE_KEY = 'hotpicshub:recommendation-profile:v1'
const LEGACY_STORAGE_KEY = 'goonerhub:recommendation-profile:v1'
const MAX_SEEN = 200
const SIGNAL_WEIGHT: Record<GuestSignal, number> = {
  view: 0.1,
  search_click: 0.35,
  favorite: 1,
  download: 0.8,
}

function emptyProfile(): GuestProfile {
  return { categories: {}, models: {}, seen: [], interactions: 0, updatedAt: Date.now() }
}

function contentKey(slug: string | undefined, name: string | undefined): string | null {
  const value = (slug || name || '').trim().toLowerCase()
  return value || null
}

function decayMap(values: Record<string, number>, factor: number): Record<string, number> {
  return Object.fromEntries(
    Object.entries(values)
      .map(([key, value]) => [key, value * factor] as const)
      .filter(([, value]) => value >= 0.01)
  )
}

export function readGuestProfile(): GuestProfile {
  if (typeof window === 'undefined') return emptyProfile()
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    const parsed = JSON.parse(raw ?? '') as Partial<GuestProfile>
    if (!parsed || typeof parsed !== 'object') return emptyProfile()
    return {
      categories: parsed.categories && typeof parsed.categories === 'object' ? parsed.categories : {},
      models: parsed.models && typeof parsed.models === 'object' ? parsed.models : {},
      seen: Array.isArray(parsed.seen) ? parsed.seen.filter((id): id is string => typeof id === 'string').slice(0, MAX_SEEN) : [],
      interactions: Number.isFinite(parsed.interactions) ? Math.max(0, parsed.interactions!) : 0,
      updatedAt: Number.isFinite(parsed.updatedAt) ? parsed.updatedAt! : Date.now(),
    }
  } catch {
    return emptyProfile()
  }
}

export function recordGuestInteraction(
  image: GuestImage,
  signal: GuestSignal,
  profile: GuestProfile = readGuestProfile()
): GuestProfile {
  const now = Date.now()
  const days = Math.max(0, (now - profile.updatedAt) / 86_400_000)
  // Gentle decay retains durable tastes while letting a new session react.
  const decay = Math.pow(0.98, days)
  const next: GuestProfile = {
    categories: decayMap(profile.categories, decay),
    models: decayMap(profile.models, decay),
    seen: [image.id, ...profile.seen.filter((id) => id !== image.id)].slice(0, MAX_SEEN),
    interactions: profile.interactions + 1,
    updatedAt: now,
  }
  const weight = SIGNAL_WEIGHT[signal]
  const category = contentKey(image.category_slug, image.category)
  const model = contentKey(image.model_slug, image.model_name)
  if (category) next.categories[category] = (next.categories[category] ?? 0) + weight
  if (model) next.models[model] = (next.models[model] ?? 0) + weight

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage can be disabled or full. In-memory state still adapts this view.
  }
  return next
}

/** Re-rank the existing public feed without hiding or duplicating any item. */
export function personalizeGuestFeed<T extends GuestImage>(
  images: T[],
  profile: GuestProfile
): T[] {
  if (profile.interactions < 2 || images.length < 2) return images
  const seen = new Set(profile.seen)
  const scored = images.map((image, index) => {
    const category = contentKey(image.category_slug, image.category)
    const model = contentKey(image.model_slug, image.model_name)
    const affinity =
      (category ? profile.categories[category] ?? 0 : 0) * 0.45 +
      (model ? profile.models[model] ?? 0 : 0) * 0.55
    return { image, index, affinity, score: affinity - (seen.has(image.id) ? 0.35 : 0) }
  })

  const relevant = scored
    .filter((item) => item.affinity > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
  const exploration = scored.filter((item) => item.affinity === 0)
  const ordered = [...relevant]

  // One discovery item after each four relevant items prevents a closed loop.
  let insertIndex = 4
  for (const item of exploration) {
    if (insertIndex <= ordered.length) {
      ordered.splice(insertIndex, 0, item)
      insertIndex += 5
    } else {
      ordered.push(item)
    }
  }

  return ordered.map((item) => item.image)
}
