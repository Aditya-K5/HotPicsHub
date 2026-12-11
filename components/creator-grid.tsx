'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { CreatorCard, type CreatorCardData } from '@/components/creator-card'
import { Video, Search, X, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'alphabetical'

const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), '#']

export function CreatorGrid({
  creators: initialCreators,
}: {
  creators: CreatorCardData[]
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [sortBy, setSortBy] = useState<SortOption>('alphabetical')

  // Filter & Sort
  const filteredCreators = useMemo(() => {
    let result = [...initialCreators]

    // 1. Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim()
      result = result.filter((c) => c.name.toLowerCase().includes(q))
    }

    // 2. Letter filter
    if (selectedLetter !== 'ALL') {
      if (selectedLetter === '#') {
        result = result.filter((c) => !/^[a-zA-Z]/.test(c.name.trim()))
      } else {
        result = result.filter((c) =>
          c.name.trim().toUpperCase().startsWith(selectedLetter)
        )
      }
    }

    // 3. Sorting
    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.image_count - a.image_count)
        break
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    return result
  }, [initialCreators, searchTerm, selectedLetter, sortBy])

  // Progressive batch loading: render initial 24 creators to protect crawl budget & mobile memory
  const INITIAL_BATCH_SIZE = 24
  const BATCH_INCREMENT = 24
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE)
  }, [searchTerm, selectedLetter, sortBy])

  const renderedCreators = useMemo(() => {
    return filteredCreators.slice(0, visibleCount)
  }, [filteredCreators, visibleCount])

  const hasMoreCreators = visibleCount < filteredCreators.length
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMoreCreators) return
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCreators.length))
        }
      },
      { rootMargin: '1000px 0px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMoreCreators, filteredCreators.length])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'alphabetical'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('alphabetical')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* ── Toolbar: Sort Tabs + In-page Search ────────────────── */}
      <div className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-border/60 bg-muted/40 md:bg-muted/25 p-2.5 sm:p-3 md:backdrop-blur-sm">
        {/* Row 1: Sort Tabs & Search Box */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
          {/* Sorting Tabs */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSortBy('alphabetical')}
              className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                sortBy === 'alphabetical'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ArrowDownAZ className="size-3.5 shrink-0" />
              <span>A–Z</span>
            </button>

            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                sortBy === 'popular'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ImageIcon className="size-3.5 shrink-0" />
              <span>Most Photos</span>
            </button>
          </div>

          {/* In-page Creator Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search creators..."
              aria-label="Search creators in list"
              className="h-9 w-full rounded-lg border border-border/60 bg-background/80 py-1 pl-8 pr-8 text-sm sm:text-xs placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Alphabet Quick-Bar */}
        <div
          className="flex items-center gap-1 overflow-x-auto pt-2 pb-0.5 pr-6 lg:pr-0 border-t border-border/40 scrollbar-none touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] lg:[mask-image:none]"
          style={{ overscrollBehaviorX: 'contain' }}
        >
          {ALPHABET.map((letter) => {
            const isSelected = selectedLetter === letter
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`flex h-8 min-w-[30px] sm:h-7 sm:min-w-[28px] shrink-0 items-center justify-center rounded-md px-1 text-xs font-bold transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {letter}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Results Info Bar ────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-0.5 text-xs text-muted-foreground">
        <p>
          Showing <span className="font-semibold text-foreground">{filteredCreators.length}</span>{' '}
          {filteredCreators.length === 1 ? 'creator' : 'creators'}
          {hasActiveFilters && ' (filtered)'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <RotateCcw className="size-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* ── Grid of Creators ─────────────────────────────────────── */}
      {filteredCreators.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-3.5 md:gap-4">
            {renderedCreators.map((creator, idx) => (
              <CreatorCard 
                key={creator.id} 
                creator={creator} 
                isPriority={idx < 4}
                isAboveTheFold={idx < 6}
              />
            ))}
          </div>

          {/* ── Progressive Batch Loading Sentinel & Spinner ──────── */}
          {hasMoreCreators && (
            <div
              ref={sentinelRef}
              className="my-4 sm:my-6 flex flex-col items-center justify-center gap-1.5 py-2"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span>Loading more creators... ({renderedCreators.length} of {filteredCreators.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredCreators.length))}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {/* Non-JS crawler fallback: crawlable links to all creators */}
          {filteredCreators.length > INITIAL_BATCH_SIZE && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More creators in this directory:</p><div class="flex flex-wrap gap-2">${filteredCreators
                  .slice(INITIAL_BATCH_SIZE)
                  .map((c) => `<a href="/creator/${c.slug}" class="underline hover:text-foreground">${c.name}</a>`)
                  .join(' ')}</div></div>`,
              }}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-muted/20 py-16 px-4 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-3">
            <Video className="size-6" />
          </div>
          <h3 className="text-base font-semibold">No creators found</h3>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            {searchTerm
              ? `No creators match "${searchTerm}". Try a different name or clear your filters.`
              : 'There are no creators matching your selected letter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow transition hover:bg-primary/90"
          >
            <RotateCcw className="size-3.5" />
            <span>Show all creators</span>
          </button>
        </div>
      )}
    </div>
  )
}
