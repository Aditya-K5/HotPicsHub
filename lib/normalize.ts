// ---------------------------------------------------------------------------
// Shared search-term normalization.
//
// Used by BOTH the browser (React Query cache keys) and the server (Redis cache
// keys) so that " Pink Hair ", "pink hair" and "PINK  HAIR" all resolve to the
// same cache entry. This module must stay free of Node built-ins because it is
// imported from client components.
// ---------------------------------------------------------------------------

/** Trim, collapse repeated whitespace and lowercase a user search term. */
export function normalizeSearchTerm(term: string | null | undefined): string {
  return (term ?? '').replace(/\s+/g, ' ').trim().toLowerCase()
}