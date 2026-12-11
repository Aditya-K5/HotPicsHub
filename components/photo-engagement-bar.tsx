'use client'

import { useState, useEffect, useCallback, useTransition } from 'react'
import { ThumbsUp, ThumbsDown, Eye, Bookmark, FolderPlus } from 'lucide-react'
import { formatMetricCount } from '@/lib/hooks/use-image-reactions'
import { toggleReaction, incrementViewCount, toggleFavorite } from '@/lib/actions/image-actions'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { SaveToCollectionModal } from '@/components/collections/save-to-collection-modal'

interface PhotoEngagementBarProps {
  imageId: string
  photoUrl?: string
  photoTitle?: string
  initialLikes?: number
  initialDislikes?: number
  initialViews?: number
  initialSaved?: boolean
  variant?: 'default' | 'compact' | 'rail'
  className?: string
  autoIncrementView?: boolean
}

const STORAGE_KEY = 'hotpicshub_reactions_v1'

function getSavedVote(id: string): 'like' | 'dislike' | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const map = JSON.parse(raw)
    return map[id] ?? null
  } catch {
    return null
  }
}

function persistVote(id: string, vote: 'like' | 'dislike' | null) {
  if (typeof window === 'undefined') return
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const map = raw ? JSON.parse(raw) : {}
    if (vote) {
      map[id] = vote
    } else {
      delete map[id]
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {}
}

export function PhotoEngagementBar({
  imageId,
  photoUrl,
  photoTitle,
  initialLikes = 0,
  initialDislikes = 0,
  initialViews = 0,
  initialSaved = false,
  variant = 'default',
  className = '',
  autoIncrementView = false,
}: PhotoEngagementBarProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [dislikes, setDislikes] = useState(initialDislikes)
  const [views, setViews] = useState(initialViews)
  const [isSaved, setIsSaved] = useState(initialSaved)
  const [collectOpen, setCollectOpen] = useState(false)
  const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(null)
  const [isPending, startTransition] = useTransition()

  // Hydrate local vote and save status on mount (reusing session caches to avoid Supabase Auth/DB spam)
  useEffect(() => {
    setUserVote(getSavedVote(imageId))
    if (initialSaved) return

    let active = true
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      const user = session?.user
      if (!user || !active) return

      try {
        const raw = sessionStorage.getItem('hph_auth_hydration_v1')
        if (raw) {
          const parsed = JSON.parse(raw)
          if (
            parsed?.userId === user.id &&
            Array.isArray(parsed.favorites) &&
            typeof parsed.ts === 'number' &&
            Date.now() - parsed.ts < 5 * 60 * 1000
          ) {
            if (parsed.favorites.includes(imageId)) setIsSaved(true)
            return
          }
        }
      } catch {}

      supabase
        .from('favorites')
        .select('image_id')
        .eq('user_id', user.id)
        .eq('image_id', imageId)
        .maybeSingle()
        .then(({ data }) => {
          if (active && data) setIsSaved(true)
        })
    })
    return () => {
      active = false
    }
  }, [imageId, initialSaved])

  // Sync if initial props change
  useEffect(() => {
    setLikes(initialLikes)
    setDislikes(initialDislikes)
    setViews(initialViews)
    setIsSaved(initialSaved)
  }, [initialLikes, initialDislikes, initialViews, initialSaved])

  const handleToggleSave = useCallback(async () => {
    setIsSaved((prev) => !prev)
    try {
      const res = await toggleFavorite(imageId)
      if (res?.error) {
        setIsSaved((prev) => !prev)
        toast.error(res.error)
      } else {
        toast.success(res?.isFavorited ? 'Saved to your collection' : 'Removed from saved')
      }
    } catch {
      setIsSaved((prev) => !prev)
      toast.error('Failed to update save status')
    }
  }, [imageId])

  // Auto increment view if requested (e.g. on full photo page load)
  useEffect(() => {
    if (!autoIncrementView || !imageId) return

    // Avoid duplicate increments in same session
    const viewedKey = `viewed_${imageId}`
    if (sessionStorage.getItem(viewedKey)) return
    sessionStorage.setItem(viewedKey, '1')

    setViews((prev) => prev + 1)
    incrementViewCount(imageId).then((res) => {
      if (res?.views) setViews(res.views)
    })
  }, [autoIncrementView, imageId])

  const handleVote = useCallback(
    (action: 'like' | 'dislike') => {
      const prevVote = userVote
      const isCancelling = prevVote === action
      const newVote = isCancelling ? null : action

      // 1. Optimistic UI update
      setUserVote(newVote)
      persistVote(imageId, newVote)

      if (action === 'like') {
        if (isCancelling) {
          setLikes((l) => Math.max(0, l - 1))
        } else {
          setLikes((l) => l + 1)
          if (prevVote === 'dislike') {
            setDislikes((d) => Math.max(0, d - 1))
          }
        }
      } else {
        // Dislike action
        if (isCancelling) {
          setDislikes((d) => Math.max(0, d - 1))
        } else {
          setDislikes((d) => d + 1)
          if (prevVote === 'like') {
            setLikes((l) => Math.max(0, l - 1))
          }
        }
      }

      // 2. Server transition
      startTransition(async () => {
        try {
          const res = await toggleReaction(imageId, action, prevVote)
          if (res?.success) {
            if (typeof res.likesCount === 'number') setLikes(res.likesCount)
            if (typeof res.dislikesCount === 'number') setDislikes(res.dislikesCount)
          }
        } catch (err) {
          console.error('Failed to submit reaction:', err)
        }
      })
    },
    [imageId, userVote]
  )

  // ── Vertical Rail Variant (for Desktop Lightbox modal) ───────────────
  if (variant === 'rail') {
    return (
      <div className={`flex flex-col items-center gap-2.5 rounded-full bg-black/85 md:bg-black/60 p-2 border border-white/10 md:backdrop-blur-md shadow-2xl ${className}`}>
        {/* Like */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => handleVote('like')}
            aria-label="Like this photo"
            className={`grid size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
              userVote === 'like'
                ? 'bg-white/20 text-white shadow-md ring-1 ring-white/30'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <ThumbsUp className={`size-5 transition-transform ${userVote === 'like' ? 'fill-white text-white scale-105' : ''}`} />
          </button>
          <span className="text-[11px] font-semibold text-white/80 tabular-nums select-none mt-1">
            {formatMetricCount(likes)}
          </span>
        </div>

        {/* Dislike */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => handleVote('dislike')}
            aria-label="Dislike this photo"
            className={`grid size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
              userVote === 'dislike'
                ? 'bg-rose-500/20 text-rose-400 shadow-md ring-1 ring-rose-500/30'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <ThumbsDown className={`size-4.5 transition-transform ${userVote === 'dislike' ? 'fill-current text-rose-400 scale-105' : ''}`} />
          </button>
          <span className="text-[11px] font-semibold text-white/80 tabular-nums select-none mt-1">
            {formatMetricCount(dislikes)}
          </span>
        </div>

        {/* Save (Bookmark) */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={isSaved ? 'Remove from saved' : 'Save this photo'}
            className={`grid size-10 place-items-center rounded-full transition-all duration-200 active:scale-90 ${
              isSaved
                ? 'bg-amber-500/20 text-amber-400 shadow-md ring-1 ring-amber-500/30'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
            title={isSaved ? 'Saved' : 'Save'}
          >
            <Bookmark className={`size-5 transition-transform ${isSaved ? 'fill-current text-amber-400 scale-105' : ''}`} />
          </button>
        </div>

        {/* Total Views */}
        <div className="flex flex-col items-center pt-1.5 mt-0.5 border-t border-white/10 w-full">
          <div className="grid size-7 place-items-center text-white/50" title={`${views.toLocaleString()} Total Views`}>
            <Eye className="size-3.5" />
          </div>
          <span className="text-[10px] font-medium text-white/60 tabular-nums select-none -mt-0.5">
            {formatMetricCount(views)}
          </span>
        </div>
      </div>
    )
  }

  // ── Compact Variant (for Mobile Bars & Card Overlays) ─────────────────
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-1.5 rounded-full bg-black/90 md:bg-black/70 md:backdrop-blur-md px-2 py-1 border border-white/15 text-white shadow-md ${className}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            handleVote('like')
          }}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-semibold transition active:scale-95 ${
            userVote === 'like' ? 'text-white bg-white/20' : 'text-white/80 hover:text-white'
          }`}
          title="Like"
        >
          <ThumbsUp className={`size-3.5 ${userVote === 'like' ? 'fill-white text-white' : ''}`} />
          <span className="tabular-nums">{formatMetricCount(likes)}</span>
        </button>

        <span className="text-white/20 select-none">|</span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            handleVote('dislike')
          }}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-semibold transition active:scale-95 ${
            userVote === 'dislike' ? 'text-rose-400 bg-rose-500/20' : 'text-white/80 hover:text-white'
          }`}
          title="Dislike"
        >
          <ThumbsDown className={`size-3.5 ${userVote === 'dislike' ? 'fill-current' : ''}`} />
          <span className="tabular-nums">{formatMetricCount(dislikes)}</span>
        </button>

        <span className="text-white/20 select-none">|</span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            handleToggleSave()
          }}
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-semibold transition active:scale-95 ${
            isSaved ? 'text-amber-400 bg-amber-500/20' : 'text-white/80 hover:text-white'
          }`}
          title={isSaved ? 'Saved' : 'Save'}
        >
          <Bookmark className={`size-3.5 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        <span className="text-white/20 select-none">|</span>

        <div className="flex items-center gap-1 px-1 text-xs font-medium text-white/60" title={`${views.toLocaleString()} views`}>
          <Eye className="size-3.5 text-white/50" />
          <span className="tabular-nums">{formatMetricCount(views)}</span>
        </div>
      </div>
    )
  }

  // ── Default Showcase Variant (Photo detail page & Main Viewers) ─────
  return (
    <div
      className={`flex flex-nowrap sm:flex-wrap items-center justify-between gap-2 sm:gap-3 rounded-2xl border border-border/80 bg-card md:bg-card/60 p-2 sm:px-4 sm:py-3 md:backdrop-blur-md shadow-sm ${className}`}
    >
      {/* Left: Like & Dislike Segmented Controller */}
      <div className="flex items-center gap-0.5 sm:gap-1 rounded-xl bg-muted/50 p-1 border border-border/40 min-w-0">
        {/* Like Button */}
        <button
          type="button"
          onClick={() => handleVote('like')}
          aria-label={`Like photo (${likes} likes)`}
          className={`flex h-8 sm:h-9 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-lg px-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
            userVote === 'like'
              ? 'bg-foreground text-background shadow-sm font-bold'
              : 'text-foreground/80 hover:bg-muted hover:text-foreground'
          }`}
        >
          <ThumbsUp className={`size-4 shrink-0 ${userVote === 'like' ? 'fill-current text-background' : 'text-foreground/80'}`} />
          <span className="tabular-nums">{formatMetricCount(likes)}</span>
          <span className="hidden sm:inline font-normal opacity-80">Like</span>
        </button>

        <div className="h-4 w-px bg-border/60 mx-0.5 shrink-0" />

        {/* Dislike Button */}
        <button
          type="button"
          onClick={() => handleVote('dislike')}
          aria-label={`Dislike photo (${dislikes} dislikes)`}
          className={`flex h-8 sm:h-9 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm font-semibold transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
            userVote === 'dislike'
              ? 'bg-rose-500 text-white shadow-sm font-bold'
              : 'text-foreground/80 hover:bg-muted hover:text-foreground'
          }`}
        >
          <ThumbsDown className={`size-4 shrink-0 ${userVote === 'dislike' ? 'fill-current text-white' : 'text-rose-500'}`} />
          <span className="tabular-nums">{formatMetricCount(dislikes)}</span>
        </button>

        <div className="h-4 w-px bg-border/60 mx-0.5 shrink-0" />

        {/* Save Button */}
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label={isSaved ? 'Remove from saved' : 'Save photo'}
          className={`flex h-8 sm:h-9 items-center gap-2 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm font-semibold transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation ${
            isSaved
              ? 'bg-amber-500 text-white shadow-sm font-bold'
              : 'text-foreground/80 hover:bg-muted hover:text-foreground'
          }`}
          title={isSaved ? 'Saved' : 'Save'}
        >
          <Bookmark className={`size-4 shrink-0 ${isSaved ? 'fill-current text-white' : 'text-amber-500'}`} />
          <span className="hidden sm:inline font-normal opacity-80">{isSaved ? 'Saved' : 'Save'}</span>
        </button>

        {photoUrl && (
          <>
            <div className="h-4 w-px bg-border/60 mx-0.5 shrink-0" />
            <button
              type="button"
              onClick={() => setCollectOpen(true)}
              aria-label="Add to collection"
              className="flex h-8 sm:h-9 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm font-semibold text-foreground/80 hover:bg-muted hover:text-foreground transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
              title="Add to Collection"
            >
              <FolderPlus className="size-4 shrink-0 text-primary" />
              <span className="hidden sm:inline font-normal opacity-80">Collect</span>
            </button>
          </>
        )}
      </div>

      {/* Right: Total Views pill */}
      <div
        className="flex h-9 shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl bg-muted/40 px-2.5 sm:px-3.5 border border-border/40 text-xs sm:text-sm font-medium text-muted-foreground"
        title={`${views.toLocaleString()} Total Views`}
      >
        <Eye className="size-3.5 sm:size-4 shrink-0 text-primary" />
        <span className="tabular-nums font-bold text-foreground">
          {views.toLocaleString()}
        </span>
        <span className="text-muted-foreground text-xs">views</span>
      </div>

      {photoUrl && (
        <SaveToCollectionModal
          open={collectOpen}
          onClose={() => setCollectOpen(false)}
          photoUrl={photoUrl}
          title={photoTitle}
          imageId={imageId}
        />
      )}
    </div>
  )
}
