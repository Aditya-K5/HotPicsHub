'use client'

import { ArrowLeft, ArrowRight, Check, Images, Loader2, Star, X } from 'lucide-react'
import type { GalleryImage } from '@/components/explore-app'

export function AdminCarouselFloatingBar({
  selectedImages,
  totalSelectedSlides,
  onClear,
  onCancel,
  onOpenModal,
  onToggleSelect,
}: {
  selectedImages: GalleryImage[]
  totalSelectedSlides: number
  onClear: () => void
  onCancel: () => void
  onOpenModal: () => void
  onToggleSelect: (img: GalleryImage) => void
}) {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-primary/40 bg-card/95 p-3 shadow-2xl backdrop-blur-md">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 font-bold text-primary-foreground">
              <Images className="size-3.5" />
              Carousel Builder
            </span>
            <span className="text-muted-foreground">
              {selectedImages.length === 0
                ? 'Click any 2+ photos in the gallery to combine them (first selected = Cover).'
                : `${selectedImages.length} post${selectedImages.length === 1 ? '' : 's'} selected (${Math.min(totalSelectedSlides, 20)}/20 slides)`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {selectedImages.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={selectedImages.length < 2}
              onClick={onOpenModal}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-40 transition cursor-pointer"
            >
              <Check className="size-3.5" />
              Create Carousel ({selectedImages.length})
            </button>
          </div>
        </div>

        {selectedImages.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {selectedImages.map((img, i) => (
              <div
                key={img.id}
                className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-black/50 group/thumb"
              >
                <img src={img.src} alt={img.title || 'Selected'} className="h-full w-full object-cover" />
                <span className="absolute left-0.5 top-0.5 rounded bg-black/80 px-1 text-[9px] font-bold text-white">
                  {i === 0 ? 'Cover' : i + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSelect(img)}
                  aria-label="Remove from carousel"
                  className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-black/80 text-white hover:bg-destructive cursor-pointer"
                >
                  <X className="size-2.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminCarouselModal({
  selectedImages,
  totalSelectedSlides,
  carouselTitle,
  carouselAltText,
  carouselKeepOriginals,
  creatingCarousel,
  onTitleChange,
  onAltTextChange,
  onKeepOriginalsChange,
  onToggleSelect,
  onMoveSelection,
  onClose,
  onPublish,
}: {
  selectedImages: GalleryImage[]
  totalSelectedSlides: number
  carouselTitle: string
  carouselAltText: string
  carouselKeepOriginals: boolean
  creatingCarousel: boolean
  onTitleChange: (val: string) => void
  onAltTextChange: (val: string) => void
  onKeepOriginalsChange: (val: boolean) => void
  onToggleSelect: (img: GalleryImage) => void
  onMoveSelection: (fromIdx: number, toIdx: number) => void
  onClose: () => void
  onPublish: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      onClick={() => !creatingCarousel && onClose()}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-border bg-card p-5 sm:p-6 my-auto shadow-2xl max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-4 mb-4">
          <div>
            <h2 className="text-lg font-bold">Arrange &amp; Create Carousel</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Reorder slides, choose the Cover image, and publish to this profile gallery.
            </p>
          </div>
          <button
            type="button"
            disabled={creatingCarousel}
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
            {selectedImages.map((img, idx) => (
              <div
                key={img.id}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-black/50"
              >
                <img src={img.src} alt={img.title || `Slide ${idx + 1}`} className="h-full w-full object-cover" />
                <span className="absolute left-1.5 top-1.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {idx === 0 ? 'Cover' : `#${idx + 1}`}
                </span>
                <button
                  type="button"
                  disabled={creatingCarousel || selectedImages.length <= 2}
                  onClick={() => onToggleSelect(img)}
                  title="Remove slide"
                  className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-black/75 text-white hover:bg-destructive disabled:opacity-40 cursor-pointer"
                >
                  <X className="size-3" />
                </button>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-1.5">
                  <div className="flex items-center gap-1">
                    {idx > 0 && (
                      <button
                        type="button"
                        disabled={creatingCarousel}
                        onClick={() => onMoveSelection(idx, idx - 1)}
                        className="grid size-6 place-items-center rounded bg-black/75 text-white hover:bg-black cursor-pointer"
                        title="Move left"
                      >
                        <ArrowLeft className="size-3" />
                      </button>
                    )}
                    {idx < selectedImages.length - 1 && (
                      <button
                        type="button"
                        disabled={creatingCarousel}
                        onClick={() => onMoveSelection(idx, idx + 1)}
                        className="grid size-6 place-items-center rounded bg-black/75 text-white hover:bg-black cursor-pointer"
                        title="Move right"
                      >
                        <ArrowRight className="size-3" />
                      </button>
                    )}
                  </div>
                  {idx > 0 && (
                    <button
                      type="button"
                      disabled={creatingCarousel}
                      onClick={() => onMoveSelection(idx, 0)}
                      className="inline-flex h-6 items-center gap-0.5 rounded bg-black/75 px-1.5 text-[10px] font-semibold text-white hover:bg-primary cursor-pointer"
                      title="Set as Cover"
                    >
                      <Star className="size-2.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">
              Carousel Title <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
            </span>
            <input
              type="text"
              value={carouselTitle}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Enter carousel title..."
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">
              Alt Text <span className="text-xs text-muted-foreground font-normal">(SEO, Optional)</span>
            </span>
            <input
              type="text"
              value={carouselAltText}
              onChange={(e) => onAltTextChange(e.target.value)}
              placeholder="Descriptive alt text for search engines..."
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={carouselKeepOriginals}
              onChange={(e) => onKeepOriginalsChange(e.target.checked)}
              className="rounded border-input text-primary focus:ring-primary"
            />
            <span>Keep original standalone photos in the gallery as well (default merges them into 1 post)</span>
          </label>

          <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-4">
            <button
              type="button"
              disabled={creatingCarousel}
              onClick={onClose}
              className="rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:bg-muted cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={creatingCarousel || selectedImages.length < 2}
              onClick={onPublish}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {creatingCarousel && <Loader2 className="size-3.5 animate-spin" />}
              <span>Publish Carousel ({Math.min(totalSelectedSlides, 20)} slides)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
