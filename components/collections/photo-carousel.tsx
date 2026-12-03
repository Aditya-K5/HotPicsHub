'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function PhotoCarousel({
  photos,
  title,
  href,
  className = '',
}: {
  photos: string[]
  title: string
  href: string
  className?: string
}) {
  const [index, setIndex] = useState(0)
  if (photos.length === 0) return null

  const safeIndex = Math.min(index, photos.length - 1)
  const hasMultiple = photos.length > 1

  function handlePrev(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIndex((prev) => (prev <= 0 ? photos.length - 1 : prev - 1))
  }

  function handleNext(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIndex((prev) => (prev >= photos.length - 1 ? 0 : prev + 1))
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-border bg-background ${className}`}
    >
      <Link
        href={href}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img
          src={photos[safeIndex]}
          alt={`${title}${hasMultiple ? ` (${safeIndex + 1} of ${photos.length})` : ''}`}
          loading="lazy"
          className="max-h-[460px] w-full object-contain mx-auto"
        />
      </Link>

      {hasMultiple && (
        <>
          {/* Top-right counter */}
          <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-black/75 px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
            {safeIndex + 1} / {photos.length}
          </span>

          {/* Left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-black/75 text-white hover:bg-black/90 active:translate-y-[calc(-50%+1px)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* Right arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-black/75 text-white hover:bg-black/90 active:translate-y-[calc(-50%+1px)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Bottom dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1.5">
            {photos.slice(0, 10).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View photo ${i + 1}`}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setIndex(i)
                }}
                className={`size-1.5 rounded-full transition-colors cursor-pointer ${
                  i === safeIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
