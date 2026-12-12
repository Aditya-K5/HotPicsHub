'use client'

import type { ReactNode } from 'react'
import { Search, X } from 'lucide-react'
import { ALPHABET } from '@/hooks/use-directory-pagination'

export interface DirectorySortTab<T extends string> {
  key: T
  label: string
  icon: ReactNode
}

export function DirectoryToolbar<T extends string>({
  tabs,
  sortBy,
  onSortChange,
  searchTerm,
  onSearchChange,
  searchPlaceholder,
  searchAriaLabel,
  selectedLetter,
  onLetterChange,
  showNamePrefix = false,
  scrollableTabs = false,
}: {
  tabs: Array<DirectorySortTab<T>>
  sortBy: T
  onSortChange: (key: T) => void
  searchTerm: string
  onSearchChange: (term: string) => void
  searchPlaceholder: string
  searchAriaLabel: string
  selectedLetter: string
  onLetterChange: (letter: string) => void
  showNamePrefix?: boolean
  scrollableTabs?: boolean
}) {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-border/60 bg-muted/40 md:bg-muted/25 p-2.5 sm:p-3 md:backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2.5">
        <div
          className={
            scrollableTabs
              ? 'flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 pr-6 sm:pr-0 scrollbar-none touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none]'
              : 'flex items-center gap-1.5 flex-wrap'
          }
          style={scrollableTabs ? { overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' } : undefined}
        >
          {tabs.map((tab) => {
            const isActive = sortBy === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSortChange(tab.key)}
                className={`inline-flex h-8 sm:h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="relative flex-1 sm:max-w-xs shrink-0">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchAriaLabel}
            className="h-9 w-full rounded-lg border border-border/70 bg-background/80 pl-8 pr-8 text-sm sm:text-xs placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      <div
        className="flex items-center gap-1 overflow-x-auto pt-2 pb-0.5 pr-6 lg:pr-0 border-t border-border/40 scrollbar-none touch-pan-x [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] lg:[mask-image:none]"
        style={{ overscrollBehaviorX: 'contain', WebkitOverflowScrolling: 'touch' }}
      >
        {showNamePrefix && (
          <span className="text-xs font-medium text-muted-foreground shrink-0 mr-1 hidden sm:inline">
            Name:
          </span>
        )}
        {ALPHABET.map((letter) => {
          const isSelected = selectedLetter === letter
          return (
            <button
              key={letter}
              type="button"
              onClick={() => onLetterChange(letter)}
              className={`grid h-8 min-w-[30px] sm:h-7 sm:min-w-[28px] shrink-0 place-items-center rounded-md px-1 text-xs font-bold transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
  )
}
