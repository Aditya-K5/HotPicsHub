'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export interface SimilarCelebrity {
  id: string
  name: string
  slug: string
  thumbnail_url?: string | null
}

interface CelebritySimilarNavProps {
  celebrities: SimilarCelebrity[]
}

export function CelebritySimilarNav({ celebrities }: CelebritySimilarNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, celebrities])

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = Math.min(el.clientWidth * 0.7, 360)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  if (!celebrities || celebrities.length === 0) return null

  return (
    <div className="mt-2.5 sm:mt-3 border-t border-border/30 pt-2 sm:pt-2.5">
      <div className="flex items-center justify-between mb-1.5 px-0.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
          Other Famous Celebrities
        </span>
        <Link
          href="/celebrity"
          className="text-[11px] text-muted-foreground/70 hover:text-foreground transition-colors"
        >
          View all →
        </Link>
      </div>

      <div className="relative group/carousel">
        {/* Left Arrow Button (Desktop hover) */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}

        {/* Left Gradient Fade */}
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex items-center gap-2.5 overflow-x-auto py-0.5 scrollbar-none touch-pan-x select-none"
          style={{
            scrollSnapType: 'x proximity',
            WebkitOverflowScrolling: 'touch',
            overscrollBehaviorX: 'contain',
            scrollBehavior: 'smooth',
          }}
        >
          {celebrities.map((rc) => (
            <Link
              key={rc.id}
              href={`/celebrity/${rc.slug}`}
              className="group relative flex flex-col items-center shrink-0 select-none cursor-pointer focus:outline-none active:scale-95 transition-transform duration-150"
              style={{
                width: 72,
                height: 100,
                scrollSnapAlign: 'start',
              }}
            >
              {/* Inner Avatar: 64x64 expanding to 64x96 capsule */}
              <div
                className="relative z-[1] flex justify-center items-center shrink-0 overflow-hidden w-[64px] h-[64px] group-hover:h-[96px] group-focus-visible:h-[96px] rounded-full before:absolute before:inset-0 before:z-[1] before:rounded-full before:border before:border-solid before:border-white/10 group-hover:before:border-white/30 transition-[height] duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.65)] will-change-[height]"
                style={{
                  transform: 'translateZ(0)',
                }}
              >
                {rc.thumbnail_url ? (
                  <CldImage
                    src={rc.thumbnail_url}
                    alt={`${rc.name} profile`}
                    fill
                    sizes="64px"
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground/60 bg-muted">👤</div>
                )}
              </div>

              {/* Celebrity Name */}
              <span className="absolute bottom-1 left-0 right-0 w-full text-[10.5px] font-normal text-center truncate text-muted-foreground/80 tracking-tight transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 pointer-events-none px-0.5">
                {rc.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Right Gradient Fade */}
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background via-background/60 to-transparent z-20 transition-opacity duration-300" />
        )}

        {/* Right Arrow Button (Desktop hover) */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-3 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border/80 text-foreground shadow-md transition-all duration-200 hover:bg-background hover:scale-110 active:scale-95"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
