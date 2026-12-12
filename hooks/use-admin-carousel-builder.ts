'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'
import { mergeImagesIntoCarousel } from '@/lib/actions/image-actions'
import { clearStoredLandingGallery } from '@/lib/storage/landing-gallery-cache'
import type { GalleryImage } from '@/components/explore-app'

export function useAdminCarouselBuilder({
  isAdmin,
  hasChildren,
  pathname,
  setEffectiveImages,
  setSearchResults,
  setShuffledImages,
}: {
  isAdmin: boolean
  hasChildren: boolean
  pathname: string
  setEffectiveImages: Dispatch<SetStateAction<GalleryImage[]>>
  setSearchResults: Dispatch<SetStateAction<GalleryImage[] | null>>
  setShuffledImages: Dispatch<SetStateAction<GalleryImage[] | null>>
}) {
  const canBuildCarousel =
    isAdmin &&
    !hasChildren &&
    (pathname.startsWith('/models/') ||
      pathname.startsWith('/celebrity/') ||
      pathname.startsWith('/creator/'))

  const [adminCarouselMode, setAdminCarouselMode] = useState(false)
  const [selectedCarouselImages, setSelectedCarouselImages] = useState<GalleryImage[]>([])
  const [carouselModalOpen, setCarouselModalOpen] = useState(false)
  const [carouselTitle, setCarouselTitle] = useState('')
  const [carouselAltText, setCarouselAltText] = useState('')
  const [carouselKeepOriginals, setCarouselKeepOriginals] = useState(false)
  const [creatingCarousel, setCreatingCarousel] = useState(false)

  useEffect(() => {
    if (!canBuildCarousel) {
      setAdminCarouselMode(false)
      setSelectedCarouselImages([])
      setCarouselModalOpen(false)
    }
  }, [canBuildCarousel])

  const selectedCarouselMap = useMemo(
    () => new Map(selectedCarouselImages.map((img, i) => [img.id, i + 1])),
    [selectedCarouselImages]
  )

  const totalSelectedSlides = useMemo(
    () =>
      selectedCarouselImages.reduce(
        (sum, img) => sum + 1 + (Array.isArray(img.extra_images) ? img.extra_images.length : 0),
        0
      ),
    [selectedCarouselImages]
  )

  const toggleCarouselImageSelect = useCallback((image: GalleryImage) => {
    setSelectedCarouselImages((prev) => {
      if (prev.some((item) => item.id === image.id)) {
        return prev.filter((item) => item.id !== image.id)
      }
      const existingSlides = prev.reduce(
        (sum, img) => sum + 1 + (Array.isArray(img.extra_images) ? img.extra_images.length : 0),
        0
      )
      if (existingSlides >= 20) {
        toast.warning('Maximum 20 photos allowed per carousel')
        return prev
      }
      return [...prev, image]
    })
  }, [])

  const moveCarouselSelection = useCallback((fromIdx: number, toIdx: number) => {
    setSelectedCarouselImages((prev) => {
      if (toIdx < 0 || toIdx >= prev.length) return prev
      const next = [...prev]
      const [moved] = next.splice(fromIdx, 1)
      next.splice(toIdx, 0, moved)
      return next
    })
  }, [])

  const openCarouselModal = useCallback(() => {
    if (selectedCarouselImages.length < 2) {
      toast.error('Select at least 2 photos to create a carousel')
      return
    }
    const lead = selectedCarouselImages[0]
    setCarouselTitle(lead?.title || '')
    setCarouselAltText(lead?.alt_text || '')
    setCarouselKeepOriginals(false)
    setCarouselModalOpen(true)
  }, [selectedCarouselImages])

  const handleCreateCarousel = useCallback(async () => {
    if (creatingCarousel || selectedCarouselImages.length < 2) return
    setCreatingCarousel(true)
    try {
      const lead = selectedCarouselImages[0]
      const res = await mergeImagesIntoCarousel({
        imageIds: selectedCarouselImages.map((img) => img.id),
        coverImageId: lead.id,
        title: carouselTitle,
        altText: carouselAltText,
        keepOriginals: carouselKeepOriginals,
      })

      if (res.error || !res.success || !res.imageId) {
        toast.error(res.error || 'Failed to create carousel')
        return
      }

      const removedSet = new Set(res.removedIds || [])
      const mergedCard: GalleryImage = {
        ...lead,
        id: res.imageId,
        title: res.title ?? carouselTitle.trim(),
        alt_text: res.altText ?? (carouselAltText.trim() || undefined),
        src: res.primarySlide?.url || lead.src,
        width: res.primarySlide?.width ?? lead.width,
        height: res.primarySlide?.height ?? lead.height,
        extra_images: res.extraImages || [],
      }

      const patchGalleryList = (list: GalleryImage[]): GalleryImage[] => {
        if (carouselKeepOriginals) {
          return [mergedCard, ...list]
        }
        return list
          .filter((img) => !removedSet.has(img.id))
          .map((img) => (img.id === lead.id ? mergedCard : img))
      }

      setEffectiveImages(patchGalleryList)
      setSearchResults((prev) => (prev ? patchGalleryList(prev) : prev))
      setShuffledImages((prev) => (prev ? patchGalleryList(prev) : prev))
      clearStoredLandingGallery()

      toast.success(`Created carousel post with ${res.slidesCount} photos!`)
      setCarouselModalOpen(false)
      setSelectedCarouselImages([])
      setAdminCarouselMode(false)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create carousel')
    } finally {
      setCreatingCarousel(false)
    }
  }, [
    creatingCarousel,
    selectedCarouselImages,
    carouselTitle,
    carouselAltText,
    carouselKeepOriginals,
    setEffectiveImages,
    setSearchResults,
    setShuffledImages,
  ])

  return {
    canBuildCarousel,
    adminCarouselMode,
    setAdminCarouselMode,
    selectedCarouselImages,
    setSelectedCarouselImages,
    selectedCarouselMap,
    totalSelectedSlides,
    carouselModalOpen,
    setCarouselModalOpen,
    carouselTitle,
    setCarouselTitle,
    carouselAltText,
    setCarouselAltText,
    carouselKeepOriginals,
    setCarouselKeepOriginals,
    creatingCarousel,
    toggleCarouselImageSelect,
    moveCarouselSelection,
    openCarouselModal,
    handleCreateCarousel,
  }
}
