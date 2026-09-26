'use client'

import * as React from 'react'
import { distributeIntoColumns } from '@/lib/utils'
import { useColumnCount } from '@/lib/hooks/use-column-count'

// ---------------------------------------------------------------------------
// Base shimmer block — accepts both className AND style
// ---------------------------------------------------------------------------
export function Skeleton({
  className = '',
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <div
      style={style}
      className={`relative overflow-hidden rounded-lg bg-muted/80 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.6s_ease-in-out_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/8 before:to-transparent dark:before:via-white/5 ${className}`}
    />
  )
}

// ---------------------------------------------------------------------------
// Single masonry image skeleton — varied heights mimic real photo cards
// ---------------------------------------------------------------------------
const HEIGHTS = [260, 350, 290, 390, 230, 320, 370, 250, 310, 280, 340, 220]

export function ImageSkeleton({ index = 0 }: { index?: number }) {
  const height = HEIGHTS[index % HEIGHTS.length]
  return (
    <div className="mb-3 break-inside-avoid md:mb-4">
      <Skeleton
        className="w-full rounded-[16px] border border-border/30"
        style={{ height }}
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Masonry grid of image skeletons — matches real gallery columns exactly
// ---------------------------------------------------------------------------
export function ImageGridSkeleton({ count = 12 }: { count?: number }) {
  const columnCount = useColumnCount()

  // Pack the placeholders with the same shortest-column rule as the real
  // gallery and the same height profile, so the loading silhouette — including
  // the ragged bottom edge — matches the wall that replaces it.
  const columns = React.useMemo(() => {
    const placeholders = Array.from({ length: count }, (_, i) => i)
    return distributeIntoColumns(
      placeholders,
      columnCount,
      (index) => HEIGHTS[index % HEIGHTS.length] / 320
    )
  }, [count, columnCount])

  return (
    <div className="flex gap-3 md:gap-4">
      {columns.map((column, columnIdx) => (
        <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
          {column.map(({ item: index }) => (
            <ImageSkeleton key={index} index={index} />
          ))}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model card skeleton — portrait 3/4 matching real ModelCard
// ---------------------------------------------------------------------------
export function ModelCardSkeleton() {
  return (
    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '3/4' }} />
  )
}

// ---------------------------------------------------------------------------
// Model grid skeleton
// ---------------------------------------------------------------------------
export function ModelGridSkeleton({ count = 15 }: { count?: number }) {
  return (
    <div className="space-y-6">
      {/* Toolbar skeleton */}
      <div className="rounded-xl border border-border/40 bg-muted/20 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24 rounded-lg" />
            <Skeleton className="h-8 w-20 rounded-lg" />
            <Skeleton className="h-8 w-24 rounded-lg hidden sm:block" />
          </div>
          <Skeleton className="h-9 w-48 rounded-lg" />
        </div>
        <Skeleton className="h-6 w-full rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
        {Array.from({ length: count }).map((_, i) => (
          <ModelCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Category card skeleton — 16/10
// ---------------------------------------------------------------------------
export function CategoryCardSkeleton() {
  return (
    <Skeleton className="w-full rounded-xl" style={{ aspectRatio: '16/10' }} />
  )
}

// ---------------------------------------------------------------------------
// Category grid skeleton
// ---------------------------------------------------------------------------
export function CategoryGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <CategoryCardSkeleton key={i} />
      ))}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page header skeleton
// ---------------------------------------------------------------------------
export function PageHeaderSkeleton({ withCount = true }: { withCount?: boolean }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <Skeleton className="h-9 w-48 md:h-10" />
      {withCount && <Skeleton className="h-4 w-20" />}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Model detail header skeleton
// ---------------------------------------------------------------------------
export function ModelHeaderSkeleton() {
  return (
    <header className="border-b border-border/60 bg-background">
      <div className="mx-auto max-w-[1500px] px-4 py-6 md:px-8">
        <Skeleton className="mb-4 h-4 w-24" />
        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <Skeleton className="size-20 shrink-0 rounded-xl" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-8 w-48 md:h-9 md:w-64" />
              <Skeleton className="h-4 w-72" />
              <Skeleton className="h-4 w-56" />
            </div>
          </div>
          <div className="sm:ml-auto flex flex-col gap-2 min-w-[200px] rounded-xl border border-border/40 bg-muted/30 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-6">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

// ---------------------------------------------------------------------------
// Full app shell skeleton — header + sidebar + slot for page content
// ---------------------------------------------------------------------------
export function AppShellSkeleton({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 md:justify-start md:gap-6 md:px-6">
          <Skeleton className="size-9 shrink-0 rounded-full md:hidden" />
          <div className="flex flex-1 items-center justify-center md:flex-none md:justify-start">
            <Skeleton className="h-6 w-28 shrink-0 rounded-md" />
          </div>
          <Skeleton className="mx-auto hidden h-10 w-full max-w-xl rounded-lg md:block" />
          <div className="flex shrink-0 items-center gap-2">
            <Skeleton className="size-9 rounded-full md:hidden" />
            <Skeleton className="hidden h-8 w-16 rounded-full md:block" />
            <Skeleton className="size-9 rounded-full" />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        {/* Sidebar */}
        <div className="hidden w-[72px] shrink-0 border-r border-border/60 md:block">
          <div className="flex flex-col items-center gap-3 py-4 px-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="size-12 rounded-xl" />
            ))}
          </div>
        </div>
        {/* Page content */}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
