'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Square, Grid2X2, Grid3X3, Check, ChevronDown } from 'lucide-react'
import { type GalleryGridSize, GRID_CONFIGS } from '@/lib/hooks/use-column-count'

export interface GridSizeSelectorProps {
  value: GalleryGridSize
  onChange: (size: GalleryGridSize) => void
  className?: string
  showLabel?: boolean
}

interface GridOption {
  key: GalleryGridSize
  label: string
  description: string
  columnsSummary: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  iconBg: string
}

const GRID_OPTIONS: GridOption[] = [
  {
    key: 'large',
    label: 'Large',
    description: 'Fewer & larger photos with maximum detail',
    columnsSummary: '1–3 cols',
    icon: Square,
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-400/10',
  },
  {
    key: 'normal',
    label: 'Normal',
    description: 'Balanced layout for standard browsing',
    columnsSummary: '2–4 cols',
    icon: Grid2X2,
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-400/10',
  },
  {
    key: 'compact',
    label: 'Compact',
    description: 'High-density grid to scan more at once',
    columnsSummary: '3–6 cols',
    icon: Grid3X3,
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-400/10',
  },
]

const NEXT_SIZE_MAP: Record<GalleryGridSize, GalleryGridSize> = {
  normal: 'large',
  large: 'compact',
  compact: 'normal',
}

export function GridSizeSelector({
  value,
  onChange,
  className = '',
  showLabel = true,
}: GridSizeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const activeOption = GRID_OPTIONS.find((opt) => opt.key === value) || GRID_OPTIONS[1]
  const ActiveIcon = activeOption.icon

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  // Quick keyboard shortcut: pressing 'g' cycles grid density when not in an input
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if (e.key === 'g' || e.key === 'G') {
        const target = e.target as HTMLElement | null
        const tag = target?.tagName?.toLowerCase()
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target?.isContentEditable
        ) {
          return
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return
        e.preventDefault()
        onChange(NEXT_SIZE_MAP[value] || 'normal')
      }
    }
    window.addEventListener('keydown', handleGlobalKey)
    return () => window.removeEventListener('keydown', handleGlobalKey)
  }, [value, onChange])

  const handleSelect = useCallback(
    (size: GalleryGridSize) => {
      onChange(size)
      setIsOpen(false)
    },
    [onChange]
  )

  return (
    <div className={`relative shrink-0 ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-muted/60 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
        aria-label="Change gallery grid size"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        title={`Gallery grid size: ${activeOption.label} (Press G to toggle)`}
      >
        <ActiveIcon className="size-3.5 text-foreground/80 shrink-0" />
        {showLabel && (
          <span className="flex items-center gap-1">
            <span className="hidden sm:inline">Grid:</span>
            <strong className="font-semibold text-foreground">{activeOption.label}</strong>
          </span>
        )}
        <ChevronDown
          className={`size-3 shrink-0 text-muted-foreground transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 top-full mt-1.5 z-40 w-56 overflow-hidden rounded-xl border border-border/80 bg-popover md:bg-popover/95 p-1 shadow-xl md:backdrop-blur-md animate-in fade-in-0 zoom-in-95"
          role="listbox"
          aria-label="Select gallery grid size"
        >
          <div className="flex items-center justify-between px-2.5 py-1.5 text-xs font-medium text-muted-foreground/80 border-b border-border/40 mb-1">
            <span>Grid density</span>
            <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[9px] font-mono font-medium text-muted-foreground">
              G
            </kbd>
          </div>

          <div className="space-y-0.5">
            {GRID_OPTIONS.map((opt) => {
              const Icon = opt.icon
              const isSelected = value === opt.key

              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelect(opt.key)}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                    isSelected
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-md ${opt.iconBg}`}
                    >
                      <Icon className={`size-3.5 ${opt.iconColor}`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-foreground">{opt.label}</span>
                        <span className="rounded bg-muted px-1 py-0.2 text-[9px] text-muted-foreground">
                          {opt.columnsSummary}
                        </span>
                      </div>
                      <span className="block text-[10px] text-muted-foreground truncate leading-tight mt-0.5">
                        {opt.description}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <Check className="size-3.5 text-foreground shrink-0 ml-1" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
