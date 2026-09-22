'use client'

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from './keys'

export interface RelatedViewerImage {
  id: string
  title: string
  category: string
  category_slug?: string
  model_name?: string
  model_slug?: string
  src: string
  ratio: string
  width?: number
  height?: number
  favorites_count: number
}

async function fetchRelatedImages(
  imageId: string,
  limit = 48
): Promise<RelatedViewerImage[]> {
  const res = await fetch(`/api/images/related?imageId=${encodeURIComponent(imageId)}&limit=${limit}`)
  if (!res.ok) {
    throw new Error(`Failed to load related images: ${res.status}`)
  }
  const data = await res.json()
  const rawImages = (data.images ?? []) as any[]

  return rawImages.map((img) => ({
    id: img.id,
    title: img.title ?? '',
    category: img.category ?? 'Uncategorized',
    category_slug: img.category_slug,
    model_name: img.model_name,
    model_slug: img.model_slug,
    src: img.src,
    ratio: img.ratio ?? 'aspect-[3/4]',
    width: img.width,
    height: img.height,
    favorites_count: img.favorites_count ?? 0,
  }))
}

/**
 * Related Images Hook (Phases 2 & 3).
 *
 * Caches related image recommendations for each image. When a user opens
 * the modal for Image A, closes it, and opens Image A again, React Query
 * instantly serves the cached result without network delay or layout flicker.
 *
 * Policy:
 * - staleTime: 5 minutes (300,000 ms)
 * - gcTime: 30 minutes (1,800,000 ms)
 */
export function useRelatedImages(imageId?: string | null, limit = 48, scope = 'anonymous') {
  const safelyCacheable = scope !== 'authenticated'
  return useQuery({
    queryKey: queryKeys.relatedImages(imageId ?? '', limit, scope),
    queryFn: () => fetchRelatedImages(imageId!, limit),
    enabled: Boolean(imageId),
    staleTime: safelyCacheable ? 5 * 60 * 1000 : 0,
    gcTime: safelyCacheable ? 30 * 60 * 1000 : 0,
  })
}
