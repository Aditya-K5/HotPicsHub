'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import {
  X,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Download,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  ExternalLink,
  Video,
  MessageSquare,
  Maximize2,
  Minimize2,
  ArrowLeft,
  ImageOff,
  FolderPlus,
  Images,
} from 'lucide-react'
import { SaveToCollectionModal } from '@/components/collections/save-to-collection-modal'
import { CldImage } from '@/components/ui/cld-image'
import { DotsRing } from '@/components/dots-ring'
import { formatFavoriteCount } from '@/components/favorite-count-badge'
import { formatMetricCount } from '@/lib/hooks/use-image-reactions'
import { toggleReaction } from '@/lib/actions/image-actions'
import { toast } from 'sonner'
import { useRelatedImages } from '@/lib/queries'
import { BackToTop } from '@/components/back-to-top'
import { CommentsPanel } from '@/components/comments-panel'
import { UserRankBadge } from '@/components/user-rank-badge'
import { getGalleryPhotoList, type ExtraImageItem } from '@/lib/utils/gallery-photos'

export type ViewerImage = {
  id: string
  title: string
  category: string
  src: string
  extra_images?: ExtraImageItem[] | null
  ratio: string
  alt_text?: string | null
  width?: number
  height?: number
  favorites_count?: number
  dislikes_count?: number
  views?: number
  /** Category slug for linking to the category page */
  category_slug?: string
  /** Model (pornstar) name + slug for linking to the model page */
  model_name?: string
  model_slug?: string
  /** Celebrity name + slug for linking to the celebrity page */
  celebrity_name?: string
  celebrity_slug?: string
  /** Creator name + slug for linking to the creator page */
  creator_name?: string
  creator_slug?: string
  /** Uploader user details */
  uploader_id?: string | null
  uploader_name?: string | null
  uploader_avatar?: string | null
  uploader_rank_tier?: number | null
  uploader_rank_title?: string | null
  comments_count?: number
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
  /** User-specific cache partition for personalized related results. */
  recommendationScope?: string
  /** Toggle favorite for a given image id */
  onToggleFavorite: (id: string) => void
  /** Download handler */
  onDownload: (image: ViewerImage) => void
  /** Whether the close animation is playing */
  isClosing?: boolean
  /** Called when an image is selected from "More Like This" */
  onSelectImage?: (image: ViewerImage) => void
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

/** Dark shimmer placeholders shown while the related-images RPC loads */
const RELATED_SKELETON_HEIGHTS = [260, 350, 290, 390, 230, 320, 370, 250, 310]

function RelatedImageSkeleton({ index }: { index: number }) {
  return (
    <div
      className="mb-3 w-full break-inside-avoid animate-pulse rounded-xl border border-white/10 bg-white/[0.06]"
      style={{ height: RELATED_SKELETON_HEIGHTS[index % RELATED_SKELETON_HEIGHTS.length] }}
    />
  )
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
  onSelectImage,
  onClose,
  favorites,
  favoriteCounts,
  isLoggedIn,
  recommendationScope,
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

  // Reaction & Views state
  const [localDislikes, setLocalDislikes] = useState<Record<string, number>>({})
  const [localLikes, setLocalLikes] = useState<Record<string, number>>({})
  const [userVotes, setUserVotes] = useState<Record<string, 'like' | 'dislike'>>({})
  const [collectModalOpen, setCollectModalOpen] = useState(false)
  const [slideIdx, setSlideIdx] = useState(0)

  const postPhotos = image
    ? getGalleryPhotoList(image.src, image.extra_images, image.width, image.height)
    : []
  const safeSlideIdx = Math.min(slideIdx, Math.max(0, postPhotos.length - 1))
  const activeSlide = postPhotos[safeSlideIdx] || (image ? { url: image.src, width: image.width, height: image.height } : null)
  const hasCarousel = postPhotos.length > 1

  useEffect(() => {
    try {
      const raw = localStorage.getItem('hotpicshub_reactions_v1')
      if (raw) setUserVotes(JSON.parse(raw))
    } catch {}
  }, [])

  const currentLikes = image
    ? localLikes[image.id] ?? (favoriteCounts?.[image.id] ?? image.favorites_count ?? 0)
    : 0
  const currentDislikes = image
    ? localDislikes[image.id] ?? (image.dislikes_count ?? 0)
    : 0
  const viewsCount = image ? (image.views ?? 0) : 0
  const userVote = image ? (userVotes[image.id] ?? null) : null

  const handleLike = useCallback(() => {
    if (!image) return
    const isRemoving = userVote === 'like'
    const nextVote = isRemoving ? null : 'like'

    setUserVotes((prev) => {
      const next = { ...prev }
      if (nextVote) next[image.id] = nextVote
      else delete next[image.id]
      try {
        localStorage.setItem('hotpicshub_reactions_v1', JSON.stringify(next))
      } catch {}
      return next
    })

    setLocalLikes((prev) => ({
      ...prev,
      [image.id]: Math.max(0, currentLikes + (isRemoving ? -1 : 1)),
    }))
    if (userVote === 'dislike') {
      setLocalDislikes((prev) => ({
        ...prev,
        [image.id]: Math.max(0, currentDislikes - 1),
      }))
    }

    toggleReaction(image.id, 'like', userVote)
  }, [image, userVote, currentLikes, currentDislikes])

  const handleDislike = useCallback(() => {
    if (!image) return
    const isRemoving = userVote === 'dislike'
    const nextVote = isRemoving ? null : 'dislike'

    setUserVotes((prev) => {
      const next = { ...prev }
      if (nextVote) next[image.id] = nextVote
      else delete next[image.id]
      try {
        localStorage.setItem('hotpicshub_reactions_v1', JSON.stringify(next))
      } catch {}
      return next
    })

    setLocalDislikes((prev) => ({
      ...prev,
      [image.id]: Math.max(0, currentDislikes + (isRemoving ? -1 : 1)),
    }))
    if (userVote === 'like') {
      setLocalLikes((prev) => ({
        ...prev,
        [image.id]: Math.max(0, currentLikes - 1),
      }))
    }

    toggleReaction(image.id, 'dislike', userVote)
  }, [image, userVote, currentLikes, currentDislikes])

  const handleSave = useCallback(() => {
    if (!image) return
    onToggleFavorite(image.id)
  }, [image, onToggleFavorite])

  // Resolve position within the visual order (for counter + boundary detection)
  const visualIndexInOrder = visualOrder ? visualOrder.indexOf(currentIndex) : -1
  const visualPos = visualIndexInOrder !== -1 ? visualIndexInOrder : currentIndex
  const totalCount = images.length

  const [imageLoaded, setImageLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isFullView, setIsFullView] = useState(false)
  const [activePanel, setActivePanel] = useState<'related' | 'comments'>('related')
  const [commentsCount, setCommentsCount] = useState<number>(image?.comments_count ?? 0)

  useEffect(() => {
    setCommentsCount(image?.comments_count ?? 0)
  }, [image?.id, image?.comments_count])

  const imageWrapperRef = useRef<HTMLDivElement>(null)
  // Scroll-to-top whenever the viewed image changes (see effect below)
  const relatedPanelRef = useRef<HTMLDivElement>(null)
  // Mobile renders the viewer as a single scrolling page (image scrolls up and
  // away as you browse related images), so this is the element that has to
  // return to the top when a new image is opened. On desktop it never scrolls.
  const scrollPaneRef = useRef<HTMLDivElement>(null)

  // Mobile swipe gesture navigation
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const [touchDeltaX, setTouchDeltaX] = useState(0)

  // Two-finger pinch-to-zoom (Instagram-style)
  const photoContainerRef = useRef<HTMLDivElement>(null)
  const isPinchingRef = useRef(false)
  const [isPinching, setIsPinching] = useState(false)
  const [pinchScale, setPinchScale] = useState(1)
  const [pinchTranslate, setPinchTranslate] = useState({ x: 0, y: 0 })
  const [pinchOrigin, setPinchOrigin] = useState({ x: 50, y: 50 })
  const [isPinchResetting, setIsPinchResetting] = useState(false)
  const pinchResetTimerRef = useRef<number | null>(null)

  const pinchStartRef = useRef<{
    dist: number
    centerX: number
    centerY: number
    originX: number
    originY: number
  } | null>(null)

  // Prevent browser native full-page pinch zoom when 2 fingers touch the image
  useEffect(() => {
    const el = photoContainerRef.current
    if (!el) return

    const handleNativeTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault()
      }
    }

    el.addEventListener('touchmove', handleNativeTouchMove, { passive: false })
    return () => {
      el.removeEventListener('touchmove', handleNativeTouchMove)
    }
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (pinchResetTimerRef.current) {
      window.clearTimeout(pinchResetTimerRef.current)
      pinchResetTimerRef.current = null
    }

    if (e.touches.length === 2) {
      const t1 = e.touches[0]
      const t2 = e.touches[1]
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY)
      const centerX = (t1.clientX + t2.clientX) / 2
      const centerY = (t1.clientY + t2.clientY) / 2

      if (imageWrapperRef.current) {
        const rect = imageWrapperRef.current.getBoundingClientRect()
        const originX = Math.max(0, Math.min(100, ((centerX - rect.left) / rect.width) * 100))
        const originY = Math.max(0, Math.min(100, ((centerY - rect.top) / rect.height) * 100))

        setPinchOrigin({ x: originX, y: originY })
        pinchStartRef.current = {
          dist,
          centerX,
          centerY,
          originX,
          originY,
        }
      }

      isPinchingRef.current = true
      setIsPinching(true)
      setIsPinchResetting(false)
      touchStartRef.current = null
      setTouchDeltaX(0)
      return
    }

    if (e.touches.length === 1 && !isPinchingRef.current && !isPinchResetting) {
      const t = e.touches[0]
      touchStartRef.current = { x: t.clientX, y: t.clientY }
      setTouchDeltaX(0)
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const t1 = e.touches[0]
      const t2 = e.touches[1]
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY)
      const centerX = (t1.clientX + t2.clientX) / 2
      const centerY = (t1.clientY + t2.clientY) / 2

      const rawScale = dist / pinchStartRef.current.dist
      const currentScale =
        rawScale < 1
          ? Math.max(0.85, 1 - (1 - rawScale) * 0.4)
          : Math.min(4.5, rawScale)

      const deltaX = centerX - pinchStartRef.current.centerX
      const deltaY = centerY - pinchStartRef.current.centerY

      setPinchScale(currentScale)
      setPinchTranslate({ x: deltaX, y: deltaY })
      return
    }

    if (e.touches.length === 1 && touchStartRef.current && !isPinchingRef.current && !isPinchResetting) {
      const t = e.touches[0]
      const dx = t.clientX - touchStartRef.current.x
      const dy = t.clientY - touchStartRef.current.y
      if (Math.abs(dx) > Math.abs(dy)) {
        setTouchDeltaX(dx)
      }
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isPinchingRef.current || pinchStartRef.current || isPinching) {
      if (e.touches.length < 2) {
        pinchStartRef.current = null
        setIsPinchResetting(true)
        setPinchScale(1)
        setPinchTranslate({ x: 0, y: 0 })

        pinchResetTimerRef.current = window.setTimeout(() => {
          isPinchingRef.current = false
          setIsPinching(false)
          setIsPinchResetting(false)
          pinchResetTimerRef.current = null
        }, 250)
        return
      }
    }

    if (touchStartRef.current && !isPinchingRef.current && !isPinchResetting) {
      const threshold = 45
      if (touchDeltaX < -threshold && hasNext) {
        goNext()
      } else if (touchDeltaX > threshold && hasPrev) {
        goPrev()
      }
      touchStartRef.current = null
      setTouchDeltaX(0)
    }
  }

  const handleTouchCancel = () => {
    if (isPinchingRef.current || pinchStartRef.current || isPinching) {
      pinchStartRef.current = null
      setIsPinchResetting(true)
      setPinchScale(1)
      setPinchTranslate({ x: 0, y: 0 })
      pinchResetTimerRef.current = window.setTimeout(() => {
        isPinchingRef.current = false
        setIsPinching(false)
        setIsPinchResetting(false)
        pinchResetTimerRef.current = null
      }, 250)
    }
    touchStartRef.current = null
    setTouchDeltaX(0)
  }

  // Reset loaded and pinch state when image changes
  useEffect(() => {
    setImageLoaded(false)
    setHasError(false)
    setSlideIdx(0)
    setShareOpen(false)
    setCopied(false)
    setTouchDeltaX(0)
    isPinchingRef.current = false
    setIsPinching(false)
    setIsPinchResetting(false)
    setPinchScale(1)
    setPinchTranslate({ x: 0, y: 0 })
    pinchStartRef.current = null
    // Bring the related-images panel back to the top for the new image
    relatedPanelRef.current?.scrollTo({ top: 0, behavior: 'auto' })
    // Mobile: return to the main image so a tapped related thumbnail is visible
    scrollPaneRef.current?.scrollTo({ top: 0, behavior: 'auto' })
  }, [image?.id, currentIndex])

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
  const canGoPrevPost = visualOrder && visualIndexInOrder !== -1 ? visualIndexInOrder > 0 : currentIndex > 0
  const canGoNextPost = visualOrder && visualIndexInOrder !== -1
    ? visualIndexInOrder < visualOrder.length - 1
    : currentIndex < images.length - 1

  const hasPrev = safeSlideIdx > 0 || canGoPrevPost
  const hasNext = safeSlideIdx < postPhotos.length - 1 || canGoNextPost

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= images.length) return
      onNavigate(index)
    },
    [images.length, onNavigate]
  )

  const goPrev = useCallback(() => {
    if (safeSlideIdx > 0) {
      setImageLoaded(false)
      setHasError(false)
      setSlideIdx(safeSlideIdx - 1)
      return
    }
    if (visualOrder && visualIndexInOrder !== -1) {
      const prevPos = visualIndexInOrder - 1
      if (prevPos >= 0) goTo(visualOrder[prevPos])
    } else {
      goTo(currentIndex - 1)
    }
  }, [safeSlideIdx, currentIndex, visualIndexInOrder, visualOrder, goTo])

  const goNext = useCallback(() => {
    if (safeSlideIdx < postPhotos.length - 1) {
      setImageLoaded(false)
      setHasError(false)
      setSlideIdx(safeSlideIdx + 1)
      return
    }
    if (visualOrder && visualIndexInOrder !== -1) {
      const nextPos = visualIndexInOrder + 1
      if (nextPos < visualOrder.length) goTo(visualOrder[nextPos])
    } else {
      goTo(currentIndex + 1)
    }
  }, [safeSlideIdx, postPhotos.length, currentIndex, visualIndexInOrder, visualOrder, goTo])

  const isClosingViaPopstate = useRef(false)
  const hasPushedModalState = useRef(false)

  // Unified Esc / Back handler: closes share menu if open, exits full view if active, exits comments back to related, else closes viewer
  const handleEscOrBack = useCallback(() => {
    if (shareOpen) {
      setShareOpen(false)
      return true
    }
    if (isFullView) {
      setIsFullView(false)
      return true
    }
    if (activePanel === 'comments') {
      setActivePanel('related')
      return true
    }
    if (hasPushedModalState.current && !isClosingViaPopstate.current && typeof window !== 'undefined' && window.history.state?.modalOpen) {
      isClosingViaPopstate.current = true
      window.history.back()
    }
    onClose()
    return false
  }, [shareOpen, isFullView, activePanel, onClose])

  const handleEscOrBackRef = useRef(handleEscOrBack)
  useEffect(() => {
    handleEscOrBackRef.current = handleEscOrBack
  })

  // Mobile / browser back button: push history entry on mount so pressing Back triggers Esc behavior instead of leaving site
  useEffect(() => {
    if (typeof window === 'undefined') return

    if (!window.history.state?.modalOpen) {
      const url = new URL(window.location.href)
      if (image?.id) {
        url.searchParams.set('img', image.id)
      }
      window.history.pushState({ modalOpen: true }, '', url.toString())
      hasPushedModalState.current = true
    }

    const onPopState = () => {
      const handled = handleEscOrBackRef.current()
      if (handled) {
        // Only closed a sub-state (share menu, full view, or comments) — re-arm so next Back closes modal
        const currentUrl = new URL(window.location.href)
        window.history.pushState({ modalOpen: true }, '', currentUrl.toString())
      } else {
        isClosingViaPopstate.current = true
      }
    }

    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  // Keep ?img= in URL synchronized when image changes inside viewer without adding extra history entries
  useEffect(() => {
    if (typeof window === 'undefined' || !image?.id) return
    const url = new URL(window.location.href)
    if (url.searchParams.get('img') !== image.id) {
      url.searchParams.set('img', image.id)
      const state = typeof window.history.state === 'object' && window.history.state !== null ? window.history.state : {}
      window.history.replaceState({ ...state, modalOpen: true }, '', url.toString())
    }
  }, [image?.id])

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
        e.preventDefault()
        handleEscOrBack()
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        setIsFullView((prev) => !prev)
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
  }, [handleEscOrBack, goPrev, goNext])

  // ---------------------------------------------------------------------------
  // Share / copy link
  // ---------------------------------------------------------------------------
  function copyLink() {
    const photoUrl = typeof window !== 'undefined' ? `${window.location.origin}/photo/${image.id}` : image.src
    navigator.clipboard
      ?.writeText(photoUrl)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
      .catch(() => toast.error('Could not copy the link'))
  }

  // ---------------------------------------------------------------------------
  // "More Like This" — cached via React Query with fallback
  // ---------------------------------------------------------------------------
  const { data: relatedData, isLoading: relatedLoading } = useRelatedImages(
    image?.id,
    48
  )
  const related: ViewerImage[] = (relatedData && relatedData.length > 0)
    ? relatedData
    : (relatedLoading ? [] : getRelated(images, currentIndex))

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

  // Action buttons shared between the mobile top bar (horizontal) and the
  // desktop Instagram-style vertical rail on the left of the image.
  const actionButtons = (rail: boolean) => (
    <>
      {/* Like (ThumbsUp) */}
      <div className={`flex items-center ${rail ? 'flex-col' : 'gap-0.5'}`}>
        <button
          onClick={handleLike}
          className={`grid size-9 sm:size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
            userVote === 'like'
              ? 'text-white bg-white/20 shadow-md ring-1 ring-white/30'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
          aria-label="Like photo"
          title="Like"
        >
          <ThumbsUp
            className={`size-4.5 sm:size-5 transition-transform ${userVote === 'like' ? 'fill-white text-white scale-105' : ''}`}
          />
        </button>
        {currentLikes > 0 && (
          <span
            className={`select-none text-[10px] sm:text-[11px] font-semibold text-white/80 tabular-nums ${
              rail ? 'mt-0.5' : 'mr-1 -ml-1 pr-1'
            }`}
            aria-label={`${currentLikes} likes`}
          >
            {formatMetricCount(currentLikes)}
          </span>
        )}
      </div>

      {/* Dislike (ThumbsDown) */}
      <div className={`flex items-center ${rail ? 'flex-col' : 'gap-0.5'}`}>
        <button
          onClick={handleDislike}
          className={`grid size-9 sm:size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
            userVote === 'dislike'
              ? 'text-rose-400 bg-rose-500/20 shadow-md ring-1 ring-rose-500/30'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
          aria-label="Dislike photo"
          title="Dislike"
        >
          <ThumbsDown
            className={`size-4 sm:size-4.5 transition-transform ${userVote === 'dislike' ? 'fill-current text-rose-400 scale-105' : ''}`}
          />
        </button>
        {currentDislikes > 0 && (
          <span
            className={`select-none text-[10px] sm:text-[11px] font-semibold text-white/80 tabular-nums ${
              rail ? 'mt-0.5' : 'mr-1 -ml-1 pr-1'
            }`}
            aria-label={`${currentDislikes} dislikes`}
          >
            {formatMetricCount(currentDislikes)}
          </span>
        )}
      </div>

      {/* Save (Bookmark) */}
      <div className={`flex items-center ${rail ? 'flex-col' : 'gap-0.5'}`}>
        <button
          onClick={handleSave}
          className={`grid size-9 sm:size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
            favorites.includes(image.id)
              ? 'text-amber-400 bg-amber-500/20 shadow-md ring-1 ring-amber-500/30'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
          aria-label={favorites.includes(image.id) ? 'Remove from saved' : 'Save photo'}
          title={favorites.includes(image.id) ? 'Saved' : 'Save'}
        >
          <Bookmark
            className={`size-4.5 sm:size-5 transition-transform ${favorites.includes(image.id) ? 'fill-current text-amber-400 scale-105' : ''}`}
          />
        </button>
      </div>

      {/* Add to Collection */}
      <div className={`flex items-center ${rail ? 'flex-col' : 'gap-0.5'}`}>
        <button
          type="button"
          onClick={() => setCollectModalOpen(true)}
          className="grid size-9 sm:size-10 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition-all duration-200 active:scale-90 cursor-pointer"
          aria-label="Add to collection"
          title="Add to Collection"
        >
          <FolderPlus className="size-4.5 sm:size-5" />
        </button>
      </div>

      {/* Comments */}
      <div className={`flex items-center ${rail ? 'flex-col' : 'gap-0.5'}`}>
        <button
          onClick={() => setActivePanel(activePanel === 'comments' ? 'related' : 'comments')}
          className={`grid size-9 sm:size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
            activePanel === 'comments'
              ? 'text-white bg-primary shadow-md ring-1 ring-primary/40'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
          }`}
          aria-label="View comments"
          title="Comments"
        >
          <MessageSquare className="size-4.5 sm:size-5" />
        </button>
        {commentsCount > 0 && (
          <span
            className={`select-none text-[10px] sm:text-[11px] font-semibold text-white/80 tabular-nums ${
              rail ? 'mt-0.5' : 'mr-1 -ml-1 pr-1'
            }`}
            aria-label={`${commentsCount} comments`}
          >
            {formatMetricCount(commentsCount)}
          </span>
        )}
      </div>

      {/* Views Indicator */}
      <div
        className={`flex items-center ${rail ? 'flex-col pt-1 mt-0.5 border-t border-white/10 w-full' : 'gap-1 px-1 text-white/50'} select-none`}
        title={`${viewsCount.toLocaleString()} Total Views`}
      >
        <div className="grid size-6 sm:size-7 place-items-center text-white/50">
          <Eye className="size-3 sm:size-3.5" />
        </div>
        <span className="text-[9px] sm:text-[10px] font-medium tabular-nums text-white/60 -mt-0.5">
          {formatMetricCount(viewsCount)}
        </span>
      </div>

      {/* Full view toggle */}
      <button
        onClick={() => setIsFullView(!isFullView)}
        className={`grid size-9 sm:size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
          isFullView
            ? 'text-white bg-white/20 shadow-md ring-1 ring-white/30'
            : 'text-white/80 hover:bg-white/10 hover:text-white'
        }`}
        aria-label={isFullView ? 'Exit full view' : 'Full view'}
        title={isFullView ? 'Exit full view (F)' : 'Full view (F)'}
      >
        {isFullView ? (
          <Minimize2 className="size-4.5 sm:size-5" />
        ) : (
          <Maximize2 className="size-4.5 sm:size-5" />
        )}
      </button>

      {/* Download */}
      <button
        onClick={() => onDownload({ ...image, src: activeSlide?.url || image.src })}
        className="grid size-9 sm:size-10 place-items-center rounded-full text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-90"
        aria-label="Download"
      >
        <Download className="size-4.5 sm:size-5" />
      </button>

      {/* Share */}
      <div className="relative">
        <button
          aria-expanded={shareOpen}
          onClick={() => setShareOpen(!shareOpen)}
          className="grid size-9 sm:size-10 place-items-center rounded-full text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-90"
          aria-label="Share"
        >
          <Share2 className="size-4.5 sm:size-5" />
        </button>

        {/* Share dropdown — opens to the LEFT of the share button so it never overflows the right edge */}
        {shareOpen && (
          <div
            className={`absolute z-30 w-36 rounded-xl border border-white/10 bg-neutral-900 p-1 shadow-xl ${
              rail
                ? 'right-full top-1/2 mr-2 -translate-y-1/2'
                : 'right-0 top-12'
            }`}
          >
            <button
              onClick={copyLink}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
            >
              {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
              {copied ? 'Copied' : 'Copy photo link'}
            </button>
            <a
              href={`/photo/${image.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
            >
              <ExternalLink className="size-3" />
              Open photo page
            </a>
            <button
              onClick={() => {
                const photoUrl = typeof window !== 'undefined' ? `${window.location.origin}/photo/${image.id}` : ''
                navigator.share?.({ title: image.title, url: photoUrl })
                  .catch(() => {})
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Share2 className="size-3" />
              Native share
            </button>
          </div>
        )}
      </div>
    </>
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className={`fixed inset-0 z-50 flex flex-col bg-black/95 md:bg-black/92 md:backdrop-blur-sm ${overlayClass}`}
      // Click on the bare backdrop closes the viewer
      onClick={(e) => {
        if (e.target === e.currentTarget) handleEscOrBack()
      }}
    >
      {/* ── Top bar ─────────────────────────────────────────────────── */}
      <div className="flex shrink-0 items-center justify-between px-3 py-2.5 sm:px-4 sm:py-3 md:px-6">
        {/* Mobile Back button (works like Esc) */}
        <button
          type="button"
          onClick={handleEscOrBack}
          className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 transition hover:bg-white/20 hover:text-white active:scale-95 md:hidden"
          aria-label={
            isFullView
              ? 'Exit full view'
              : activePanel === 'comments'
              ? 'Back to photos'
              : 'Back'
          }
        >
          <ArrowLeft className="size-4" />
          <span>{isFullView ? 'Exit' : 'Back'}</span>
        </button>

        {/* Right controls: Close */}
        <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
          {/* Close */}
          <button
            type="button"
            onClick={handleEscOrBack}
            className="grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
            aria-label="Close image viewer"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      {/* ── Split layout: current image (left) + related masonry (right) ─
          Mobile: one scrolling page — the main image scrolls up and out of
          view as the related masonry comes into view.
          Desktop (md+): side-by-side panes where only the related panel scrolls. */}
      <div
        ref={scrollPaneRef}
        style={{ WebkitOverflowScrolling: 'touch' }}
        className={`flex min-h-0 flex-1 flex-col overflow-x-hidden ${
          isFullView
            ? 'overflow-y-hidden md:flex-row'
            : 'overflow-y-auto overscroll-contain md:flex-row md:overflow-y-hidden'
        } ${contentClass}`}
      >
        {/* LEFT — current image (~46% in split mode, 100% in full view mode) */}
        <div
          ref={photoContainerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
          onDoubleClick={() => setIsFullView((prev) => !prev)}
          className={`relative flex shrink-0 items-center justify-center bg-black/40 select-none transition-[width,height] duration-300 ${
            isFullView
              ? 'h-full w-full flex-1 border-0'
              : 'h-[65vh] sm:h-[60vh] md:h-auto md:w-[46%] border-b border-white/10 md:border-b-0 md:border-r'
          } ${
            isPinching ? 'overflow-visible z-40' : 'overflow-hidden touch-pan-y'
          }`}
          title={isFullView ? 'Double click to exit full view' : 'Double click for full view'}
        >
          {/* Instagram-style backdrop dimming during pinch zoom */}
          {(isPinching || isPinchResetting) && pinchScale > 1 && (
            <div
              className="pointer-events-none fixed inset-0 z-30 bg-black transition-opacity duration-200"
              style={{
                opacity: Math.min(0.8, (pinchScale - 1) * 0.4),
              }}
            />
          )}

          {/* Floating vertical action rail: on the right side */}
          <div
            onTouchStart={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            className={`absolute right-2.5 sm:right-3 md:right-5 top-1/2 z-20 -translate-y-1/2 flex flex-col items-center gap-1.5 sm:gap-2 md:gap-2.5 rounded-full bg-black/85 md:bg-black/60 p-1.5 sm:p-2 border border-white/10 md:backdrop-blur-md shadow-2xl transition-opacity duration-200 ${
              isPinching ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            {actionButtons(true)}
          </div>

          {/* Previous button (hidden on mobile touch screens, desktop cursor only) */}
          <button
            onClick={goPrev}
            disabled={!hasPrev}
            aria-label="Previous image"
            className={`absolute left-3 z-10 hidden md:grid size-12 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 md:left-4 ${
              hasPrev ? 'opacity-100' : 'pointer-events-none opacity-0'
            } ${isPinching ? 'opacity-0' : ''}`}
          >
            <ChevronLeft className="size-6" />
          </button>

          {/* Image wrapper */}
          <div
            ref={imageWrapperRef}
            style={{
              ...(isPinching || isPinchResetting
                ? {
                    transform: `translate3d(${pinchTranslate.x}px, ${pinchTranslate.y}px, 0) scale(${pinchScale})`,
                    transformOrigin: `${pinchOrigin.x}% ${pinchOrigin.y}%`,
                    transition: isPinchResetting ? 'transform 250ms cubic-bezier(0.2, 0, 0.2, 1)' : 'none',
                    zIndex: 50,
                  }
                : {
                    transform: touchDeltaX ? `translateX(${touchDeltaX * 0.35}px)` : 'translateX(0)',
                    transition: touchDeltaX ? 'none' : 'transform 200ms ease-out',
                  }),
            }}
            className="relative flex max-h-full max-w-full items-center justify-center will-change-transform"
          >
            {/* Error or Loading spinner */}
            {hasError ? (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 p-6 text-center text-white/80">
                <div className="grid size-12 place-items-center rounded-full bg-rose-500/20 text-rose-400">
                  <ImageOff className="size-6" />
                </div>
                <p className="text-sm font-medium">Unable to load photo</p>
                <button
                  type="button"
                  onClick={() => {
                    setHasError(false)
                    setImageLoaded(false)
                  }}
                  className="rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  Retry
                </button>
              </div>
            ) : !imageLoaded ? (
              <span className="absolute inset-0 flex items-center justify-center">
                <DotsRing className="size-16 text-white" />
              </span>
            ) : null}

            <CldImage
              key={`${image.id}-${safeSlideIdx}-${hasError}`}
              src={activeSlide?.url || image.src}
              alt={image.alt_text || image.title || `${image.model_name ? `${image.model_name} ` : ''}${image.category || 'Adult'} Sex Photo & HD Nude Pic`}
              width={activeSlide?.width || image.width || 1920}
              height={activeSlide?.height || image.height || 1080}
              sizes={isFullView ? '100vw' : '(max-width: 768px) 100vw, 46vw'}
              priority
              className={`block select-none rounded-lg object-contain shadow-2xl transition-[max-height,max-width] duration-300 ${
                isFullView
                  ? 'max-h-[calc(100vh-80px)] w-auto max-w-[96vw]'
                  : 'max-h-[calc(65vh-56px)] sm:max-h-[calc(60vh-56px)] md:max-h-[calc(100vh-130px)] w-auto max-w-full'
              } ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => {
                setImageLoaded(true)
                setHasError(false)
              }}
              onError={() => {
                setHasError(true)
                setImageLoaded(false)
              }}
            />
          </div>

          {/* Multi-photo set counter + selector dots */}
          {hasCarousel && !isPinching && (
            <>
              <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-semibold text-white tabular-nums">
                <Images className="size-3.5" />
                <span>
                  {safeSlideIdx + 1} / {postPhotos.length}
                </span>
              </div>

              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute bottom-14 left-1/2 z-20 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1.5"
              >
                {postPhotos.slice(0, 12).map((p, i) => (
                  <button
                    key={p.url}
                    type="button"
                    aria-label={`View photo ${i + 1} of ${postPhotos.length}`}
                    onClick={() => {
                      setImageLoaded(false)
                      setHasError(false)
                      setSlideIdx(i)
                    }}
                    className={`size-2 rounded-full transition cursor-pointer ${
                      i === safeSlideIdx ? 'bg-white scale-110' : 'bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Next button (hidden on mobile touch screens, desktop cursor only) */}
          <button
            onClick={goNext}
            disabled={!hasNext}
            aria-label="Next image"
            className={`absolute z-10 hidden md:grid size-12 place-items-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/70 ${
              isFullView ? 'right-4 md:right-20' : 'right-3 md:right-24'
            } ${
              hasNext ? 'opacity-100' : 'pointer-events-none opacity-0'
            } ${isPinching ? 'opacity-0' : ''}`}
          >
            <ChevronRight className="size-6" />
          </button>

          {/* Title + category/model overlay (replaces the old bottom info panel) */}
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-10 md:px-6 transition-opacity duration-200 ${isPinching ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className="line-clamp-2 md:truncate text-sm font-semibold text-white">
                  {image.title}
                </h2>
                {/* Stats badge showing Total Views, Likes, and Dislikes */}
                <div className="flex items-center gap-2 mt-1 text-[11px] font-medium text-white/75">
                  <span className="flex items-center gap-1 text-white/90">
                    <Eye className="size-3 text-white/60" />
                    <span>{formatMetricCount(viewsCount)} views</span>
                  </span>
                  <span className="text-white/30">•</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <ThumbsUp className="size-3" />
                    <span>{formatMetricCount(currentLikes)}</span>
                  </span>
                  <span className="text-white/30">•</span>
                  <span className="flex items-center gap-1 text-rose-400">
                    <ThumbsDown className="size-3" />
                    <span>{formatMetricCount(currentDislikes)}</span>
                  </span>
                </div>

                {/* Uploader attribution ("Uploaded by Whom") */}
                <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                  {image.uploader_id && image.uploader_name ? (
                    <Link
                      href={`/user/${image.uploader_id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-black/80 md:bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white transition border border-white/15 md:backdrop-blur-sm group/uploader"
                      title={`Uploaded by ${image.uploader_name}`}
                    >
                      {image.uploader_avatar ? (
                        <img
                          src={image.uploader_avatar}
                          alt={image.uploader_name}
                          className="size-4 rounded-full object-cover shrink-0 ring-1 ring-white/30"
                        />
                      ) : (
                        <span className="size-4 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 border border-white/30 text-[9px] font-black grid place-items-center uppercase select-none text-white shrink-0">
                          {image.uploader_name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <span className="text-white/80">
                        Uploaded by{' '}
                        <span className="text-white font-semibold underline decoration-white/30 group-hover/uploader:text-rose-300 transition-colors">
                          {image.uploader_name}
                        </span>
                      </span>
                      {image.uploader_rank_tier ? (
                        <UserRankBadge tier={image.uploader_rank_tier} title={image.uploader_rank_title ?? undefined} size="xs" />
                      ) : null}
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-white/50">
                      Uploaded by HotPicsHub Community
                    </span>
                  )}
                </div>
              </div>
              <div className="pointer-events-auto flex shrink-0 items-center gap-2">
                {image.celebrity_name && image.celebrity_slug && (
                  <a
                    href={`/celebrity/${image.celebrity_slug}`}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70 transition hover:bg-white/25 hover:text-white"
                    aria-label={`View all ${image.celebrity_name} images`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {image.celebrity_name}
                  </a>
                )}
                {image.creator_name && image.creator_slug && (
                  <a
                    href={`/creator/${image.creator_slug}`}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70 transition hover:bg-white/25 hover:text-white"
                    aria-label={`View all ${image.creator_name} images`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {image.creator_name}
                  </a>
                )}
                {image.model_name && image.model_slug && (
                  <a
                    href={`/models/${image.model_slug}`}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70 transition hover:bg-white/25 hover:text-white"
                    aria-label={`View all ${image.model_name} images`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {image.model_name}
                  </a>
                )}
                {image.category && image.category.toLowerCase() !== 'uncategorized' && (
                  <a
                    href={image.category_slug ? `/categories/${image.category_slug}` : '/categories'}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/70 transition hover:bg-white/25 hover:text-white"
                    aria-label={`View all images in ${image.category}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {image.category}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — related images or comments (~55% of the screen in split mode). */}
        {!isFullView && (
          <div
            ref={relatedPanelRef}
            className="shrink-0 md:min-h-0 md:flex-1 md:overflow-y-auto md:overscroll-contain flex flex-col animate-in fade-in-0 duration-200"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.2) transparent' }}
          >
            {/* Navigation tab bar between More Like This and Comments */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/95 md:bg-black/85 px-4 py-2.5 md:backdrop-blur-md shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActivePanel('related')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    activePanel === 'related'
                      ? 'bg-white text-black shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  More Like This
                </button>
                <button
                  type="button"
                  onClick={() => setActivePanel('comments')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    activePanel === 'comments'
                      ? 'bg-white text-black shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <MessageSquare className="size-3" />
                  <span>Comments</span>
                  {commentsCount > 0 && (
                    <span className={`rounded-full px-1.5 py-[1px] text-[10px] tabular-nums font-bold ${
                      activePanel === 'comments' ? 'bg-black text-white' : 'bg-white/20 text-white'
                    }`}>
                      {commentsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {activePanel === 'comments' ? (
              <CommentsPanel
                imageId={image.id}
                isLoggedIn={isLoggedIn}
                compact={true}
                onCommentCountChange={setCommentsCount}
                className="flex-1 min-h-[420px]"
              />
            ) : relatedLoading && related.length === 0 ? (
              /* Skeleton masonry while the server ranks related images */
              <div className="p-4 md:p-5 flex-1">
                <div className="mb-3 flex items-center gap-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-white/40">
                    More Like This
                  </p>
                  <Loader2 className="size-3 animate-spin text-white/30" />
                </div>
                <div className="columns-2 gap-3 lg:columns-3">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <RelatedImageSkeleton key={i} index={i} />
                  ))}
                </div>
              </div>
            ) : related.length > 0 ? (
              <div className="p-4 md:p-5 flex-1">
                <div className="mb-3 flex items-center gap-2">
                  <p className="text-xs font-medium uppercase tracking-widest text-white/40">
                    More Like This
                  </p>
                  {relatedLoading && (
                    <Loader2 className="size-3 animate-spin text-white/30" />
                  )}
                </div>
                <div className="columns-2 gap-3 lg:columns-3 touch-pan-y">
                  {related.map((rel, relatedPosition) => {
                    const relIdx = images.findIndex((img) => img.id === rel.id)
                    const relAspectRatio = rel.width && rel.height
                      ? `${rel.width} / ${rel.height}`
                      : '3 / 4'
                    return (
                      <button
                        type="button"
                        key={rel.id}
                        data-related-image-id={rel.id}
                        data-related-position={relatedPosition}
                        onClick={() => {
                          if (onSelectImage) {
                            onSelectImage(rel)
                            return
                          }
                          if (relIdx >= 0) {
                            goTo(relIdx)
                            return
                          }
                        }}
                        aria-label={`View ${rel.title || `${rel.model_name ? `${rel.model_name} ` : ''}${rel.category || 'Adult'} sex photo`}`}
                        title={rel.title || `${rel.model_name ? `${rel.model_name} ` : ''}${rel.category || 'Adult'} Sex Photo`}
                        className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 outline-none [@media(hover:hover)]:transition [@media(hover:hover)]:hover:border-white/40 focus-visible:ring-2 focus-visible:ring-white/50"
                        style={{ aspectRatio: relAspectRatio }}
                      >
                        <CldImage
                          src={rel.src}
                          alt={rel.alt_text || rel.title || `${rel.model_name ? `${rel.model_name} ` : ''}${rel.category || 'Adult'} Sex Photo`}
                          width={rel.width || 600}
                          height={rel.height || 800}
                          sizes="(max-width: 768px) 45vw, 18vw"
                          className="h-full w-full object-cover [@media(hover:hover)]:transition [@media(hover:hover)]:duration-200 [@media(hover:hover)]:group-hover:scale-[1.03] [@media(hover:hover)]:group-hover:opacity-90"
                          loading="lazy"
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/80 to-transparent px-2 pb-1.5 pt-6 text-left text-[11px] text-white/85 opacity-0 [@media(hover:hover)]:transition [@media(hover:hover)]:group-hover:opacity-100">
                          {rel.title || `${rel.model_name ? `${rel.model_name} ` : ''}${rel.category || 'Adult'}`}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              // min-h keeps the centred message from collapsing on mobile,
              // where the panel has no flex height of its own
              <div className="flex h-full min-h-40 items-center justify-center p-8 text-center md:min-h-0 flex-1">
                <p className="text-sm text-white/50">No related images yet</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Back to top FAB for "More Like This" images scroll */}
      {!isFullView && (
        <BackToTop
          containerRefs={[scrollPaneRef, relatedPanelRef]}
          resetKey={image?.id || currentIndex}
          className="z-50 border-white/20 bg-black/80 text-white shadow-2xl hover:bg-black/95 hover:border-white/40 focus-visible:ring-white/50"
        />
      )}

      {image && (
        <SaveToCollectionModal
          open={collectModalOpen}
          onClose={() => setCollectModalOpen(false)}
          photoUrl={activeSlide?.url || image.src}
          title={image.title}
          imageId={image.id}
        />
      )}
    </div>
  )
}
