'use client'

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Check, User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

export type DiscoverySectionKey = 'all' | 'pornstar' | 'bollywood' | 'creators'

export type DiscoveryItem = {
  id: string
  name: string
  slug: string
  thumbnail_url?: string | null
  href: string
  kind: 'pornstar' | 'bollywood' | 'creator' | 'category' | 'tag'
}

export type HomeDiscoveryData = {
  pornstars: DiscoveryItem[]
  bollywood: DiscoveryItem[]
  creators: DiscoveryItem[]
  categories: DiscoveryItem[]
  tags: DiscoveryItem[]
}

const SECTION_OPTIONS: Array<{ key: DiscoverySectionKey; label: string }> = [
  { key: 'all', label: 'Trending' },
  { key: 'pornstar', label: 'Pornstar' },
  { key: 'bollywood', label: 'Bollywood' },
  { key: 'creators', label: 'Creators' },
]

const AvatarStripTrack = memo(function AvatarStripTrack({
  items,
  section,
  activeEntitySlug,
  onSelectEntity,
}: {
  items: DiscoveryItem[]
  section: DiscoverySectionKey
  activeEntitySlug: string
  onSelectEntity: (item: DiscoveryItem) => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const startSentinelRef = useRef<HTMLSpanElement>(null)
  const endSentinelRef = useRef<HTMLSpanElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  // Reset scroll to start when switching between Pornstar / Bollywood / Creators
  useEffect(() => {
    const el = scrollRef.current
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' })
    }
  }, [section])

  // Zero-reflow scroll edge detection via IntersectionObserver on edge sentinels
  useEffect(() => {
    const root = scrollRef.current
    const startEl = startSentinelRef.current
    const endEl = endSentinelRef.current
    if (!root || !startEl || !endEl) return

    if (typeof IntersectionObserver === 'undefined') {
      const checkFallback = () => {
        setCanScrollLeft(root.scrollLeft > 4)
        setCanScrollRight(root.scrollLeft < root.scrollWidth - root.clientWidth - 4)
      }
      checkFallback()
      root.addEventListener('scroll', checkFallback, { passive: true })
      window.addEventListener('resize', checkFallback)
      return () => {
        root.removeEventListener('scroll', checkFallback)
        window.removeEventListener('resize', checkFallback)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === startEl) {
            setCanScrollLeft(!entry.isIntersecting)
          } else if (entry.target === endEl) {
            setCanScrollRight(!entry.isIntersecting)
          }
        }
      },
      {
        root,
        threshold: 0.9,
        rootMargin: '0px 2px 0px 2px',
      }
    )

    observer.observe(startEl)
    observer.observe(endEl)
    return () => observer.disconnect()
  }, [items])

  const scrollAvatars = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scrollAmount = Math.min(el.clientWidth * 0.72, 420)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }, [])

  return (
    <div
      className="relative min-w-0 flex-1"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${section} models`}
    >
      {/* Left Edge Gradient Fade */}
      {canScrollLeft && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 w-10 bg-gradient-to-r from-background via-background/75 to-transparent"
        />
      )}

      {/* Left Scroll Arrow (Beeg style translucent pill) */}
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollAvatars('left')}
          aria-label="Scroll previous"
          className="absolute left-1 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-primary/85 text-primary-foreground border border-white/15 backdrop-blur-md shadow-lg transition-transform duration-150 hover:bg-primary hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
        >
          <ChevronLeft className="size-4 stroke-[2.25]" />
        </button>
      )}

      {/* Horizontal Scroll Track — compact Beeg strip with ModelSimilarNav capsule zoom */}
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto py-0.5 scrollbar-none touch-pan-x select-none motion-safe:scroll-smooth"
        style={{
          scrollSnapType: 'x proximity',
          overscrollBehaviorX: 'contain',
        }}
      >
        <span
          ref={startSentinelRef}
          aria-hidden="true"
          className="shrink-0 w-px h-px -mr-2 pointer-events-none"
        />

        {items.map((item) => {
          const isSelected = activeEntitySlug.toLowerCase() === item.slug.toLowerCase()

          return (
            <button
              key={`${item.kind}-${item.id}`}
              type="button"
              onClick={() => onSelectEntity(item)}
              aria-pressed={isSelected}
              title={item.name}
              className="group relative flex flex-col items-center shrink-0 select-none cursor-pointer focus-visible:outline-none active:scale-95 transition-transform duration-150 touch-manipulation"
              style={{
                width: 68,
                height: 88,
                scrollSnapAlign: 'start',
              }}
            >
              {/* 60x60 circular avatar expanding to 60x86 capsule on hover */}
              <div
                className={`relative z-[1] flex justify-center items-center shrink-0 overflow-hidden w-[60px] h-[60px] group-hover:h-[86px] group-focus-visible:h-[86px] rounded-full transition-[height] duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:shadow-[0_8px_22px_rgba(0,0,0,0.7)] will-change-[height] ${
                  isSelected
                    ? 'before:absolute before:inset-0 before:z-[2] before:rounded-full before:border-2 before:border-primary'
                    : 'before:absolute before:inset-0 before:z-[1] before:rounded-full before:border before:border-solid before:border-white/15 group-hover:before:border-white/35'
                }`}
                style={{ transform: 'translateZ(0)' }}
              >
                {item.thumbnail_url ? (
                  <CldImage
                    src={item.thumbnail_url}
                    alt={`${item.name} profile`}
                    fill
                    loading="lazy"
                    sizes="60px"
                    className="w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                    <User className="size-5" />
                  </div>
                )}
              </div>

              <span
                className={`absolute bottom-0.5 left-0 right-0 w-full text-[11px] leading-tight text-center truncate tracking-tight transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 pointer-events-none px-0.5 ${
                  isSelected
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground/85 font-normal'
                }`}
              >
                {item.name}
              </span>
            </button>
          )
        })}

        <span
          ref={endSentinelRef}
          aria-hidden="true"
          className="shrink-0 w-px h-px -ml-2 pointer-events-none"
        />
      </div>

      {/* Right Edge Gradient Fade */}
      {canScrollRight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-12 bg-gradient-to-l from-background via-background/80 to-transparent"
        />
      )}

      {/* Right Scroll Arrow (Beeg style translucent pill) */}
      {canScrollRight && (
        <button
          type="button"
          onClick={() => scrollAvatars('right')}
          aria-label="Scroll next"
          className="absolute right-1 top-[30px] -translate-y-1/2 z-30 hidden md:grid size-8 place-items-center rounded-full bg-primary/85 text-primary-foreground border border-white/15 backdrop-blur-md shadow-lg transition-transform duration-150 hover:bg-primary hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
        >
          <ChevronRight className="size-4 stroke-[2.25]" />
        </button>
      )}
    </div>
  )
})

export function HomeDiscoveryNav({
  data,
  section,
  activeEntitySlug,
  activeCategory,
  activeQuery,
  loading = false,
  onSelectSection,
  onSelectEntity,
  onSelectCategory,
  onQuickSearch,
}: {
  data: HomeDiscoveryData
  section: DiscoverySectionKey
  activeEntitySlug: string
  activeCategory: string
  activeQuery: string
  loading?: boolean
  onSelectSection: (section: DiscoverySectionKey) => void
  onSelectEntity: (item: DiscoveryItem) => void
  onSelectCategory: (categoryName: string) => void
  onQuickSearch: (term: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    function onOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', onOutsideClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onOutsideClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const mixedHashtags = useMemo(() => {
    const out: DiscoveryItem[] = []
    const seen = new Set<string>()
    const pools = [
      data.bollywood.slice(0, 4),
      data.pornstars.slice(0, 5),
      data.categories.slice(0, 6),
      data.tags.slice(0, 6),
      data.creators.slice(0, 3),
    ]
    const maxLen = Math.max(...pools.map((p) => p.length))
    for (let i = 0; i < maxLen; i++) {
      for (const pool of pools) {
        const item = pool[i]
        if (!item) continue
        const key = item.name.trim().toLowerCase()
        if (seen.has(key)) continue
        seen.add(key)
        out.push(item)
      }
    }
    return out.slice(0, 20)
  }, [data])

  const activeItems: DiscoveryItem[] = useMemo(() => {
    switch (section) {
      case 'pornstar':
        return data.pornstars
      case 'bollywood':
        return data.bollywood
      case 'creators':
        return data.creators
      case 'all':
      default:
        return mixedHashtags
    }
  }, [section, data, mixedHashtags])

  const activeSectionLabel =
    SECTION_OPTIONS.find((opt) => opt.key === section)?.label ?? 'Trending'

  const showAvatarRow = section !== 'all'

  return (
    <nav
      aria-label="Quick discovery navigation"
      className={
        showAvatarRow
          ? 'mb-4 border-y border-border/40 py-2'
          : 'mb-4 rounded-2xl border border-border bg-card px-2 py-2 sm:px-3 sm:py-2.5'
      }
    >
      <div className={`flex gap-2 sm:gap-3 ${showAvatarRow ? 'items-start' : 'items-center'}`}>
        {/* Left Dropdown Selector */}
        <div
          ref={dropdownRef}
          className={`relative shrink-0 ${showAvatarRow ? 'mt-[12px]' : ''}`}
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-3 sm:px-3.5 text-xs font-semibold text-background transition-opacity hover:opacity-90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer whitespace-nowrap ${
              loading ? 'opacity-85' : ''
            }`}
          >
            <span>{activeSectionLabel}</span>
            <ChevronDown
              className={`size-3.5 motion-safe:transition-transform motion-reduce:transition-none ${
                menuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label="Choose discovery category"
              className="absolute left-0 top-full mt-2 z-40 w-44 rounded-2xl border border-border bg-popover p-1.5 shadow-xl"
            >
              {SECTION_OPTIONS.map((opt) => {
                const isSelected = section === opt.key
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectSection(opt.key)
                      setMenuOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-primary-foreground font-semibold'
                        : 'text-foreground/85 hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="size-3.5" />}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Right: Hashtag Strip OR Beeg-Style Circular Avatar Strip */}
        {!showAvatarRow ? (
          <div
            className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 pr-6 touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)]"
            style={{ overscrollBehaviorX: 'contain' }}
          >
            {activeItems.map((item) => {
              const isCategoryMatch =
                item.kind === 'category' &&
                activeCategory.toLowerCase() === item.name.toLowerCase()
              const isQueryMatch =
                item.kind === 'tag' &&
                activeQuery.toLowerCase() === item.name.toLowerCase()
              const isActive = isCategoryMatch || isQueryMatch

              return (
                <button
                  key={`${item.kind}-${item.id}`}
                  type="button"
                  onClick={() => {
                    if (item.kind === 'pornstar' || item.kind === 'bollywood' || item.kind === 'creator') {
                      onSelectEntity(item)
                    } else if (item.kind === 'category') {
                      onSelectCategory(isCategoryMatch ? '' : item.name)
                    } else {
                      onQuickSearch(isQueryMatch ? '' : item.name)
                    }
                  }}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap touch-manipulation cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  #{item.name}
                </button>
              )
            })}
          </div>
        ) : (
          <AvatarStripTrack
            items={activeItems}
            section={section}
            activeEntitySlug={activeEntitySlug}
            onSelectEntity={onSelectEntity}
          />
        )}
      </div>
    </nav>
  )
}
