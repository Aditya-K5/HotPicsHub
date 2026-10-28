'use client'

import { useEffect, useLayoutEffect, useState, useCallback } from 'react'

// ---------------------------------------------------------------------------
// Responsive column count for the masonry galleries with grid size support
//
// The masonry is packed in JavaScript (see `distributeIntoColumns`), so the
// component has to know how many columns the viewport will show.
// Users can choose between 'compact', 'normal', and 'large' grid density.
// ---------------------------------------------------------------------------

export type GalleryGridSize = 'compact' | 'normal' | 'large'

export const GALLERY_GRID_STORAGE_KEY = 'hph_gallery_grid_size'
export const GALLERY_GRID_CHANGE_EVENT = 'hph-grid-size-change'
export const DEFAULT_GALLERY_GRID_SIZE: GalleryGridSize = 'normal'

export const GRID_CONFIGS: Record<
  GalleryGridSize,
  {
    queries: readonly { query: string; columns: number }[]
    defaultColumns: number
  }
> = {
  large: {
    queries: [
      { query: '(min-width: 1280px)', columns: 3 },
      { query: '(min-width: 768px)', columns: 2 },
    ],
    defaultColumns: 1, // mobile < 768px: 1 column
  },
  normal: {
    queries: [
      { query: '(min-width: 1280px)', columns: 4 },
      { query: '(min-width: 768px)', columns: 3 },
    ],
    defaultColumns: 2, // mobile < 768px: 2 columns
  },
  compact: {
    queries: [
      { query: '(min-width: 1536px)', columns: 6 },
      { query: '(min-width: 1280px)', columns: 5 },
      { query: '(min-width: 768px)', columns: 4 },
    ],
    defaultColumns: 3, // mobile < 768px: 3 columns
  },
}

export const GALLERY_COLUMN_QUERIES = GRID_CONFIGS.normal.queries

/**
 * Used for the very first render on both the server and the client. Keeping
 * them identical means hydration matches; the layout effect below then swaps in
 * the real viewport value *before the browser paints*, so no wrong-column-count
 * frame is ever shown.
 */
export const DEFAULT_GALLERY_COLUMNS = 2

// `useLayoutEffect` warns during SSR, `useEffect` is too late on the client.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function readStoredGridSize(): GalleryGridSize {
  if (typeof window === 'undefined') return DEFAULT_GALLERY_GRID_SIZE
  try {
    const saved = localStorage.getItem(GALLERY_GRID_STORAGE_KEY)
    if (saved === 'compact' || saved === 'normal' || saved === 'large') {
      return saved
    }
  } catch {}
  return DEFAULT_GALLERY_GRID_SIZE
}

export function writeStoredGridSize(size: GalleryGridSize): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(GALLERY_GRID_STORAGE_KEY, size)
    window.dispatchEvent(new CustomEvent(GALLERY_GRID_CHANGE_EVENT, { detail: size }))
  } catch {}
}

export function readColumnCount(size: GalleryGridSize = 'normal'): number {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return DEFAULT_GALLERY_COLUMNS
  }
  const config = GRID_CONFIGS[size] || GRID_CONFIGS.normal
  for (const { query, columns } of config.queries) {
    if (window.matchMedia(query).matches) return columns
  }
  return config.defaultColumns
}

/** Reactive hook for reading and updating the persistent gallery grid size preference. */
export function useGalleryGridSize(): [GalleryGridSize, (size: GalleryGridSize) => void] {
  const [gridSize, setGridSize] = useState<GalleryGridSize>(DEFAULT_GALLERY_GRID_SIZE)

  useIsomorphicLayoutEffect(() => {
    setGridSize(readStoredGridSize())

    const handleCustomChange = (e: Event) => {
      const customEvent = e as CustomEvent<GalleryGridSize>
      if (
        customEvent.detail &&
        (customEvent.detail === 'compact' ||
          customEvent.detail === 'normal' ||
          customEvent.detail === 'large')
      ) {
        setGridSize(customEvent.detail)
      }
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === GALLERY_GRID_STORAGE_KEY) {
        setGridSize(readStoredGridSize())
      }
    }

    window.addEventListener(GALLERY_GRID_CHANGE_EVENT, handleCustomChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(GALLERY_GRID_CHANGE_EVENT, handleCustomChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const setSize = useCallback((newSize: GalleryGridSize) => {
    setGridSize(newSize)
    writeStoredGridSize(newSize)
  }, [])

  return [gridSize, setSize]
}

/** Number of masonry columns for the current viewport and grid density. */
export function useColumnCount(overrideGridSize?: GalleryGridSize): number {
  const [storedGridSize] = useGalleryGridSize()
  const activeGridSize = overrideGridSize || storedGridSize
  const [columnCount, setColumnCount] = useState(DEFAULT_GALLERY_COLUMNS)

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return

    const sync = () => setColumnCount(readColumnCount(activeGridSize))
    sync()

    const config = GRID_CONFIGS[activeGridSize] || GRID_CONFIGS.normal
    const queries = config.queries.map(({ query }) => window.matchMedia(query))
    queries.forEach((mq) => mq.addEventListener('change', sync))
    return () => queries.forEach((mq) => mq.removeEventListener('change', sync))
  }, [activeGridSize])

  return columnCount
}
