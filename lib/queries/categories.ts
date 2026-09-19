'use client'

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from './keys'

export interface CategoryItem {
  id: string
  name: string
  slug: string
  is_top_category?: boolean
  thumbnail_url?: string | null
  image_count?: number
}

async function fetchCategories(): Promise<CategoryItem[]> {
  // If there's an API route or server fetch, we can use it
  const res = await fetch('/api/categories').catch(() => null)
  if (!res || !res.ok) return []
  const data = await res.json()
  return data.categories ?? []
}

/**
 * Categories List Query (Phase 3).
 *
 * Categories change relatively rarely:
 * - staleTime: 5 minutes
 * - gcTime: 30 minutes
 */
export function useCategories(initialData?: CategoryItem[]) {
  return useQuery({
    queryKey: queryKeys.categories(),
    queryFn: fetchCategories,
    initialData,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}
