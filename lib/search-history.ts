// ---------------------------------------------------------------------------
// Local search history (anonymous visitors — no account to attach events to).
// Most-recent-first, case-insensitive dedupe, capped at MAX entries so the
// dropdown can always reveal older queries as newer ones are removed.
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'gh:search-history'
export const SEARCH_HISTORY_MAX = 20
export const SEARCH_HISTORY_VISIBLE = 8

export function readLocalSearchHistory(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (q): q is string => typeof q === 'string' && q.trim().length > 0
    )
  } catch {
    return []
  }
}

export function addLocalSearchHistory(term: string): string[] {
  const trimmed = term.replace(/\s+/g, ' ').trim()
  if (!trimmed) return readLocalSearchHistory()
  const next = [
    trimmed,
    ...readLocalSearchHistory().filter(
      (q) => q.toLowerCase() !== trimmed.toLowerCase()
    ),
  ].slice(0, SEARCH_HISTORY_MAX)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage full / disabled — history is best-effort
  }
  return next
}

export function removeLocalSearchHistory(term: string): string[] {
  const next = readLocalSearchHistory().filter((q) => q !== term)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore — nothing to recover
  }
  return next
}