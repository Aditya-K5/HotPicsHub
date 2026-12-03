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
      className={`relative overflow-hidden rounded-xl border border-border/80 bg-black ${className}`}
    >
      <Link
        href={href}
        className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Subtle Reddit-style blurred ambient fill behind tall/narrow photos */}
        <img
          src={photos[safeIndex]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl"
        />
        <img
          src={photos[safeIndex]}
          alt={`${title}${hasMultiple ? ` (${safeIndex + 1} of ${photos.length})` : ''}`}
          loading="lazy"
          className="relative z-10 max-h-[520px] w-full object-contain mx-auto"
        />
      </Link>

      {hasMultiple && (
        <>
          {/* Top-right counter */}
          <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm tabular-nums">
            {safeIndex + 1} / {photos.length}
          </span>

          {/* Left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/85 active:translate-y-[calc(-50%+1px)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>

          {/* Right arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 grid size-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/85 active:translate-y-[calc(-50%+1px)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Bottom dots */}
          <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1.5 backdrop-blur-sm">
            {photos.slice(0, 12).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View photo ${i + 1}`}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setIndex(i)
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === safeIndex ? 'w-3 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
