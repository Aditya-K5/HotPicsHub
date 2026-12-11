'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { GalleryImage } from '@/components/explore-app'
import type { DiscoveryItem, DiscoverySectionKey } from '@/components/home-discovery-nav'
import type { ExtraImageItem } from '@/lib/utils/gallery-photos'

export interface ApiGalleryImage {
  id: string
  title?: string | null
  category?: string | null
  category_slug?: string | null
  model_id?: string | null
  model_name?: string | null
  model_slug?: string | null
  celebrity_name?: string | null
  celebrity_slug?: string | null
  creator_name?: string | null
  creator_slug?: string | null
  uploader_id?: string | null
  uploader_name?: string | null
  image_url?: string
  src?: string
  extra_images?: ExtraImageItem[]
  ratio?: string
  description?: string | null
  width?: number
  height?: number
  favorites_count?: number
  dislikes_count?: number
  views?: number
  created_at?: string
}

export function mapApiImageToGalleryImage(img: ApiGalleryImage): GalleryImage {
  return {
    id: img.id,
    title: img.title ?? '',
    category: img.category ?? 'Uncategorized',
    category_slug: img.category_slug ?? undefined,
    model_id: img.model_id ?? undefined,
    model_name: img.model_name ?? undefined,
    model_slug: img.model_slug ?? undefined,
    celebrity_name: img.celebrity_name ?? undefined,
    celebrity_slug: img.celebrity_slug ?? undefined,
    creator_name: img.creator_name ?? undefined,
    creator_slug: img.creator_slug ?? undefined,
    uploader_id: img.uploader_id ?? undefined,
    uploader_name: img.uploader_name ?? undefined,
    src: img.image_url || img.src || '',
    extra_images: img.extra_images ?? [],
    ratio: img.ratio || 'aspect-[3/4]',
    description: img.description ?? '',
    width: img.width,
    height: img.height,
    favorites_count: img.favorites_count ?? 0,
    dislikes_count: img.dislikes_count ?? 0,
    views: img.views ?? 0,
    created_at: img.created_at,
  }
}

export function useDiscoveryFilter({
  isLandingFeed,
  gallerySeed,
  setEffectiveImages,
}: {
  isLandingFeed: boolean
  gallerySeed?: string
  setEffectiveImages: Dispatch<SetStateAction<GalleryImage[]>>
}) {
  const [discoverySection, setDiscoverySection] = useState<DiscoverySectionKey>('all')
  const [discoveryEntitySlug, setDiscoveryEntitySlug] = useState('')
  const [discoveryEntityName, setDiscoveryEntityName] = useState('')
  const [loadingDiscoveryPool, setLoadingDiscoveryPool] = useState(false)

  const loadedKeysRef = useRef<Set<string>>(new Set())
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  const fetchDiscoverySlice = useCallback(
    async (targetSection: DiscoverySectionKey, entitySlug = '') => {
      if (!isLandingFeed || targetSection === 'all') return

      const normalizedSlug = entitySlug.trim().toLowerCase()
      const cacheKey = `${targetSection}:${normalizedSlug}`
      if (loadedKeysRef.current.has(cacheKey)) return

      abortControllerRef.current?.abort()
      const controller = new AbortController()
      abortControllerRef.current = controller

      setLoadingDiscoveryPool(true)
      try {
        const qp = new URLSearchParams({
          page: '1',
          limit: '100',
          section: targetSection,
        })
        if (gallerySeed) qp.set('seed', gallerySeed)
        if (normalizedSlug) {
          if (targetSection === 'pornstar') qp.set('model', normalizedSlug)
          else if (targetSection === 'bollywood') qp.set('celebrity', normalizedSlug)
          else if (targetSection === 'creators') qp.set('creator', normalizedSlug)
        }

        const res = await fetch(`/api/images?${qp.toString()}`, {
          signal: controller.signal,
        })
        if (!res.ok) return

        const data = (await res.json()) as { images?: ApiGalleryImage[] }
        const batch = (data.images ?? []).map(mapApiImageToGalleryImage)

        loadedKeysRef.current.add(cacheKey)
        if (batch.length > 0) {
          setEffectiveImages((prev) => {
            const seen = new Set(prev.map((i) => i.id))
            const uniqueNew = batch.filter((i) => !seen.has(i.id))
            return uniqueNew.length > 0 ? [...prev, ...uniqueNew] : prev
          })
        }
      } catch (err) {
        if ((err as { name?: string })?.name !== 'AbortError') {
          console.error('Failed to fetch discovery slice:', err)
        }
      } finally {
        if (abortControllerRef.current === controller) {
          setLoadingDiscoveryPool(false)
        }
      }
    },
    [isLandingFeed, gallerySeed, setEffectiveImages]
  )

  const matchesDiscovery = useCallback(
    (image: GalleryImage) => {
      if (discoverySection === 'all') return true
      if (discoverySection === 'pornstar') {
        if (discoveryEntitySlug) {
          return (image.model_slug || '').toLowerCase() === discoveryEntitySlug.toLowerCase()
        }
        return Boolean(image.model_slug || image.model_name || image.model_id)
      }
      if (discoverySection === 'bollywood') {
        if (discoveryEntitySlug) {
          return (image.celebrity_slug || '').toLowerCase() === discoveryEntitySlug.toLowerCase()
        }
        return Boolean(image.celebrity_slug || image.celebrity_name)
      }
      if (discoverySection === 'creators') {
        if (discoveryEntitySlug) {
          return (image.creator_slug || '').toLowerCase() === discoveryEntitySlug.toLowerCase()
        }
        return Boolean(image.creator_slug || image.creator_name)
      }
      return true
    },
    [discoverySection, discoveryEntitySlug]
  )

  const handleSelectDiscoverySection = useCallback(
    (nextSection: DiscoverySectionKey) => {
      setDiscoverySection(nextSection)
      setDiscoveryEntitySlug('')
      setDiscoveryEntityName('')
      if (nextSection !== 'all') {
        void fetchDiscoverySlice(nextSection)
      }
    },
    [fetchDiscoverySlice]
  )

  const handleSelectDiscoveryEntity = useCallback(
    (item: DiscoveryItem) => {
      const targetSection: DiscoverySectionKey =
        item.kind === 'pornstar'
          ? 'pornstar'
          : item.kind === 'bollywood'
            ? 'bollywood'
            : item.kind === 'creator'
              ? 'creators'
              : discoverySection

      if (
        targetSection === discoverySection &&
        discoveryEntitySlug.toLowerCase() === item.slug.toLowerCase()
      ) {
        setDiscoveryEntitySlug('')
        setDiscoveryEntityName('')
      } else {
        setDiscoverySection(targetSection)
        setDiscoveryEntitySlug(item.slug)
        setDiscoveryEntityName(item.name)
        void fetchDiscoverySlice(targetSection, item.slug)
      }
    },
    [discoverySection, discoveryEntitySlug, fetchDiscoverySlice]
  )

  const clearDiscoveryFilter = useCallback(() => {
    setDiscoverySection('all')
    setDiscoveryEntitySlug('')
    setDiscoveryEntityName('')
  }, [])

  return {
    discoverySection,
    discoveryEntitySlug,
    discoveryEntityName,
    loadingDiscoveryPool,
    matchesDiscovery,
    handleSelectDiscoverySection,
    handleSelectDiscoveryEntity,
    clearDiscoveryFilter,
  }
}
