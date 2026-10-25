'use client'

import { ThumbsUp, Eye, ThumbsDown, MessageSquare } from 'lucide-react'

/**
 * Format a counter into human-friendly representation:
 *   0..999       -> "0", "42", "999"
 *   1,000..999K  -> "1K", "1.2K", "125K"
 *   1,000,000+   -> "1M", "1.5M"
 */
export function formatFavoriteCount(count: number): string {
  if (!count || count <= 0) return '0'
  if (count < 1000) return String(count)
  if (count < 1_000_000) {
    const k = count / 1000
    return `${k >= 100 ? Math.round(k) : Math.round(k * 10) / 10}K`
  }
  const m = count / 1_000_000
  return `${Math.round(m * 10) / 10}M`
}

/**
 * Stats counter badge for gallery cards: displays Views, Likes (thumbs up), Dislikes, and Community Comments.
 */
export function FavoriteCountBadge({
  count,
  views,
  dislikes,
  comments,
  className = '',
}: {
  count: number
  views?: number
  dislikes?: number
  comments?: number
  className?: string
}) {
  const hasViews = typeof views === 'number' && views > 0
  const hasLikes = count > 0
  const hasDislikes = typeof dislikes === 'number' && dislikes > 0
  const hasComments = typeof comments === 'number' && comments > 0

  if (!hasLikes && !hasViews && !hasDislikes && !hasComments) return null

  return (
    <div
      className={`pointer-events-none flex items-center gap-2 rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-medium leading-none text-white md:bg-black/60 md:backdrop-blur-md shadow-sm border border-white/10 ${className}`}
    >
      {/* Views */}
      {hasViews && (
        <span className="flex items-center gap-1 text-white/80" title={`${views.toLocaleString()} views`}>
          <Eye className="size-3 text-white/60" aria-hidden="true" />
          <span className="tabular-nums">{formatFavoriteCount(views)}</span>
        </span>
      )}

      {/* Likes */}
      <span className="flex items-center gap-1 text-white" title={`${count.toLocaleString()} likes`}>
        <ThumbsUp className="size-2.5 fill-white text-white" aria-hidden="true" />
        <span className="tabular-nums font-semibold">{formatFavoriteCount(count)}</span>
      </span>

      {/* Comments */}
      {hasComments && (
        <span className="flex items-center gap-1 text-white/90" title={`${comments.toLocaleString()} comments`}>
          <MessageSquare className="size-2.5 text-white/70" aria-hidden="true" />
          <span className="tabular-nums font-semibold">{formatFavoriteCount(comments)}</span>
        </span>
      )}

      {/* Dislikes */}
      {hasDislikes && (
        <span className="flex items-center gap-1 text-white/60" title={`${dislikes.toLocaleString()} dislikes`}>
          <ThumbsDown className="size-2.5 text-white/50" aria-hidden="true" />
          <span className="tabular-nums">{formatFavoriteCount(dislikes)}</span>
        </span>
      )}
    </div>
  )
}
