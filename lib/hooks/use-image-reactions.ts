'use client'

import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toggleReaction as serverToggleReaction } from '@/lib/actions/image-actions'

export type ImageReactionType = 'like' | 'dislike' | null

export interface ImageStats {
  likes: number
  dislikes: number
  views: number
}

const STORAGE_KEY = 'hotpicshub_reactions_v1'

function getLocalReactions(): Record<string, 'like' | 'dislike'> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveLocalReaction(imageId: string, reaction: 'like' | 'dislike' | null) {
  if (typeof window === 'undefined') return
  try {
    const current = getLocalReactions()
    if (reaction) {
      current[imageId] = reaction
    } else {
      delete current[imageId]
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current))
  } catch {}
}

/**
 * Format any counter into human-friendly representation:
 *   0..999       -> "0", "42", "999"
 *   1,000..999K  -> "1K", "1.2K", "125K"
 *   1,000,000+   -> "1M", "1.5M"
 */
export function formatMetricCount(count: number): string {
  if (!count || count <= 0) return '0'
  if (count < 1000) return count.toLocaleString()
  if (count < 1_000_000) {
    const k = count / 1000
    return `${k >= 100 ? Math.round(k) : (Math.round(k * 10) / 10).toFixed(k % 1 === 0 ? 0 : 1)}K`
  }
  const m = count / 1_000_000
  return `${(Math.round(m * 10) / 10).toFixed(m % 1 === 0 ? 0 : 1)}M`
}

/**
 * Hook for managing likes, dislikes, total views, and user reactions with Realtime synchronization.
 */
export function useImageReactions(
  initialImages: Array<{
    id: string
    favorites_count?: number
    dislikes_count?: number
    views?: number
  }> = []
) {
  const [reactions, setReactions] = useState<Record<string, 'like' | 'dislike'>>({})
  const [stats, setStats] = useState<Record<string, ImageStats>>(() => {
    const map: Record<string, ImageStats> = {}
    for (const img of initialImages) {
      map[img.id] = {
        likes: img.favorites_count ?? 0,
        dislikes: img.dislikes_count ?? 0,
        views: img.views ?? 0,
      }
    }
    return map
  })

  // Hydrate local reactions from storage on mount
  useEffect(() => {
    setReactions(getLocalReactions())
  }, [])

  // Absorb incoming images dynamically (pagination, infinite scroll, filtering)
  useEffect(() => {
    setStats((prev) => {
      let changed = false
      const next = { ...prev }
      for (const img of initialImages) {
        if (!next[img.id]) {
          next[img.id] = {
            likes: img.favorites_count ?? 0,
            dislikes: img.dislikes_count ?? 0,
            views: img.views ?? 0,
          }
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [initialImages])

  // Realtime subscription for multi-client view & reaction updates
  useEffect(() => {
    const supabase = createClient()
    const channel = supabase
      .channel('image-metrics-sync')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'images' },
        (payload) => {
          const row = payload.new as any
          if (row && typeof row.id === 'string') {
            setStats((prev) => {
              const current = prev[row.id] ?? { likes: 0, dislikes: 0, views: 0 }
              const updatedLikes = typeof row.favorites_count === 'number' ? row.favorites_count : current.likes
              const updatedDislikes = typeof row.dislikes_count === 'number' ? row.dislikes_count : current.dislikes
              const updatedViews = typeof row.views === 'number' ? row.views : current.views

              if (
                current.likes === updatedLikes &&
                current.dislikes === updatedDislikes &&
                current.views === updatedViews
              ) {
                return prev
              }

              return {
                ...prev,
                [row.id]: {
                  likes: updatedLikes,
                  dislikes: updatedDislikes,
                  views: updatedViews,
                },
              }
            })
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  /**
   * Handle user voting (like or dislike) with immediate optimistic local UI update.
   */
  const handleVote = useCallback(
    async (imageId: string, targetReaction: 'like' | 'dislike') => {
      const prevReaction = reactions[imageId] ?? null
      const isRemoving = prevReaction === targetReaction
      const newReaction: ImageReactionType = isRemoving ? null : targetReaction

      // Optimistically update reactions
      setReactions((prev) => {
        const next = { ...prev }
        if (newReaction) {
          next[imageId] = newReaction
        } else {
          delete next[imageId]
        }
        return next
      })
      saveLocalReaction(imageId, newReaction)

      // Optimistically update counts
      setStats((prev) => {
        const current = prev[imageId] ?? { likes: 0, dislikes: 0, views: 0 }
        let nextLikes = current.likes
        let nextDislikes = current.dislikes

        if (targetReaction === 'like') {
          if (isRemoving) {
            nextLikes = Math.max(0, nextLikes - 1)
          } else {
            nextLikes += 1
            if (prevReaction === 'dislike') {
              nextDislikes = Math.max(0, nextDislikes - 1)
            }
          }
        } else {
          // targetReaction === 'dislike'
          if (isRemoving) {
            nextDislikes = Math.max(0, nextDislikes - 1)
          } else {
            nextDislikes += 1
            if (prevReaction === 'like') {
              nextLikes = Math.max(0, nextLikes - 1)
            }
          }
        }

        return {
          ...prev,
          [imageId]: {
            ...current,
            likes: nextLikes,
            dislikes: nextDislikes,
          },
        }
      })

      // Send to server in background
      try {
        const res = await serverToggleReaction(imageId, targetReaction, prevReaction)
        if (res.success) {
          if (typeof res.likesCount === 'number' && typeof res.dislikesCount === 'number') {
            setStats((prev) => ({
              ...prev,
              [imageId]: {
                likes: res.likesCount!,
                dislikes: res.dislikesCount!,
                views: prev[imageId]?.views ?? 0,
              },
            }))
          }
        }
      } catch (err) {
        console.error('Error recording reaction:', err)
      }
    },
    [reactions]
  )

  /**
   * Optimistically update view count when an image is opened
   */
  const recordView = useCallback((imageId: string) => {
    setStats((prev) => {
      const current = prev[imageId] ?? { likes: 0, dislikes: 0, views: 0 }
      return {
        ...prev,
        [imageId]: {
          ...current,
          views: current.views + 1,
        },
      }
    })
  }, [])

  return {
    reactions,
    stats,
    handleVote,
    recordView,
  }
}
