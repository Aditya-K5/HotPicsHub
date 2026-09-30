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

async function fetchRecommendations(_limit = 12): Promise<RecommendedImage[]> {
  return []
}

/**
 * Recommendations Query Hook.
 * Recommendation system removed: disabled and returns empty list.
 */
export function useRecommendations(options: { limit?: number; enabled?: boolean; scope?: string } = {}) {
  const limit = options.limit ?? 12

  return useQuery({
    queryKey: queryKeys.recommendations(limit, options.scope),
    queryFn: () => Promise.resolve([] as RecommendedImage[]),
    enabled: false,
    staleTime: Infinity,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  })
}

