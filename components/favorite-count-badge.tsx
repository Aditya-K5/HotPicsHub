'use client'

import { Heart } from 'lucide-react'

/**
 * Format a favorite count the way Instagram formats likes:
 *   0..999      -> "0", "42", "999"
 *   1_000..1M   -> "1K", "1.2K", "125K"
 *   1M+         -> "1M", "1.5M"
 */
export function formatFavoriteCount(count: number): string {
  if (count < 1000) return String(count)
  if (count < 1_000_000) {
    const k = count / 1000
    return `${k >= 100 ? Math.round(k) : Math.round(k * 10) / 10}K`
  }
  const m = count / 1_000_000
  return `${Math.round(m * 10) / 10}M`
}

/**
 * Instagram-style favorite counter badge: a heart icon plus the number of
 * users who favorited the image. Renders nothing while the count is zero.
 * The parent must be `relative` — the badge is absolutely positioned and its
 * offset comes via the `className` prop (e.g. "bottom-3 left-3").
 */
export function FavoriteCountBadge({
  count,
  className = '',
}: {
  count: number
  className?: string
}) {
  if (!count || count <= 0) return null
  return (
    <div
      className={`pointer-events-none flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium leading-none text-white md:bg-black/55 md:backdrop-blur-sm ${className}`}
      aria-label={`${count} ${count === 1 ? 'favorite' : 'favorites'}`}
    >
      <Heart className="size-3 fill-current text-rose-400" aria-hidden="true" />
      <span className="tabular-nums">{formatFavoriteCount(count)}</span>
    </div>
  )
}
