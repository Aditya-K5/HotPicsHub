'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { ModelCard, type ModelCardData } from '@/components/model-card'
import { createClient } from '@/lib/supabase/client'
import { User, Search, X, SlidersHorizontal, Flame, TrendingUp, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'trending' | 'photos' | 'alphabetical'

const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), '#']

export function ModelGrid({
  models: initialModels,
  isAdmin: isAdminProp = false,
}: {
  models: ModelCardData[]
  isAdmin?: boolean
}) {
  const [isAdmin, setIsAdmin] = useState(isAdminProp)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [sortBy, setSortBy] = useState<SortOption>('popular')

  // Keep isAdmin synchronized with server prop
  useEffect(() => {
    setIsAdmin(isAdminProp)
  }, [isAdminProp])

  // Fallback check for client-side authenticated admin session
  useEffect(() => {
    if (isAdminProp) return

    async function checkClientAdmin() {
      try {
        const supabase = createClient()
        const { data: { session } } = await supabase.auth.getSession()
        if (!session?.user) return

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()

        if (profile?.role === 'admin') {
          setIsAdmin(true)
        }
      } catch {
        // Silently ignore for regular visitors
      }
    }

    checkClientAdmin()
  }, [isAdminProp])

  // Calculate base rankings based on pornhub_rank, falling back to image_count
  const rankedModels = useMemo(() => {
    // Models with official pornhub_rank come first in numerical order (1..N)
    // Followed by unranked models sorted by image_count descending
    const sorted = [...initialModels].sort((a, b) => {
      const aRank = a.pornhub_rank
      const bRank = b.pornhub_rank
      if (aRank != null && bRank != null) return aRank - bRank
      if (aRank != null) return -1
      if (bRank != null) return 1
      return b.image_count - a.image_count
    })

    return sorted.map((model, idx) => ({
      ...model,
      rank: idx + 1,
    }))
  }, [initialModels])

  // Filter & Sort
  const filteredModels = useMemo(() => {
    let result = [...rankedModels]

    // 1. Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim()
      result = result.filter((m) => m.name.toLowerCase().includes(q))
    }

    // 2. Letter filter
    if (selectedLetter !== 'ALL') {
      if (selectedLetter === '#') {
        // Non-alphabet starting characters (numbers, symbols)
        result = result.filter((m) => !/^[a-zA-Z]/.test(m.name.trim()))
      } else {
        result = result.filter((m) =>
          m.name.trim().toUpperCase().startsWith(selectedLetter)
        )
      }
    }

    // 3. Sorting
    switch (sortBy) {
      case 'popular':
        // Default: ordered by PornHub verified rank (ascending)
        result.sort((a, b) => {
          const aRank = a.pornhub_rank
          const bRank = b.pornhub_rank
          if (aRank != null && bRank != null) return aRank - bRank
          if (aRank != null) return -1
          if (bRank != null) return 1
          return b.image_count - a.image_count
        })
        break
      case 'trending':
        // Trending: Models with high views or recent engagement + photo catalog
        result.sort((a, b) => {
          const aViews = a.pornhub_views ?? (a.pornhub_rank ? (1000 - a.pornhub_rank) * 1_000_000 : 0)
          const bViews = b.pornhub_views ?? (b.pornhub_rank ? (1000 - b.pornhub_rank) * 1_000_000 : 0)
          const aScore = (aViews / 10_000_000) + (a.image_count * 5)
          const bScore = (bViews / 10_000_000) + (b.image_count * 5)
          return bScore - aScore
        })
        break
      case 'photos':
        result.sort((a, b) => b.image_count - a.image_count)
        break
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    return result
  }, [rankedModels, searchTerm, selectedLetter, sortBy])

  // Progressive batch loading: render initial 24 models to protect crawl budget & mobile memory
  const INITIAL_BATCH_SIZE = 24
  const BATCH_INCREMENT = 24
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE)
  }, [searchTerm, selectedLetter, sortBy])

  const renderedModels = useMemo(() => {
    return filteredModels.slice(0, visibleCount)
  }, [filteredModels, visibleCount])

  const hasMoreModels = visibleCount < filteredModels.length
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMoreModels) return
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredModels.length))
        }
      },
      { rootMargin: '1000px 0px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMoreModels, filteredModels.length])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'popular'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('popular')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* ── PornHub Toolbar: Sort Tabs + In-page Search ────────────────── */}
      <div className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-border/60 bg-muted/40 md:backdrop-blur-sm p-2.5 sm:p-3">
        {/* Row 1: Sort Tabs & Search Box */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
          {/* Sorting Tabs */}
          <div 
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 pr-6 sm:pr-0 scrollbar-none touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none]"
            style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
          >
            <button
              type="button"
              onClick={() => setSortBy('popular')}
              className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                sortBy === 'popular'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Flame className="size-3.5 shrink-0" />
              <span>Most Popular</span>
            </button>

            <button
              type="button"
              onClick={() => setSortBy('trending')}
              className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                sortBy === 'trending'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <TrendingUp className="size-3.5 shrink-0" />
              <span>Trending</span>
            </button>

            <button
              type="button"
              onClick={() => setSortBy('photos')}
              className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                sortBy === 'photos'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <ImageIcon className="size-3.5 shrink-0" />
              <span>Most Photos</span>
            </button>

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
              <span>A to Z</span>
            </button>
          </div>

          {/* In-page Model Search */}
          <div className="relative w-full sm:w-56 md:w-64 shrink-0">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search pornstars..."
              className="h-9 w-full rounded-lg border border-border/70 bg-background/80 pl-8 pr-8 text-sm sm:text-xs outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/30 focus:ring-2 focus:ring-ring/15"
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

        {/* Row 2: PornHub A–Z Filter Bar */}
        <div 
          className="flex items-center gap-1 overflow-x-auto border-t border-border/40 pt-2 pb-0.5 pr-6 lg:pr-0 scrollbar-none touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] lg:[mask-image:none]"
          style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
        >
          <span className="text-xs font-medium text-muted-foreground shrink-0 mr-1 hidden sm:inline">
            Name:
          </span>
          {ALPHABET.map((letter) => {
            const isActive = selectedLetter === letter
            return (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`grid min-w-[30px] h-8 sm:min-w-[28px] sm:h-7 place-items-center rounded px-1 text-xs font-bold transition-colors shrink-0 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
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

      {/* ── Active Filter Bar & Results Count ─────────────────────────── */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span>
            Showing <strong className="font-semibold text-foreground">{filteredModels.length}</strong> of{' '}
            <strong className="font-semibold text-foreground">{initialModels.length}</strong> pornstars
          </span>
          {selectedLetter !== 'ALL' && (
            <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-foreground">
              Letter {selectedLetter}
            </span>
          )}
          {searchTerm.trim() && (
            <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-foreground">
              &quot;{searchTerm}&quot;
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
          >
            <RotateCcw className="size-3" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* ── Empty State ──────────────────────────────────────────────── */}
      {filteredModels.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card/40 py-16 text-center px-4">
          <div className="grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground">
            <User className="size-6" />
          </div>
          <div>
            <p className="font-semibold text-foreground">No pornstars found</p>
            <p className="mt-1 text-xs text-muted-foreground max-w-sm">
              No performers matched your selected filters. Try changing your search query or alphabetical selection.
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground transition hover:opacity-90"
            >
              <RotateCcw className="size-3.5" />
              <span>Clear all filters</span>
            </button>
          )}
        </div>
      ) : (
        /* ── Models Grid (2-col mobile, 3-4 col tablet, 4-5 col desktop) ─ */
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-3.5 md:gap-4 touch-pan-y">
            {renderedModels.map((model, idx) => (
              <ModelCard 
                key={model.id} 
                model={model} 
                isAdmin={isAdmin}
                isPriority={idx < 4}
                isAboveTheFold={idx < 6}
              />
            ))}
          </div>

          {/* ── Progressive Batch Loading Sentinel & Spinner ──────── */}
          {hasMoreModels && (
            <div
              ref={sentinelRef}
              className="my-4 sm:my-6 flex flex-col items-center justify-center gap-1.5 py-2"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <span>Loading more pornstars... ({renderedModels.length} of {filteredModels.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredModels.length))}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {/* Non-JS crawler fallback: crawlable links to all pornstars */}
          {filteredModels.length > INITIAL_BATCH_SIZE && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More pornstars in this directory:</p><div class="flex flex-wrap gap-2">${filteredModels
                  .slice(INITIAL_BATCH_SIZE)
                  .map((m) => `<a href="/models/${m.slug}" class="underline hover:text-foreground">${m.name}</a>`)
                  .join(' ')}</div></div>`,
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
