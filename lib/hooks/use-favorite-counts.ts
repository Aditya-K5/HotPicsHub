'use client'

import { useCallback, useEffect, useState } from 'react'

/**
 * Client favorite counter.
 *
 * Keeps a map of image id -> favorites count, initialized from the
 * server-rendered/cached image list. Optimistically updates on toggle (`applyDelta`)
 * and reconciles with the authoritative value returned by the server (`setCount`).
 *
 * Deliberately avoids opening a global Postgres Realtime subscription on `public.images`
 * so idle browsers and view-count updates do not flood Supabase Realtime log ingestion.
 */
export function useFavoriteCounts(
  images: Array<{ id: string; favorites_count?: number }>
) {
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {}
    for (const img of images) map[img.id] = img.favorites_count ?? 0
    return map
  })

  // Absorb images that arrive later (search results, infinite-scroll pages)
  // without clobbering live counts we may already have received.
  useEffect(() => {
    setCounts((prev) => {
      let changed = false
      const next = { ...prev }
      for (const img of images) {
        if (!(img.id in next)) {
          next[img.id] = img.favorites_count ?? 0
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [images])

  /** Optimistically add/subtract 1 for the current user's own toggle. */
  const applyDelta = useCallback((id: string, delta: number) => {
    setCounts((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }))
  }, [])

  /** Reconcile with the authoritative value returned by the server. */
  const setCount = useCallback((id: string, count: number) => {
    setCounts((prev) => (prev[id] === count ? prev : { ...prev, [id]: count }))
  }, [])

  return { counts, applyDelta, setCount }
}
