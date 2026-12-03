'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  MessageSquare,
  Send,
  Trash2,
  Loader2,
  LogIn,
  AlertCircle,
  Star,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  getCommentsForImage,
  addComment,
  deleteComment,
  type PhotoComment,
} from '@/lib/actions/comment-actions'
import { UserRankBadge } from '@/components/user-rank-badge'
import { createClient } from '@/lib/supabase/client'

interface CommentsPanelProps {
  imageId: string
  initialComments?: PhotoComment[]
  isLoggedIn?: boolean
  compact?: boolean
  onCommentCountChange?: (count: number) => void
  className?: string
}

function timeAgo(dateString: string): string {
  try {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return 'Just now'
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    if (days < 30) return `${days}d ago`
    const months = Math.floor(days / 30)
    if (months < 12) return `${months}mo ago`
    return `${Math.floor(months / 12)}y ago`
  } catch {
    return 'Recently'
  }
}

export function CommentsPanel({
  imageId,
  initialComments = [],
  isLoggedIn = false,
  compact = false,
  onCommentCountChange,
  className = '',
}: CommentsPanelProps) {
  const [userLoggedIn, setUserLoggedIn] = useState(isLoggedIn)

  useEffect(() => {
    if (isLoggedIn) {
      setUserLoggedIn(true)
      return
    }
    let isMounted = true
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted && session?.user) {
        setUserLoggedIn(true)
      }
    })
    return () => {
      isMounted = false
    }
  }, [isLoggedIn])
  const [comments, setComments] = useState<PhotoComment[]>(initialComments)
  const [loading, setLoading] = useState(initialComments.length === 0)
  const [submitting, setSubmitting] = useState(false)
  const [content, setContent] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const skipInitialFetchRef = useRef(initialComments.length > 0)

  // Fetch comments on mount (only if SSR did not already provide them) or when imageId changes
  useEffect(() => {
    if (skipInitialFetchRef.current) {
      skipInitialFetchRef.current = false
      setLoading(false)
      return
    }
    let isCancelled = false

    async function load() {
      setLoading(true)
      const res = await getCommentsForImage(imageId)
      if (!isCancelled) {
        if (!res.error) {
          setComments(res.comments)
          onCommentCountChange?.(res.total)
        }
        setLoading(false)
      }
    }

    load()

    return () => {
      isCancelled = true
    }
  }, [imageId])

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = content.trim()
    if (!trimmed) return

    if (!userLoggedIn) {
      toast.error('Please log in to leave a comment')
      return
    }

    setSubmitting(true)

    // Optimistic comment placeholder
    const tempId = `temp-${Date.now()}`
    const optimisticComment: PhotoComment = {
      id: tempId,
      image_id: imageId,
      user_id: 'current-user',
      content: trimmed,
      created_at: new Date().toISOString(),
      isOwner: true,
      canDelete: true,
      author: {
        id: 'current-user',
        name: 'You',
        avatar_url: null,
        role: 'user',
        rank: {
          tier: 1,
          title: 'Novice Contributor',
          badgeColor: 'text-slate-400',
          textColor: 'text-slate-300',
          bgColor: 'bg-slate-500/10',
          borderColor: 'border-slate-500/30',
        },
      },
    }

    setComments((prev) => [optimisticComment, ...prev])
    setContent('')
    onCommentCountChange?.(comments.length + 1)

    const res = await addComment(imageId, trimmed)
    setSubmitting(false)

    if (res.error) {
      // Revert optimistic add
      setComments((prev) => prev.filter((c) => c.id !== tempId))
      onCommentCountChange?.(comments.length)
      toast.error(res.error)
    } else if (res.comment) {
      // Replace optimistic placeholder with confirmed server comment
      setComments((prev) => [res.comment!, ...prev.filter((c) => c.id !== tempId)])
      toast.success('Comment posted! +2 reputation points earned')
    }
  }

  const handleDelete = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return

    setDeletingId(commentId)
    const prevList = [...comments]

    // Optimistic removal
    setComments((prev) => prev.filter((c) => c.id !== commentId))
    onCommentCountChange?.(Math.max(0, comments.length - 1))

    const res = await deleteComment(commentId)
    setDeletingId(null)

    if (res.error) {
      setComments(prevList)
      onCommentCountChange?.(prevList.length)
      toast.error(res.error)
    } else {
      toast.success('Comment deleted')
    }
  }

  return (
    <div className={`flex flex-col h-full bg-background/50 select-text ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3 shrink-0">
        <div className="flex items-center gap-2">
          <MessageSquare className="size-4 text-primary" />
          <h3 className="text-sm font-bold tracking-tight text-foreground">
            Comments
          </h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
            {comments.length}
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground/80 flex items-center gap-1">
          <Star className="size-2.5 text-amber-400" />
          Earn points by commenting
        </span>
      </div>

      {/* Comment Input Form */}
      <div className="border-b border-border/60 p-3 sm:p-4 shrink-0 bg-muted/10">
        {userLoggedIn ? (
          <form onSubmit={handlePost} className="flex flex-col gap-2">
            <div className="relative">
              <textarea
                ref={inputRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts on this photo..."
                rows={compact ? 2 : 3}
                maxLength={1000}
                disabled={submitting}
                className="w-full rounded-xl border border-border/80 bg-background/80 p-2.5 text-xs sm:text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 resize-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault()
                    handlePost(e)
                  }
                }}
              />
              <div className="absolute right-2.5 bottom-2.5 text-[10px] text-muted-foreground/50 tabular-nums">
                {content.length}/1000
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground hidden sm:inline">
                Press <kbd className="font-mono text-[9px] bg-muted px-1 py-0.5 rounded">Ctrl+Enter</kbd> to submit
              </span>
              <button
                type="submit"
                disabled={submitting || !content.trim()}
                className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 disabled:opacity-50 disabled:pointer-events-none active:scale-95"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-3 animate-spin" />
                    <span>Posting...</span>
                  </>
                ) : (
                  <>
                    <Send className="size-3" />
                    <span>Post</span>
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/40 p-3 text-center sm:text-left">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <LogIn className="size-4 text-primary shrink-0" />
              <span>Join the discussion and earn community reputation points.</span>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/30 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition shrink-0"
            >
              Sign In to Comment
            </Link>
          </div>
        )}
      </div>

      {/* Comments List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 overscroll-contain">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2">
            <Loader2 className="size-6 animate-spin text-primary" />
            <span className="text-xs">Loading conversation...</span>
          </div>
        ) : comments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center text-muted-foreground">
            <div className="grid size-12 place-items-center rounded-2xl bg-muted/40 text-muted-foreground/60 mb-2">
              <MessageSquare className="size-6" />
            </div>
            <p className="text-sm font-semibold text-foreground/80">No comments yet</p>
            <p className="text-xs text-muted-foreground max-w-xs mt-1">
              Be the first to share your appreciation or feedback on this photo!
            </p>
          </div>
        ) : (
          comments.map((comment) => {
            const authorInitial = (comment.author.name || 'U').charAt(0).toUpperCase()
            const isDeleting = deletingId === comment.id

            return (
              <div
                key={comment.id}
                className={`group relative flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-muted/30 ${
                  isDeleting ? 'opacity-40 pointer-events-none' : ''
                }`}
              >
                {/* Author Avatar with Rank Ring */}
                <Link
                  href={`/user/${comment.author.id}`}
                  className="shrink-0 group/avatar"
                  title={`View ${comment.author.name}'s profile`}
                >
                  {comment.author.avatar_url ? (
                    <img
                      src={comment.author.avatar_url}
                      alt={comment.author.name || 'User'}
                      className="size-8 sm:size-9 rounded-full object-cover border border-border ring-1 ring-primary/20 group-hover/avatar:ring-primary transition"
                    />
                  ) : (
                    <div className="size-8 sm:size-9 rounded-full bg-gradient-to-tr from-muted to-muted/80 text-foreground font-black text-xs grid place-items-center border border-border select-none group-hover/avatar:border-primary transition">
                      {authorInitial}
                    </div>
                  )}
                </Link>

                {/* Comment Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Link
                      href={`/user/${comment.author.id}`}
                      className="text-xs font-bold text-foreground hover:underline truncate"
                    >
                      {comment.author.name}
                    </Link>

                    {comment.author.role === 'admin' && (
                      <span className="rounded bg-primary/20 border border-primary/30 px-1 py-[1px] text-[8px] font-black uppercase tracking-wider text-primary">
                        Admin
                      </span>
                    )}

                    <UserRankBadge
                      tier={comment.author.rank?.tier}
                      title={comment.author.rank?.title}
                      size="xs"
                    />

                    <span className="text-[10px] text-muted-foreground/60 ml-auto shrink-0 tabular-nums">
                      {timeAgo(comment.created_at)}
                    </span>
                  </div>

                  {/* Comment text */}
                  <p className="mt-1 text-xs sm:text-[13px] text-foreground/90 whitespace-pre-wrap break-words leading-relaxed">
                    {comment.content}
                  </p>
                </div>

                {/* Delete button (Owner or Admin) */}
                {comment.canDelete && (
                  <button
                    type="button"
                    onClick={() => handleDelete(comment.id)}
                    aria-label="Delete comment"
                    title="Delete comment"
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10 rounded-lg shrink-0 self-start"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
