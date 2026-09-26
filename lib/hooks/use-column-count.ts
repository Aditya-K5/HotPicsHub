'use client'

import { useEffect, useLayoutEffect, useState } from 'react'

// ---------------------------------------------------------------------------
// Responsive column count for the masonry galleries
//
// The masonry is packed in JavaScript (see `distributeIntoColumns`), so the
// component has to know how many columns the viewport will show. These
// breakpoints mirror the Tailwind classes the grid used before:
//
//   2 columns  < 768px   (mobile)
//   3 columns  < 1280px  (tablet / small desktop, where the fixed sidebar
//                         already eats ~72px of width)
//   4 columns  ≥ 1280px  (wide desktop)
// ---------------------------------------------------------------------------

export const GALLERY_COLUMN_QUERIES = [
  { query: '(min-width: 1280px)', columns: 4 },
  { query: '(min-width: 768px)', columns: 3 },
] as const

/**
 * Used for the very first render on both the server and the client. Keeping
 * them identical means hydration matches; the layout effect below then swaps in
 * the real viewport value *before the browser paints*, so no wrong-column-count
 * frame is ever shown.
 */
export const DEFAULT_GALLERY_COLUMNS = 4

// `useLayoutEffect` warns during SSR, `useEffect` is too late on the client.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function readColumnCount(): number {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return DEFAULT_GALLERY_COLUMNS
  }
  for (const { query, columns } of GALLERY_COLUMN_QUERIES) {
    if (window.matchMedia(query).matches) return columns
  }
  return 2
}

/** Number of masonry columns for the current viewport (2, 3 or 4). */
export function useColumnCount(): number {
  const [columnCount, setColumnCount] = useState(DEFAULT_GALLERY_COLUMNS)

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return

    const sync = () => setColumnCount(readColumnCount())
    sync()

    const queries = GALLERY_COLUMN_QUERIES.map(({ query }) => window.matchMedia(query))
    queries.forEach((mq) => mq.addEventListener('change', sync))
    return () => queries.forEach((mq) => mq.removeEventListener('change', sync))
  }, [])

  return columnCount
}
