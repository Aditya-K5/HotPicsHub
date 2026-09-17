'use client'

import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

/**
 * Realtime favorite counter.
 *
 * Keeps a map of image id -> favorites count, initialized from the
 * server-rendered image list and then kept live via a Supabase Realtime
 * subscription on `public.images` UPDATE events (the `favorites_count`
 * column is maintained by the `sync_favorites_count` trigger — see
 * favorites-counter-migration.sql). Because the realtime channel listens on
 * the `images` table, every visitor sees other users' favorite counts change
 * live, not just their own.
 *
 * `applyDelta` is used for optimistic local updates when the current user
 * toggles a favorite; `setCount` reconciles with the authoritative value
 * returned by the server after the toggle completes.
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

  // Realtime subscription: favorites_count changes made by ANY user.
  useEffect(() => {
    const supabase = createClient()
    const channel = supabase
      .channel('favorite-counts')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'images' },
        (payload) => {
          const row = payload.new as { id?: string; favorites_count?: number } | null
          if (
            row &&
            typeof row.id === 'string' &&
            typeof row.favorites_count === 'number'
          ) {
            const id = row.id
            const count = row.favorites_count
            setCounts((prev) =>
              prev[id] === count ? prev : { ...prev, [id]: count }
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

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
