'use client'

import { useState, useMemo } from 'react'
import { CreatorCard, type CreatorCardData } from '@/components/creator-card'
import { DirectoryToolbar, type DirectorySortTab } from '@/components/directory-toolbar'
import { filterBySearchAndLetter, useDirectoryPagination } from '@/hooks/use-directory-pagination'
import { Video, ArrowDownAZ, Image as ImageIcon, RotateCcw } from 'lucide-react'

type SortOption = 'popular' | 'alphabetical'

const CREATOR_SORT_TABS: Array<DirectorySortTab<SortOption>> = [
  { key: 'alphabetical', label: 'A–Z', icon: <ArrowDownAZ className="size-3.5 shrink-0" /> },
  { key: 'popular', label: 'Most Photos', icon: <ImageIcon className="size-3.5 shrink-0" /> },
]

export function CreatorGrid({
  creators: initialCreators,
}: {
  creators: CreatorCardData[]
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [sortBy, setSortBy] = useState<SortOption>('alphabetical')

  const filteredCreators = useMemo(() => {
    const result = [...filterBySearchAndLetter(initialCreators, searchTerm, selectedLetter)]
    if (sortBy === 'popular') {
      result.sort((a, b) => b.image_count - a.image_count)
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }
    return result
  }, [initialCreators, searchTerm, selectedLetter, sortBy])

  const { visibleItems: renderedCreators, hasMore: hasMoreCreators, sentinelRef, loadMore } =
    useDirectoryPagination(filteredCreators, [searchTerm, selectedLetter, sortBy])

  const hasActiveFilters = searchTerm.trim() !== '' || selectedLetter !== 'ALL' || sortBy !== 'alphabetical'

  function resetFilters() {
    setSearchTerm('')
    setSelectedLetter('ALL')
    setSortBy('alphabetical')
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      <DirectoryToolbar
        tabs={CREATOR_SORT_TABS}
        sortBy={sortBy}
        onSortChange={setSortBy}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Search creators..."
        searchAriaLabel="Search creators in list"
        selectedLetter={selectedLetter}
        onLetterChange={setSelectedLetter}
      />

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
                onClick={loadMore}
                className="mt-1 text-xs text-muted-foreground/80 underline hover:text-foreground sm:hidden"
              >
                Click to load more
              </button>
            </div>
          )}

          {filteredCreators.length > 24 && (
            <noscript
              dangerouslySetInnerHTML={{
                __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More creators in this directory:</p><div class="flex flex-wrap gap-2">${filteredCreators
                  .slice(24)
                  .map((c) => `<a href="/creator/${encodeURIComponent(c.slug)}" class="underline hover:text-foreground">${c.name.replace(/[<>&]/g, '')}</a>`)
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
