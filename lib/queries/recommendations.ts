'use client'

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from './keys'

export interface RecommendedImage {
  id: string
  title: string
  category: string
  category_slug?: string
  model_name?: string
  model_slug?: string
  celebrity_name?: string
  celebrity_slug?: string
  creator_name?: string
  creator_slug?: string
  src: string
  ratio: string
  width?: number
  height?: number
  favorites_count: number
  is_recommended?: boolean
}

async function fetchRecommendations(limit = 12): Promise<RecommendedImage[]> {
  const res = await fetch(`/api/recommendations?limit=${limit}`)
  if (!res.ok) return []
  const data = await res.json()
  return (data.images ?? []) as RecommendedImage[]
}

/**
 * Recommendations Query Hook (Phases 5 & 12).
 *
 * User-specific, private client query. Cached within the browser for the current
 * user session to prevent redundant requests across navigation:
 * - staleTime: 2 minutes
 * - gcTime: 10 minutes
 */
export function useRecommendations(options: { limit?: number; enabled?: boolean; scope?: string } = {}) {
  const limit = options.limit ?? 12
  const enabled = options.enabled ?? true

  return useQuery({
    queryKey: queryKeys.recommendations(limit, options.scope),
    queryFn: () => fetchRecommendations(limit),
    enabled,
    staleTime: 2 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  })
}

