import { normalizeSearchTerm } from '@/lib/normalize'

// ---------------------------------------------------------------------------
// Centralized React Query Keys (Phase 2).
//
// Consistent query keys ensure browser-side deduplication, deterministic
// caching, and precise invalidation across all components.
// ---------------------------------------------------------------------------

export type ImageFilters = {
  page?: number
  limit?: number
  category?: string | null
  q?: string | null
}

function stableFilterKey(filters?: ImageFilters): string {
  if (!filters) return ''
  const entries: [string, string][] = []
  if (filters.page !== undefined && filters.page !== null) {
    entries.push(['page', String(filters.page)])
  }
  if (filters.limit !== undefined && filters.limit !== null) {
    entries.push(['limit', String(filters.limit)])
  }
  if (filters.category) {
    entries.push(['category', filters.category.trim()])
  }
  if (filters.q) {
    const norm = normalizeSearchTerm(filters.q)
    if (norm) entries.push(['q', norm])
  }
  return entries
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('&')
}

export const queryKeys = {
  images: (filters?: ImageFilters) => ['images', stableFilterKey(filters)] as const,
  models: () => ['models'] as const,
  model: (slug: string) => ['model', slug.toLowerCase().trim()] as const,
  modelImages: (slug: string, page: number, limit: number) =>
    ['model', slug.toLowerCase().trim(), 'images', { page, limit }] as const,
  categories: () => ['categories'] as const,
  category: (slug: string, filters?: ImageFilters) =>
    ['category', slug.toLowerCase().trim(), stableFilterKey(filters)] as const,
  relatedImages: (imageId: string, limit = 48, scope = 'anonymous') =>
    ['related-images', scope, imageId, limit] as const,
  searchSuggestions: (query: string) =>
    ['search-suggestions', normalizeSearchTerm(query)] as const,
  recommendations: (limit = 12, scope = 'anonymous') =>
    ['recommendations', scope, limit] as const,
} as const
