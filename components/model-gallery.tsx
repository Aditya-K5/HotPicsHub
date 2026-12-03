'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { Bookmark, ImageOff, Loader2, Shuffle } from 'lucide-react'
import { shuffleArray, distributeIntoColumns, heightRatio } from '@/lib/utils'
import { useColumnCount, useGalleryGridSize } from '@/lib/hooks/use-column-count'
import { GridSizeSelector } from '@/components/grid-size-selector'
import { toast } from 'sonner'
import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'
import { scheduleImageViewCount } from '@/lib/utils/view-dedupe'
import { CldImage } from '@/components/ui/cld-image'
import { ImageGridSkeleton } from '@/components/image-skeleton'
import { ImageViewerModal } from '@/components/image-viewer-modal'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { useFavoriteCounts } from '@/lib/hooks/use-favorite-counts'

export type GalleryImage = {
  id: string
  title: string
  category: string
  src: string
  ratio: string
  alt_text?: string | null
  description?: string
  width?: number
  height?: number
  favorites_count?: number
  dislikes_count?: number
  views?: number
  category_slug?: string
  model_name?: string
  model_slug?: string
}

interface ModelGalleryProps {
  modelSlug: string
  initialImages?: GalleryImage[]
  initialFavorites?: string[]
  isLoggedIn?: boolean
  totalImages?: number
  hasMore?: boolean
}

export function ModelGallery({
  modelSlug,
  initialImages = [],
  initialFavorites = [],
  isLoggedIn = false,
  totalImages = 0,
  hasMore: initialHasMore = false,
}: ModelGalleryProps) {
  const [images, setImages] = useState<GalleryImage[]>(initialImages)
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)

  // Realtime favorite counters (Instagram-style like count per image)
  const {
    counts: favoriteCounts,
    applyDelta: applyFavoriteDelta,
    setCount: setFavoriteCount,
  } = useFavoriteCounts(images)
  const [page, setPage] = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(initialHasMore)

  // "Surprise Me" shuffle state
  const [shuffledImages, setShuffledImages] = useState<GalleryImage[] | null>(null)
  const renderedImages = shuffledImages ?? images

  // Masonry packing — same approach as ExploreApp: each card joins the
  // currently shortest column, so there are no batch seams and appending a page
  // of results never moves a card that is already on screen.
  const [gridSize, setGridSize] = useGalleryGridSize()
  const columnCount = useColumnCount(gridSize)
  const imageColumns = useMemo(
    () => distributeIntoColumns(renderedImages, columnCount, heightRatio),
    [renderedImages, columnCount]
  )

  function handleSurpriseMe() {
    setShuffledImages(shuffleArray(images))
  }

  // Image viewer
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [viewerImages, setViewerImages] = useState<GalleryImage[]>([])
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const [visualOrder, setVisualOrder] = useState<number[]>([])
  const galleryRef = useRef<HTMLDivElement>(null)

  // Load more images
  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const res = await fetch(`/api/models/${modelSlug}?page=${nextPage}&limit=24`)
      if (!res.ok) throw new Error('Failed to load more')
      const data = await res.json()
      const newImages: GalleryImage[] = (data.images || []).map((img: any) => ({
        id: img.id,
        title: img.title ?? '',
        category: img.category ?? 'Uncategorized',
        category_slug: img.category_slug ?? undefined,
        model_name: data.model?.name ?? undefined,
        model_slug: data.model?.slug ?? undefined,
        src: img.image_url,
        extra_images: img.extra_images ?? [],
        ratio: img.ratio,
        description: img.description ?? '',
        width: img.width,
        height: img.height,
        favorites_count: img.favorites_count ?? 0,
      }))
      setImages(prev => {
        const ids = new Set(prev.map(i => i.id))
        return [...prev, ...newImages.filter(i => !ids.has(i.id))]
      })
      setPage(nextPage)
      setHasMore(data.pagination.page < data.pagination.totalPages)
    } catch {
      toast.error('Failed to load more images')
    } finally {
      setLoadingMore(false)
    }
  }, [loadingMore, hasMore, page, modelSlug])

  // Infinite scroll sentinel
  const sentinelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore() },
      { rootMargin: '1200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore])

  async function handleOpenImage(image: GalleryImage) {
    if (viewerCloseTimer.current) { clearTimeout(viewerCloseTimer.current); viewerCloseTimer.current = null }
    setViewerClosing(false)
    setViewerImages(renderedImages)
    const idx = renderedImages.findIndex((img) => img.id === image.id)
    setViewerIndex(idx >= 0 ? idx : 0)

    // Compute visual left-to-right order from DOM positions
    if (galleryRef.current) {
      const articles = Array.from(galleryRef.current.querySelectorAll('article[data-idx]'))
      const positions = articles.map((el) => ({
        idx: parseInt((el as HTMLElement).dataset.idx ?? '0', 10),
        rect: el.getBoundingClientRect(),
      }))
      positions.sort((a, b) => {
        const rowDiff = a.rect.top - b.rect.top
        if (Math.abs(rowDiff) < 20) return a.rect.left - b.rect.left
        return rowDiff
      })
      setVisualOrder(positions.map((p) => p.idx))
    }

    scheduleImageViewCount(image.id, incrementViewCount)
  }

  async function handleSelectViewerImage(newImage: {
    id: string
    title?: string | null
    category?: string | null
    category_slug?: string | null
    src: string
    ratio?: string
    width?: number
    height?: number
    description?: string | null
    favorites_count?: number
    dislikes_count?: number
    views?: number
    model_name?: string | null
    model_slug?: string | null
    celebrity_name?: string | null
    celebrity_slug?: string | null
    creator_name?: string | null
    creator_slug?: string | null
    created_at?: string
    alt_text?: string | null
  }) {
    if (viewerCloseTimer.current) {
      clearTimeout(viewerCloseTimer.current)
      viewerCloseTimer.current = null
    }
    setViewerClosing(false)
    const list = viewerImages.length > 0 ? viewerImages : renderedImages
    const existingIdx = list.findIndex((img) => img.id === newImage.id)
    if (existingIdx >= 0) {
      setViewerIndex(existingIdx)
      scheduleImageViewCount(newImage.id, incrementViewCount)
      return
    }

    const galleryImg: GalleryImage = {
      id: newImage.id,
      title: newImage.title || '',
      category: newImage.category || 'Uncategorized',
      category_slug: newImage.category_slug || undefined,
      src: newImage.src,
      ratio: newImage.ratio || (newImage.width && newImage.height ? `${newImage.width}/${newImage.height}` : '3/4'),
      width: newImage.width,
      height: newImage.height,
      description: newImage.description || '',
      favorites_count: newImage.favorites_count || 0,
      dislikes_count: newImage.dislikes_count || 0,
      views: newImage.views || 0,
      model_name: newImage.model_name || undefined,
      model_slug: newImage.model_slug || undefined,
    }

    const currentIdx = viewerIndex !== null && viewerIndex >= 0 ? viewerIndex : list.length - 1
    const nextList = [
      ...list.slice(0, currentIdx + 1),
      galleryImg,
      ...list.slice(currentIdx + 1),
    ]
    setViewerImages(nextList)
    setViewerIndex(currentIdx + 1)
    scheduleImageViewCount(newImage.id, incrementViewCount)
  }

  async function handleToggleFavorite(id: string) {
    if (!isLoggedIn) {
      const currentPath = typeof window !== 'undefined' ? (window.location.pathname + window.location.search) : '/'
      toast('Create an account to save photos', {
        action: {
          label: 'Register',
          onClick: () => {
            window.location.href = `/register?redirectTo=${encodeURIComponent(currentPath)}`
          },
        },
      })
      return
    }
    // Optimistic UI
    const wasFavorited = favorites.includes(id)
    setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
    // Optimistic counter (Instagram-style ±1)
    applyFavoriteDelta(id, wasFavorited ? -1 : 1)

    const res = await toggleFavorite(id)
    if (res.error) {
      setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
      applyFavoriteDelta(id, wasFavorited ? 1 : -1)
      toast.error(res.error)
      return
    }
    // Reconcile with the authoritative count from the server
    if (typeof res.favoritesCount === 'number') {
      setFavoriteCount(id, res.favoritesCount)
    }
  }

  async function handleDownload(image: { id?: string; src: string; title?: string }) {
    try {
      const response = await fetch(image.src)
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      const ext = blob.type.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg'
      link.download = `${image.title || 'image'}.${ext}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      window.open(image.src, '_blank')
    }
  }

  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewerIndex(null)
      setViewerImages([])
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  return (
    <>

      {/* Count + Grid Size + Surprise Me */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <GridSizeSelector
            value={gridSize}
            onChange={setGridSize}
          />
          <button
            onClick={handleSurpriseMe}
            className="flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95"
            title="Shuffle the gallery order"
          >
            <Shuffle className="size-3.5" />
            Surprise me
          </button>
        </div>
        <p className="text-sm text-muted-foreground">
          {totalImages} {totalImages === 1 ? 'image' : 'images'}
        </p>
      </div>

      {/* Masonry gallery — identical to ExploreApp */}
      <div ref={galleryRef} className="flex gap-3 touch-pan-y md:gap-4">
        {imageColumns.map((column, columnIdx) => (
          <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
            {column.map(({ item: image, index: idx }) => {
              const isAboveTheFold = idx < 2
              const itemAspectRatio = image.width && image.height
                ? `${image.width} / ${image.height}`
                : image.ratio === 'aspect-[4/3]'
                ? '4 / 3'
                : '3 / 4'

              const isLcp = idx === 0
              const thumbWidth = Math.min(image.width || 600, 600)
              const thumbHeight = image.width && image.height
                ? Math.round(thumbWidth * (image.height / image.width))
                : image.ratio === 'aspect-[4/3]'
                  ? Math.round(thumbWidth * 0.75)
                  : Math.round(thumbWidth * 1.33)

              return (
                <article
                  key={image.id}
                  data-idx={idx}
                  className={`group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 [@media(hover:hover)]:transition-colors [@media(hover:hover)]:duration-200 [@media(hover:hover)]:hover:border-foreground/15 md:mb-4 ${
                    !isAboveTheFold ? 'gallery-card-deferred' : ''
                  }`}
                  style={{
                    contain: 'paint layout',
                  }}
                >
                  <button
                    onClick={() => handleOpenImage(image)}
                    aria-label={`View ${image.alt_text || image.title || `${image.model_name || modelSlug.replace(/-/g, ' ')} nude photo #${idx + 1}`}`}
                    className="relative block w-full cursor-pointer bg-muted/20 p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
                    style={{ aspectRatio: itemAspectRatio }}
                  >
                    <CldImage
                      src={image.src}
                      alt={image.alt_text || image.title || `${image.model_name || modelSlug.replace(/-/g, ' ')} Nude Sex Photo #${idx + 1}`}
                      width={thumbWidth}
                      height={thumbHeight}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px"
                      className="h-full w-full object-contain [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-200 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
                      priority={isLcp}
                      loading={isLcp ? 'eager' : 'lazy'}
                      decoding="async"
                      format="auto"
                      quality="auto"
                    />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleToggleFavorite(image.id) }}
                    aria-label={favorites.includes(image.id) ? 'Remove from saved' : 'Save photo'}
                    title={favorites.includes(image.id) ? 'Saved' : 'Save'}
                    className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/95 md:bg-background/85 md:backdrop-blur transition duration-200 ${
                      favorites.includes(image.id)
                        ? 'text-amber-500 opacity-100 shadow-sm'
                        : 'text-foreground opacity-100 hover:text-amber-500 md:opacity-60 md:group-hover:opacity-100'
                    }`}
                  >
                    <Bookmark className={`size-4 ${favorites.includes(image.id) ? 'fill-current text-amber-500' : ''}`} />
                  </button>
                  {/* Instagram-style favorite and stats counter */}
                  <FavoriteCountBadge
                    count={favoriteCounts[image.id] ?? 0}
                    views={image.views}
                    dislikes={image.dislikes_count}
                    className="absolute bottom-3 left-3"
                  />
                </article>
              )
            })}
          </div>
        ))}
      </div>

      {/* Empty state */}
      {images.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-background py-16 text-center">
          <span className="grid size-12 place-items-center rounded-lg bg-muted">
            <ImageOff className="size-5 text-muted-foreground" />
          </span>
          <p className="font-medium">No images yet</p>
          <p className="text-sm text-muted-foreground">Images will appear here once they're assigned to this model.</p>
        </div>
      )}

      {/* Load more sentinel */}
      <div ref={sentinelRef} className="h-4" />
      {loadingMore && (
        <div className="pt-4">
          <ImageGridSkeleton count={8} gridSize={gridSize} />
        </div>
      )}

      {/* Image viewer modal */}
      {viewerIndex !== null && (
        <ImageViewerModal
          images={viewerImages.length > 0 ? viewerImages : renderedImages}
          currentIndex={viewerIndex}
          visualOrder={visualOrder.length > 0 ? visualOrder : undefined}
          onNavigate={async (idx) => {
            setViewerClosing(false)
            setViewerIndex(idx)
            const list = viewerImages.length > 0 ? viewerImages : renderedImages
            if (list[idx]?.id) {
              scheduleImageViewCount(list[idx].id, incrementViewCount)
            }
          }}
          onSelectImage={handleSelectViewerImage}
          onClose={closeViewer}
          favorites={favorites}
          favoriteCounts={favoriteCounts}
          isLoggedIn={isLoggedIn}
          onToggleFavorite={handleToggleFavorite}
          onDownload={handleDownload}
          isClosing={viewerClosing}
        />
      )}
    </>
  )
}
