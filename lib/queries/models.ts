'use client'

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from './keys'

export interface ModelItem {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description: string | null
  image_count?: number
}

export interface ModelDetailResponse {
  model: ModelItem
  images: Array<{
    id: string
    title: string
    description: string | null
    image_url: string
    ratio: string
    category: string
    category_slug?: string
    favorites_count: number
    width: number | null
    height: number | null
  }>
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

async function fetchModels(): Promise<ModelItem[]> {
  const res = await fetch('/api/models')
  if (!res.ok) throw new Error(`Failed to fetch models: ${res.status}`)
  const data = await res.json()
  return data.models ?? []
}

async function fetchModelDetail(
  slug: string,
  page = 1,
  limit = 24
): Promise<ModelDetailResponse> {
  const res = await fetch(
    `/api/models/${encodeURIComponent(slug)}?page=${page}&limit=${limit}`
  )
  if (!res.ok) throw new Error(`Failed to fetch model: ${res.status}`)
  return res.json()
}

/**
 * Models List Query (Phase 3).
 *
 * Models change relatively rarely:
 * - staleTime: 5 minutes
 * - gcTime: 30 minutes
 */
export function useModels() {
  return useQuery({
    queryKey: queryKeys.models(),
    queryFn: fetchModels,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}

/**
 * Model Detail & Images Query (Phase 3).
 */
export function useModelDetail(slug?: string | null, page = 1, limit = 24) {
  const cleanSlug = slug?.trim() ?? ''
  return useQuery({
    queryKey: queryKeys.modelImages(cleanSlug, page, limit),
    queryFn: () => fetchModelDetail(cleanSlug, page, limit),
    enabled: Boolean(cleanSlug),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })
}
