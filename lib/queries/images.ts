'use client'

import { useQuery } from '@tanstack/react-query'
import { normalizeSearchTerm } from '@/lib/normalize'
import { queryKeys, type ImageFilters } from './keys'

export interface PublicGalleryImage {
  id: string
  title: string
  description: string | null
  image_url: string
  cloudinary_public_id: string | null
  width: number | null
  height: number | null
  category: string
  category_slug?: string
  model_id: string | null
  model_name: string | null
  model_slug: string | null
  ratio: string
  favorites_count: number
  created_at: string
}

export interface PublicImagesResponse {
  images: PublicGalleryImage[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

async function fetchImages(
  filters: ImageFilters = {},
  signal?: AbortSignal
): Promise<PublicImagesResponse> {
  const params = new URLSearchParams()
  if (filters.page) params.set('page', String(filters.page))
  if (filters.limit) params.set('limit', String(filters.limit))
  if (filters.category) params.set('category', filters.category)
  if (filters.q) params.set('q', normalizeSearchTerm(filters.q))

  const res = await fetch(`/api/images?${params.toString()}`, { signal })
  if (!res.ok) throw new Error(`Images fetch failed: ${res.status}`)
  return res.json()
}

/**
 * Public Image Queries (Phase 3).
 *
 * Shorter client cache because new images can be uploaded:
 * - staleTime: 60 seconds
 * - gcTime: 15 minutes
 */
export function useImages(filters: ImageFilters = {}, enabled = true) {
  return useQuery({
    queryKey: queryKeys.images(filters),
    queryFn: ({ signal }) => fetchImages(filters, signal),
    enabled,
    staleTime: 60 * 1000,
    gcTime: 15 * 60 * 1000,
  })
}

/**
 * Image Search Query Hook.
 */
export function useSearchImages(query: string, page = 1, limit = 100) {
  const normalized = normalizeSearchTerm(query)
  const filters: ImageFilters = { q: normalized, page, limit }

  return useQuery({
    queryKey: queryKeys.images(filters),
    queryFn: ({ signal }) => fetchImages(filters, signal),
    enabled: normalized.length > 0,
    staleTime: 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}
