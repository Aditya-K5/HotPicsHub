'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { PinchZoomImage } from '@/components/pinch-zoom-image'
import type { ExtraImageItem } from '@/lib/utils/gallery-photos'

export function PhotoSetViewer({
  photos,
  alt,
}: {
  photos: ExtraImageItem[]
  alt: string
}) {
  const [index, setIndex] = useState(0)
  const safeIdx = Math.min(index, Math.max(0, photos.length - 1))
  const current = photos[safeIdx]
  const hasMultiple = photos.length > 1

  if (!current) return null

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="relative w-full rounded-2xl overflow-hidden border border-border/80 bg-black/60 shadow-2xl flex items-center justify-center min-h-[420px] max-h-[85vh]">
        <PinchZoomImage className="w-full flex items-center justify-center">
          <CldImage
            key={current.url}
            src={current.url}
            alt={hasMultiple ? `${alt} (${safeIdx + 1} of ${photos.length})` : alt}
            width={current.width || 1200}
            height={current.height || 1600}
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="max-h-[85vh] w-auto h-auto object-contain mx-auto"
            priority={safeIdx === 0}
          />
        </PinchZoomImage>

        {hasMultiple && (
          <>
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/75 border border-white/15 px-3 py-1 text-xs font-semibold text-white tabular-nums">
              <Images className="size-3.5" />
              {safeIdx + 1} / {photos.length}
            </span>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev <= 0 ? photos.length - 1 : prev - 1))}
              aria-label="Previous photo in set"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/80 border border-white/20 text-white hover:bg-black/95 transition cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev >= photos.length - 1 ? 0 : prev + 1))}
              aria-label="Next photo in set"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-black/80 border border-white/20 text-white hover:bg-black/95 transition cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {photos.map((photo, idx) => (
            <button
              key={photo.url}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`relative size-16 shrink-0 overflow-hidden rounded-lg border transition cursor-pointer ${
                idx === safeIdx
                  ? 'border-primary ring-2 ring-primary/40'
                  : 'border-border/60 opacity-70 hover:opacity-100'
              }`}
            >
              <CldImage
                src={photo.url}
                alt={`${alt} thumbnail ${idx + 1}`}
                width={120}
                height={120}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
