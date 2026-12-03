const SESSION_VIEWED_KEY = 'hph_viewed_images_v1'
const memoryViewed = new Set<string>()
let pendingTimer: ReturnType<typeof setTimeout> | null = null

function readSessionViewed(): Set<string> {
  if (typeof window === 'undefined') return memoryViewed
  try {
    const raw = sessionStorage.getItem(SESSION_VIEWED_KEY)
    if (!raw) return memoryViewed
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      for (const id of parsed) {
        if (typeof id === 'string') memoryViewed.add(id)
      }
    }
  } catch {}
  return memoryViewed
}

function markSessionViewed(imageId: string) {
  memoryViewed.add(imageId)
  if (typeof window === 'undefined') return
  try {
    // Cap stored list at 500 recent IDs so sessionStorage stays tiny
    const arr = Array.from(memoryViewed).slice(-500)
    sessionStorage.setItem(SESSION_VIEWED_KEY, JSON.stringify(arr))
  } catch {}
}

/**
 * Debounce + dedupe image view increments per browser session.
 * Cancels rapidly skipped images (< 600ms dwell) and prevents repeat writes
 * for the same imageId during a session, reducing Supabase Postgres & WAL log volume.
 */
export function scheduleImageViewCount(
  imageId: string | null | undefined,
  incrementFn: (id: string) => Promise<unknown>,
  delayMs = 600
) {
  if (!imageId) return
  if (pendingTimer) {
    clearTimeout(pendingTimer)
    pendingTimer = null
  }
  const viewed = readSessionViewed()
  if (viewed.has(imageId)) return

  pendingTimer = setTimeout(() => {
    pendingTimer = null
    const freshViewed = readSessionViewed()
    if (freshViewed.has(imageId)) return
    markSessionViewed(imageId)
    void Promise.resolve(incrementFn(imageId)).catch(() => {})
  }, delayMs)
}
