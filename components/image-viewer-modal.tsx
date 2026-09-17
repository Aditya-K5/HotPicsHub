'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import {
  X,
  Heart,
  Download,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { CldImage } from 'next-cloudinary'
import { DotsRing } from '@/components/dots-ring'
import { formatFavoriteCount } from '@/components/favorite-count-badge'
import { toast } from 'sonner'

export type ViewerImage = {
  id: string
  title: string
  category: string
  src: string
  ratio: string
  description?: string
  width?: number
  height?: number
  favorites_count?: number
}

interface ImageViewerModalProps {
  /** Full current result set — used for navigation and "More Like This" */
  images: ViewerImage[]
  /** Index of the currently open image within `images` */
  currentIndex: number
  /** Called when the user navigates to a different image */
  onNavigate: (index: number) => void
  /** Called when the viewer should be closed */
  onClose: () => void
  /** IDs of images the user has favorited */
  favorites: string[]
  /**
   * Live favorite counters (image id -> count of users who favorited it).
   * Falls back to the image's own favorites_count when not provided.
   */
  favoriteCounts?: Record<string, number>
  /** Whether the user is logged in */
  isLoggedIn: boolean
  /** Toggle favorite for a given image id */
  onToggleFavorite: (id: string) => void
  /** Download handler */
  onDownload: (image: ViewerImage) => void
  /** Whether the close animation is playing */
  isClosing?: boolean
  /**
   * Optional visual order: array of image-array indices sorted by their
   * visual left-to-right, top-to-bottom position in the gallery grid.
   * When provided, ← / → navigate in this visual order instead of array order.
   */
  visualOrder?: number[]
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Preload an image URL in the background */
function preloadSrc(src: string) {
  if (typeof window === 'undefined' || !src) return
  const img = new window.Image()
  img.src = src
}

/** Find images related to `current` — same category first, then others */
function getRelated(images: ViewerImage[], currentIndex: number): ViewerImage[] {
  const current = images[currentIndex]
  if (!current) return []

  const sameCategory: ViewerImage[] = []
  const other: ViewerImage[] = []

  for (let i = 0; i < images.length; i++) {
    if (i === currentIndex) continue
    if (images[i].category === current.category) {
      sameCategory.push(images[i])
    } else {
      other.push(images[i])
    }
  }

  return [...sameCategory, ...other].slice(0, 48)
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export function ImageViewerModal({
  images,
  currentIndex,
  onNavigate,
  onClose,
  favorites,
  favoriteCounts,
  isLoggedIn,
  onToggleFavorite,
  onDownload,
  isClosing = false,
  visualOrder,
}: ImageViewerModalProps) {
  const image = images[currentIndex]

  // Instagram-style favorite counter for the currently viewed image
  const favoriteCount = image
    ? favoriteCounts?.[image.id] ?? image.favorites_count ?? 0
    : 0

  // Resolve position within the visual order (for counter + boundary detection)
  const visualPos = visualOrder
    ? visualOrder.indexOf(currentIndex)
    : currentIndex
  const totalCount = images.length

  const [imageLoaded, setImageLoaded] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Zoom state
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isZoomed, setIsZoomed] = useState(false)

  const imageWrapperRef = useRef<HTMLDivElement>(null)
  // Scroll-to-top whenever the viewed image changes (see effect below)
  const relatedPanelRef = useRef<HTMLDivElement>(null)

  // Reset zoom + loaded state when image changes
  useEffect(() => {
    setImageLoaded(false)
    setZoomLevel(1)
    setIsZoomed(false)
    setShareOpen(false)
    setCopied(false)
    // Bring the related-images panel back to the top for the new image
    relatedPanelRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [currentIndex])

  // Lock body scroll while viewer is open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // Preload adjacent images
  useEffect(() => {
    if (currentIndex > 0) preloadSrc(images[currentIndex - 1]?.src)
    if (currentIndex < images.length - 1) preloadSrc(images[currentIndex + 1]?.src)
  }, [currentIndex, images])

  // ---------------------------------------------------------------------------
  // Navigation helpers
  // ---------------------------------------------------------------------------
  // When visualOrder is provided, navigate by visual position; otherwise by array index.
  const hasPrev = visualOrder ? visualPos > 0 : currentIndex > 0
  const hasNext = visualOrder
    ? visualPos < visualOrder.length - 1
    : currentIndex < images.length - 1

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= images.length) return
      onNavigate(index)
    },
    [images.length, onNavigate]
  )

  const goPrev = useCallback(() => {
    if (visualOrder) {
      const prevPos = visualPos - 1
      if (prevPos >= 0) goTo(visualOrder[prevPos])
    } else {
      goTo(currentIndex - 1)
    }
  }, [currentIndex, visualPos, visualOrder, goTo])

  const goNext = useCallback(() => {
    if (visualOrder) {
      const nextPos = visualPos + 1
      if (nextPos < visualOrder.length) goTo(visualOrder[nextPos])
    } else {
      goTo(currentIndex + 1)
    }
  }, [currentIndex, visualPos, visualOrder, goTo])

  // ---------------------------------------------------------------------------
  // Keyboard handler
  // ---------------------------------------------------------------------------
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      // Don't steal keys if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return

      if (e.key === 'Escape') {
        if (shareOpen) setShareOpen(false)
        else onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose, goPrev, goNext, shareOpen])

  // ---------------------------------------------------------------------------
  // Zoom — mouse wheel
  // ---------------------------------------------------------------------------
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setZoomLevel((prev) => {
      const delta = e.deltaY > 0 ? -0.15 : 0.15
      const next = Math.min(3, Math.max(1, prev + delta))
      setIsZoomed(next > 1)
      return next
    })
  }, [])

  // Zoom — click image to toggle
  const handleImageClick = useCallback(() => {
    setIsZoomed((prev) => {
      const next = !prev
      setZoomLevel(next ? 2 : 1)
      return next
    })
  }, [])

  // ---------------------------------------------------------------------------
  // Share / copy link
  // ---------------------------------------------------------------------------
  function copyLink() {
    navigator.clipboard
      ?.writeText(image.src)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
      .catch(() => toast.error('Could not copy the link'))
  }

  // ---------------------------------------------------------------------------
  // "More Like This" data
  // ---------------------------------------------------------------------------
  const related = getRelated(images, currentIndex)

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  if (!image) return null

  const overlayClass = isClosing
    ? 'animate-out fade-out-0 duration-200 ease-in'
    : 'animate-in fade-in-0 duration-200 ease-out'

  const contentClass = isClosing
    ? 'animate-out zoom-out-95 duration-200 ease-in'
    : 'animate-in zoom-in-95 duration-200 ease-out'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className={`fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-sm ${overlayClass}`}
      // Click on the bare backdrop closes the viewer
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* ── Top bar ─────────────────────────────────────────────────── */}
      <div className="flex shrink-0 items-center justify-between px-4 py-3 md:px-6">
        {/* Image counter */}
        <span className="text-xs font-medium text-white/50 tabular-nums">
          {totalCount > 0
            ? `Image ${visualPos + 1} of ${totalCount}`
            : ''}
        </span>

        {/* Action buttons */}
        <div className="relative flex items-center gap-1">
          {/* Favorite */}
          <button
            onClick={() => onToggleFavorite(image.id)}
            className={`grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white ${
              favorites.includes(image.id) ? 'text-rose-400' : ''
            }`}
            aria-label="Favorite"
          >
            <Heart
              className={`size-4 ${favorites.includes(image.id) ? 'fill-current text-rose-400' : ''}`}
            />
          </button>
          {/* Favorite counter */}
          {favoriteCount > 0 && (
            <span
              className="mr-1 select-none pr-1 text-xs font-medium text-white/70 tabular-nums"
              aria-label={`${favoriteCount} ${favoriteCount === 1 ? 'favorite' : 'favorites'}`}
            >
              {formatFavoriteCount(favoriteCount)}
            </span>
          )}

          {/* Download */}
          <button
            onClick={() => onDownload(image)}
            className="grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Download"
          >
            <Download className="size-4" />
          </button>

          {/* Share */}
          <button
            aria-expanded={shareOpen}
            onClick={() => setShareOpen(!shareOpen)}
            className="grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Share"
          >
            <Share2 className="size-4" />
          </button>

          {/* Share dropdown */}
          {shareOpen && (
            <div className="absolute right-0 top-11 z-10 w-36 rounded-xl border border-white/10 bg-neutral-900 p-1 shadow-xl">
              <button
                onClick={copyLink}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
              >
                {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
              <button
                onClick={() =>
                  navigator.share?.({ title: image.title, url: window.location.href })
                }
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
              >
                <Share2 className="size-3" />
                Native share
              </button>
            </div>
          )}

          {/* Close */}
          <button
            onClick={onClose}
            className="ml-1 grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Close image viewer"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      {/* ── Split layout: current image (left) + related masonry (right) ─ */}
      <div className={`flex min-h-0 flex-1 flex-col md:flex-row ${contentClass}`}>
        {/* LEFT — current image (~45% of the screen on desktop) */}
        <div className="relative flex h-[48vh] shrink-0 items-center justify-center overflow-hidden border-b border-white/10 bg-black/40 md:h-auto md:w-[46%] md:border-b-0 md:border-r">
          {/* Previous button */}
          <button
            onClick={goPrev}
            disabled={!hasPrev}
            aria-label="Previous image"
            className={`absolute left-2 z-10 grid size-11 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 md:left-4 md:size-12 ${
              hasPrev ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <ChevronLeft className="size-6" />
          </button>

          {/* Image wrapper (zoom container) */}
          <div
            ref={imageWrapperRef}
            className="relative flex max-h-full max-w-full items-center justify-center overflow-hidden"
            // Prevent wheel events from scrolling the page behind
            onWheel={handleWheel}
            style={{ touchAction: 'none' }}
          >
            {/* Loading spinner */}
            {!imageLoaded && (
              <span className="absolute inset-0 flex items-center justify-center">
                <DotsRing className="size-16 text-white" />
              </span>
            )}

            <CldImage
              key={image.id}
              src={image.src}
              alt={image.title}
              width={image.width || 1920}
              height={image.height || 1080}
              sizes="(max-width: 768px) 100vw, 46vw"
              priority
              className={`block max-h-[calc(48vh-56px)] w-auto max-w-full select-none rounded-lg object-contain shadow-2xl transition-all duration-200 ease-out md:max-h-[calc(100vh-130px)] ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              } ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
              onClick={handleImageClick}
              onLoad={() => setImageLoaded(true)}
            />
          </div>

          {/* Next button */}
          <button
            onClick={goNext}
            disabled={!hasNext}
            aria-label="Next image"
            className={`absolute right-2 z-10 grid size-11 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 md:right-4 md:size-12 ${
              hasNext ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <ChevronRight className="size-6" />
          </button>

          {/* Title + category overlay (replaces the old bottom info panel) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-10 md:px-6">
            <div className="flex items-end justify-between gap-3">
              <h2 className="min-w-0 truncate text-sm font-semibold text-white">
                {image.title}
              </h2>
              <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70">
                {image.category}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT — related images in a masonry layout (~55% of the screen) */}
        <div
          ref={relatedPanelRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.2) transparent' }}
        >
          {related.length > 0 ? (
            <div className="p-4 md:p-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-widest text-white/40">
                More Like This
              </p>
              <div className="columns-2 gap-3 lg:columns-3">
                {related.map((rel) => {
                  const relIdx = images.findIndex((img) => img.id === rel.id)
                  return (
                    <button
                      key={rel.id}
                      onClick={() => goTo(relIdx)}
                      aria-label={`View ${rel.title}`}
                      title={rel.title}
                      className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 outline-none transition hover:border-white/40 focus-visible:ring-2 focus-visible:ring-white/50"
                    >
                      <CldImage
                        src={rel.src}
                        alt={rel.title}
                        width={rel.width || 600}
                        height={rel.height || 800}
                        sizes="(max-width: 768px) 45vw, 18vw"
                        className="h-auto w-full object-cover transition duration-200 group-hover:scale-[1.03] group-hover:opacity-90"
                        loading="lazy"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-2 pb-1.5 pt-6 text-left text-[11px] text-white/85 opacity-0 transition group-hover:opacity-100">
                        {rel.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-center">
              <p className="text-sm text-white/50">No related images yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
