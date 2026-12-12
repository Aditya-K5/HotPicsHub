'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), '#'] as const

export function filterBySearchAndLetter<T extends { name: string }>(
  items: T[],
  searchTerm: string,
  selectedLetter: string
): T[] {
  let result = items

  if (searchTerm.trim()) {
    const q = searchTerm.toLowerCase().trim()
    result = result.filter((item) => item.name.toLowerCase().includes(q))
  }

  if (selectedLetter !== 'ALL') {
    if (selectedLetter === '#') {
      result = result.filter((item) => !/^[a-zA-Z]/.test(item.name.trim()))
    } else {
      result = result.filter((item) =>
        item.name.trim().toUpperCase().startsWith(selectedLetter)
      )
    }
  }

  return result
}

export function useDirectoryPagination<T>(
  filteredItems: T[],
  resetDeps: readonly unknown[],
  initialBatchSize = 24,
  batchIncrement = 24
) {
  const [visibleCount, setVisibleCount] = useState(initialBatchSize)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setVisibleCount(initialBatchSize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, resetDeps)

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  )

  const hasMore = visibleCount < filteredItems.length

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + batchIncrement, filteredItems.length))
  }, [batchIncrement, filteredItems.length])

  useEffect(() => {
    if (!hasMore) return
    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + batchIncrement, filteredItems.length))
        }
      },
      { rootMargin: '1000px 0px' }
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMore, batchIncrement, filteredItems.length])

  return {
    visibleItems,
    visibleCount,
    hasMore,
    sentinelRef,
    loadMore,
  }
}
