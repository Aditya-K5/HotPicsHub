'use client'

import { useState, useMemo, useEffect } from 'react'
import { ModelCard, type ModelCardData } from '@/components/model-card'
import { createClient } from '@/lib/supabase/client'
import { DirectoryToolbar, type DirectorySortTab } from '@/components/directory-toolbar'
import { filterBySearchAndLetter, useDirectoryPagination } from '@/hooks/use-directory-pagination'
import { User, Flame, TrendingUp, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'trending' | 'photos' | 'alphabetical'

const MODEL_SORT_TABS: Array<DirectorySortTab<SortOption>> = [
  { key: 'popular', label: 'Most Popular', icon: <Flame className="size-3.5 shrink-0" /> },
  { key: 'trending', label: 'Trending', icon: <TrendingUp className="size-3.5 shrink-0" /> },
  { key: 'photos', label: 'Most Photos', icon: <ImageIcon className="size-3.5 shrink-0" /> },
  { key: 'alphabetical', label: 'A to Z', icon: <ArrowDownAZ className="size-3.5 shrink-0" /> },
]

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

  useEffect(() => {
    setIsAdmin(isAdminProp)
  }, [isAdminProp])

  useEffect(() => {
    if (isAdminProp) return
    let active = true

    async function checkClientAdmin() {
      try {
        const supabase = createClient()
        const {
          data: { session },
        } = await supabase.auth.getSession()
        if (!session?.user || !active) return

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()

        if (active && profile?.role === 'admin') {
          setIsAdmin(true)
        }
      } catch {
        // Silently ignore for regular visitors
      }
    }

    checkClientAdmin()
    return () => {
      active = false
    }
  }, [isAdminProp])

  const rankedModels = useMemo(() => {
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

  const filteredModels = useMemo(() => {
    const result = [...filterBySearchAndLetter(rankedModels, searchTerm, selectedLetter)]

    switch (sortBy) {
      case 'popular':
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
        result.sort((a, b) => {
          const aViews = a.pornhub_views ?? (a.pornhub_rank ? (1000 - a.pornhub_rank) * 1_000_000 : 0)
          const bViews = b.pornhub_views ?? (b.pornhub_rank ? (1000 - b.pornhub_rank) * 1_000_000 : 0)
          const aScore = aViews / 10_000_000 + a.image_count * 5
          const bScore = bViews / 10_000_000 + b.image_count * 5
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

  const { visibleItems: renderedModels, hasMore: hasMoreModels, sentinelRef, loadMore } =
    useDirectoryPagination(filteredModels, [searchTerm, selectedLetter, sortBy])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'popular'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('popular')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <DirectoryToolbar
        tabs={MODEL_SORT_TABS}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search pornstars..."
        searchAriaLabel="Search pornstars"
        selectedLetter={selectedLetter}
        onLetterChange={setSelectedLetter}
        showNamePrefix
        scrollableTabs
      />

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
                onClick={loadMore}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {filteredModels.length > 24 && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More pornstars in this directory:</p><div class="flex flex-wrap gap-2">${filteredModels
                  .slice(24)
                  .map((m) => `<a href="/models/${encodeURIComponent(m.slug)}" class="underline hover:text-foreground">${m.name.replace(/[<>&]/g, '')}</a>`)
                  .join(' ')}</div></div>`,
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
