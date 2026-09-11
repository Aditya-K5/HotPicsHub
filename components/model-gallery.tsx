'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Heart, X, Download, Share2, Copy, Check, ImageOff, Loader2 } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'

export type GalleryImage = {
  id: string
  title: string
  category: string
  src: string
  ratio: string
  description: string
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
  const [page, setPage] = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(initialHasMore)

  // Image viewer
  const [viewer, setViewer] = useState<GalleryImage | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const { resolvedTheme } = useTheme()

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
        src: img.image_url,
        ratio: img.ratio,
        description: img.description ?? '',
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
      { rootMargin: '300px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore])

  // Keyboard close
  useEffect(() => {
    if (!viewer) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (shareOpen) setShareOpen(false)
        else closeViewer()
      }
    }
    document.addEventListener('keydown', handleKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prev
    }
  }, [viewer, shareOpen])

  async function handleOpenImage(image: GalleryImage) {
    if (viewerCloseTimer.current) { clearTimeout(viewerCloseTimer.current); viewerCloseTimer.current = null }
    setViewerClosing(false)
    setViewer(image)
    setShareOpen(false)
    setCopied(false)
    await incrementViewCount(image.id)
  }

  async function handleToggleFavorite(id: string) {
    if (!isLoggedIn) {
      toast('Register to add to your favourites', {
        action: { label: 'Register', onClick: () => { window.location.href = '/register' } }
      })
      return
    }
    setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
    const res = await toggleFavorite(id)
    if (res.error) {
      setFavorites(cur => cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id])
      toast.error(res.error)
    }
  }

  async function handleDownload(image: GalleryImage) {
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

  function copyLink(image: GalleryImage) {
    navigator.clipboard?.writeText(image.src)
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600) })
      .catch(() => toast.error('Could not copy the link'))
  }

  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewer(null)
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  return (
    <>
      <Toaster theme={(resolvedTheme as any) || 'system'} />

      {/* Count */}
      <p className="mb-5 text-sm text-muted-foreground">
        {totalImages} {totalImages === 1 ? 'image' : 'images'}
      </p>

      {/* Masonry gallery — identical to ExploreApp */}
      <div className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
        {images.map((image) => (
          <article
            key={image.id}
            className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 transition-colors duration-200 hover:border-foreground/15 md:mb-5"
          >
            <button
              onClick={() => handleOpenImage(image)}
              aria-label={`View ${image.title}`}
              className="block w-full p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
            >
              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
                className="h-auto w-full object-contain transition duration-200 ease-out group-hover:scale-[1.02]"
              />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleToggleFavorite(image.id) }}
              aria-label={favorites.includes(image.id) ? 'Remove from favorites' : 'Add to favorites'}
              className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/85 backdrop-blur transition duration-200 ${
                favorites.includes(image.id)
                  ? 'text-destructive opacity-100'
                  : 'text-foreground opacity-100 hover:text-destructive md:opacity-60 md:group-hover:opacity-100'
              }`}
            >
              <Heart className={`size-4 ${favorites.includes(image.id) ? 'fill-current' : ''}`} />
            </button>
          </article>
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
        <div className="flex justify-center py-6">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      )}

      {/* Image viewer modal */}
      {viewer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={(e) => { if (e.target === e.currentTarget) closeViewer() }}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-sm md:p-8 dark:bg-black/80 dark:backdrop-blur-md ${
            viewerClosing
              ? 'animate-out fade-out-0 duration-200 ease-in'
              : 'animate-in fade-in-0 duration-200 ease-out'
          }`}
        >
          <button
            onClick={() => setViewer(null)}
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background/15 text-background transition hover:bg-background/25 dark:border dark:border-white/12 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            aria-label="Close viewer"
          >
            <X className="size-5" />
          </button>

          <div className={`flex max-h-full w-full max-w-5xl flex-col items-center gap-5 ${
            viewerClosing
              ? 'animate-out zoom-out-95 duration-200 ease-in'
              : 'animate-in zoom-in-95 duration-200 ease-out'
          }`}>
            <img
              src={viewer.src}
              alt={viewer.title}
              className="max-h-[68vh] w-auto max-w-full rounded-[16px] object-contain shadow-2xl"
            />
            <div className="w-full max-w-2xl rounded-2xl border border-transparent bg-background p-4 dark:border-white/10 dark:shadow-[0_24px_80px_rgba(0,0,0,0.55)] md:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{viewer.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{viewer.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{viewer.category}</span>
                  </div>
                </div>
                <div className="relative flex shrink-0 gap-1">
                  <button
                    onClick={() => handleToggleFavorite(viewer.id)}
                    className={`grid size-9 place-items-center rounded-full transition hover:bg-muted ${favorites.includes(viewer.id) ? 'text-destructive' : ''}`}
                    aria-label="Favorite"
                  >
                    <Heart className={`size-4 ${favorites.includes(viewer.id) ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => handleDownload(viewer)}
                    className="grid size-9 place-items-center rounded-full transition hover:bg-muted"
                    aria-label="Download"
                  >
                    <Download className="size-4" />
                  </button>
                  <button
                    aria-expanded={shareOpen}
                    onClick={() => setShareOpen(!shareOpen)}
                    className="grid size-9 place-items-center rounded-full transition hover:bg-muted"
                    aria-label="Share"
                  >
                    <Share2 className="size-4" />
                  </button>
                  {shareOpen && (
                    <div className="absolute right-0 top-11 z-10 w-36 rounded-xl border border-border bg-popover p-1 shadow-xl">
                      <button
                        onClick={() => copyLink(viewer)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                      >
                        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                        {copied ? 'Copied' : 'Copy link'}
                      </button>
                      <button
                        onClick={() => navigator.share?.({ title: viewer.title, url: window.location.href })}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                      >
                        <Share2 className="size-3" />Native share
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
