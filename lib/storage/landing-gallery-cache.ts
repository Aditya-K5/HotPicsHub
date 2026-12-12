import type { GalleryImage, SortOption } from '@/components/explore-app'

export const LANDING_GALLERY_STORAGE_KEY = 'hph_landing_gallery_data'

export interface StoredLandingGallery {
  seed?: string
  imageIds?: string[]
  images?: GalleryImage[]
  timestamp?: number
}

export function getStoredLandingGallery(): StoredLandingGallery | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(LANDING_GALLERY_STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredLandingGallery
  } catch {
    return null
  }
}

export function saveLandingGalleryToStorage(
  seed: string | undefined,
  images: GalleryImage[]
) {
  if (typeof window === 'undefined' || !images || images.length === 0) return
  try {
    sessionStorage.setItem(
      LANDING_GALLERY_STORAGE_KEY,
      JSON.stringify({
        seed,
        imageIds: images.map((img) => img.id),
        images,
        timestamp: Date.now(),
      })
    )
  } catch {
    try {
      sessionStorage.setItem(
        LANDING_GALLERY_STORAGE_KEY,
        JSON.stringify({
          seed,
          imageIds: images.map((img) => img.id),
          timestamp: Date.now(),
        })
      )
    } catch {}
  }
}

export function clearStoredLandingGallery() {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.removeItem(LANDING_GALLERY_STORAGE_KEY)
  } catch {}
}

export function getUrlSort(): SortOption {
  if (typeof window === 'undefined') return 'default'
  const s = new URLSearchParams(window.location.search).get('sort')?.toLowerCase()
  if (s === 'oldest') return 'oldest'
  if (s === 'most_viewed' || s === 'most-viewed' || s === 'views' || s === 'popular') return 'most_viewed'
  if (s === 'most_liked' || s === 'most-liked' || s === 'liked' || s === 'likes' || s === 'like') return 'most_liked'
  if (s === 'newest') return 'newest'
  return 'default'
}

export function getUrlQuery(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('q')?.trim() ?? ''
}

export function getUrlImageId(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('img')?.trim() ?? ''
}

function safeHistoryState(): Record<string, unknown> {
  return typeof window.history.state === 'object' && window.history.state !== null
    ? (window.history.state as Record<string, unknown>)
    : {}
}

export function pushSearchUrl(q: string) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (q) url.searchParams.set('q', q)
  else url.searchParams.delete('q')
  window.history.replaceState(safeHistoryState(), '', url.toString())
}

export function pushImageUrl(imgId: string | null) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (imgId) url.searchParams.set('img', imgId)
  else url.searchParams.delete('img')
  window.history.replaceState(safeHistoryState(), '', url.toString())
}

export function pushSortUrl(sort: SortOption) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (sort === 'default') url.searchParams.delete('sort')
  else url.searchParams.set('sort', sort)
  window.history.replaceState(safeHistoryState(), '', url.toString())
}
