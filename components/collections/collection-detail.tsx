'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  ArrowBigUp,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Film,
  Flag,
  Globe,
  Image as ImageIcon,
  ImagePlus,
  Link2,
  LinkIcon,
  Loader2,
  Lock,
  MessageSquare,
  Send,
  Settings,
  Share2,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react'
import type {
  CollectionCommentItem,
  CollectionDetailData,
  CollectionItem,
  CollectionVisibility,
} from '@/lib/data/collection-queries'
import {
  addCollectionComment,
  addLinkToCollection,
  addPhotoUrlToCollection,
  addTextToCollection,
  cloneCollection,
  deleteCollection,
  deleteCollectionComment,
  deleteCollectionItem,
  incrementCollectionView,
  reorderCollectionItem,
  reportCollectionContent,
  setCollectionCover,
  toggleCollectionLike,
  toggleFollowUser,
  updateCollection,
} from '@/lib/actions/collection-actions'
import { parseRedgifsUrl } from '@/lib/utils/redgifs'
import { RedgifsEmbed } from '@/components/collections/redgifs-embed'

const VISIBILITY_BADGE: Record<
  CollectionVisibility,
  { label: string; icon: React.ElementType; className: string }
> = {
  public: {
    label: 'Public',
    icon: Globe,
    className: 'border-border bg-muted text-foreground',
  },
  unlisted: {
    label: 'Unlisted (Shareable Link)',
    icon: Link2,
    className: 'border-border bg-muted text-muted-foreground',
  },
  private: {
    label: 'Private',
    icon: Lock,
    className: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
}

function getHostname(url: string | null): string {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function formatRelativeDate(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 60) return mins <= 1 ? 'Just now' : `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return new Date(iso).toLocaleDateString()
}

export function CollectionDetail({
  initialData,
  isLoggedIn = false,
  currentUserId = null,
  backHref = '/collections',
  backLabel = 'Collections',
}: {
  initialData: CollectionDetailData
  isLoggedIn?: boolean
  currentUserId?: string | null
  backHref?: string
  backLabel?: string
}) {
  const router = useRouter()
  const [collection, setCollection] = useState(initialData)
  const [items, setItems] = useState<CollectionItem[]>(initialData.items)
  const [comments, setComments] = useState<CollectionCommentItem[]>(initialData.comments || [])
  const [filter, setFilter] = useState<'all' | 'photo' | 'link' | 'redgif' | 'text'>('all')
  const [lightboxPhoto, setLightboxPhoto] = useState<CollectionItem | null>(null)

  const [isLiked, setIsLiked] = useState(initialData.isLiked)
  const [likesCount, setLikesCount] = useState(initialData.likes_count || 0)
  const [viewsCount, setViewsCount] = useState(initialData.views || 0)
  const [isFollowing, setIsFollowing] = useState(initialData.isFollowingOwner)
  const [followerCount, setFollowerCount] = useState(initialData.followerCount || 0)

  const [addLinkOpen, setAddLinkOpen] = useState(false)
  const [addPhotoOpen, setAddPhotoOpen] = useState(false)
  const [addTextOpen, setAddTextOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [reportTarget, setReportTarget] = useState<{ itemId?: string } | null>(null)

  const [linkUrl, setLinkUrl] = useState('')
  const [linkTitle, setLinkTitle] = useState('')
  const [linkNote, setLinkNote] = useState('')
  const detectedRedgif = useMemo(() => parseRedgifsUrl(linkUrl), [linkUrl])

  const [textTitle, setTextTitle] = useState('')
  const [textBody, setTextBody] = useState('')

  const [photoMode, setPhotoMode] = useState<'upload' | 'url'>('upload')
  const [photoFiles, setPhotoFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoTitle, setPhotoTitle] = useState('')
  const [photoNote, setPhotoNote] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [editTitle, setEditTitle] = useState(initialData.title)
  const [editBody, setEditBody] = useState(initialData.body || initialData.description || '')
  const [editTags, setEditTags] = useState((initialData.tags || []).join(', '))
  const [editVisibility, setEditVisibility] = useState<CollectionVisibility>(initialData.visibility)

  const [reportReason, setReportReason] = useState('broken_link')
  const [reportDetails, setReportDetails] = useState('')

  const [commentText, setCommentText] = useState('')
  const [commentSort, setCommentSort] = useState<'newest' | 'oldest'>('newest')

  const isCommunityView = backHref === '/community'
  const sortedComments = useMemo(() => {
    const list = [...comments]
    if (commentSort === 'oldest') {
      list.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    } else {
      list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }
    return list
  }, [comments, commentSort])

  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    if (collection.isOwner) return
    const key = `viewed_col_${collection.id}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {}
    setViewsCount((v) => v + 1)
    incrementCollectionView(collection.id)
  }, [collection.id, collection.isOwner])

  const photoCount = useMemo(() => items.filter((i) => i.item_type === 'photo').length, [items])
  const redgifCount = useMemo(
    () => items.filter((i) => i.item_type === 'redgif' || Boolean(parseRedgifsUrl(i.url))).length,
    [items]
  )
  const linkCount = useMemo(
    () => items.filter((i) => i.item_type === 'link' && !parseRedgifsUrl(i.url)).length,
    [items]
  )
  const textCount = useMemo(() => items.filter((i) => i.item_type === 'text').length, [items])

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items
    if (filter === 'redgif') {
      return items.filter((i) => i.item_type === 'redgif' || Boolean(parseRedgifsUrl(i.url)))
    }
    if (filter === 'link') {
      return items.filter((i) => i.item_type === 'link' && !parseRedgifsUrl(i.url))
    }
    return items.filter((i) => i.item_type === filter)
  }, [items, filter])

  const vis = VISIBILITY_BADGE[collection.visibility] || VISIBILITY_BADGE.public
  const VisIcon = vis.icon
  const mainBody = collection.body || collection.description

  function handleCopyShareLink() {
    const url = `${window.location.origin}${backHref}/${collection.slug}`
    navigator.clipboard.writeText(url).then(
      () => toast.success('Share link copied to clipboard!'),
      () => toast.error('Could not copy link.')
    )
  }

  function handleToggleLike() {
    if (!isLoggedIn) {
      toast.error('Please log in to upvote posts.')
      return
    }
    const prevLiked = isLiked
    setIsLiked(!prevLiked)
    setLikesCount((c) => Math.max(0, c + (prevLiked ? -1 : 1)))

    startTransition(async () => {
      const res = await toggleCollectionLike(collection.id)
      if (res.error) {
        setIsLiked(prevLiked)
        setLikesCount((c) => Math.max(0, c + (prevLiked ? 1 : -1)))
        toast.error(res.error)
        return
      }
      if (typeof res.likesCount === 'number') setLikesCount(res.likesCount)
    })
  }

  function handleToggleFollow() {
    if (!isLoggedIn) {
      toast.error('Please log in to follow contributors.')
      return
    }
    const prev = isFollowing
    setIsFollowing(!prev)
    setFollowerCount((c) => Math.max(0, c + (prev ? -1 : 1)))

    startTransition(async () => {
      const res = await toggleFollowUser(collection.user_id)
      if (res.error) {
        setIsFollowing(prev)
        setFollowerCount((c) => Math.max(0, c + (prev ? 1 : -1)))
        toast.error(res.error)
        return
      }
      if (typeof res.followerCount === 'number') setFollowerCount(res.followerCount)
      toast.success(!prev ? 'Following contributor' : 'Unfollowed')
    })
  }

  function handleClone() {
    if (!isLoggedIn) {
      toast.error('Please log in to copy this collection.')
      return
    }
    startTransition(async () => {
      const res = await cloneCollection(collection.id)
      if (res.error || !res.slug) {
        toast.error(res.error || 'Could not clone collection.')
        return
      }
      toast.success('Copied to your private collections!')
      router.push(`/collections/${res.slug}`)
    })
  }

  function handleAddLink(e: React.FormEvent) {
    e.preventDefault()
    if (!linkUrl.trim()) return

    startTransition(async () => {
      const res = await addLinkToCollection({
        collectionId: collection.id,
        url: linkUrl,
        title: linkTitle,
        note: linkNote,
      })

      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to add link.')
        return
      }

      setItems((prev) => [res.data!, ...prev])
      setLinkUrl('')
      setLinkTitle('')
      setLinkNote('')
      setAddLinkOpen(false)
      toast.success(res.data.redgifs_id ? 'RedGIFs embed added!' : 'Link added!')
    })
  }

  function handleAddText(e: React.FormEvent) {
    e.preventDefault()
    if (!textBody.trim()) return

    startTransition(async () => {
      const res = await addTextToCollection({
        collectionId: collection.id,
        title: textTitle,
        note: textBody,
      })

      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to add text note.')
        return
      }

      setItems((prev) => [res.data!, ...prev])
      setTextTitle('')
      setTextBody('')
      setAddTextOpen(false)
      toast.success('Text note added!')
    })
  }

  async function handleAddPhoto(e: React.FormEvent) {
    e.preventDefault()

    if (photoMode === 'url') {
      if (!photoUrl.trim()) {
        toast.error('Please enter a photo URL.')
        return
      }
      startTransition(async () => {
        const res = await addPhotoUrlToCollection({
          collectionId: collection.id,
          photoUrl,
          title: photoTitle,
          note: photoNote,
        })
        if (res.error || !res.data) {
          toast.error(res.error || 'Failed to add photo.')
          return
        }
        setItems((prev) => [res.data!, ...prev])
        setPhotoUrl('')
        setPhotoTitle('')
        setPhotoNote('')
        setAddPhotoOpen(false)
        toast.success('Photo added!')
      })
      return
    }

    if (photoFiles.length === 0) {
      toast.error('Please choose at least one photo file.')
      return
    }

    setUploadProgress({ done: 0, total: photoFiles.length })
    let uploadedCount = 0

    try {
      for (let i = 0; i < photoFiles.length; i++) {
        const file = photoFiles[i]
        const fd = new FormData()
        fd.append('collectionId', collection.id)
        fd.append('file', file)
        if (photoFiles.length === 1 && photoTitle.trim()) {
          fd.append('title', photoTitle.trim())
        }
        if (photoNote.trim()) {
          fd.append('note', photoNote.trim())
        }

        const response = await fetch('/api/collections/upload', {
          method: 'POST',
          body: fd,
        })
        const payload = await response.json()
        if (!response.ok || !payload.item) {
          toast.error(`${file.name}: ${payload.error || 'Upload failed'}`)
        } else {
          uploadedCount += 1
          setItems((prev) => [payload.item as CollectionItem, ...prev])
        }
        setUploadProgress({ done: i + 1, total: photoFiles.length })
      }

      if (uploadedCount > 0) {
        toast.success(`Uploaded ${uploadedCount} ${uploadedCount === 1 ? 'photo' : 'photos'}!`)
      }
      setPhotoFiles([])
      setPhotoTitle('')
      setPhotoNote('')
      setAddPhotoOpen(false)
    } catch {
      toast.error('Network error while uploading photos.')
    } finally {
      setUploadProgress(null)
    }
  }

  function handleSetCover(photoUrlToUse: string) {
    startTransition(async () => {
      const res = await setCollectionCover(collection.id, photoUrlToUse)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setCollection((prev) => ({ ...prev, cover_image_url: photoUrlToUse }))
      toast.success('Collection cover updated!')
    })
  }

  function handleMoveItem(itemId: string, direction: 'up' | 'down') {
    const idx = items.findIndex((i) => i.id === itemId)
    if (idx === -1) return
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= items.length) return

    const next = [...items]
    const [moved] = next.splice(idx, 1)
    next.splice(swapIdx, 0, moved)
    setItems(next)

    startTransition(async () => {
      const res = await reorderCollectionItem(itemId, direction)
      if (res.error) toast.error(res.error)
    })
  }

  function handleDeleteItem(itemId: string) {
    startTransition(async () => {
      const res = await deleteCollectionItem(itemId)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setItems((prev) => prev.filter((i) => i.id !== itemId))
      if (lightboxPhoto?.id === itemId) setLightboxPhoto(null)
      toast.success('Removed from post')
    })
  }

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault()
    const parsedTags = editTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    startTransition(async () => {
      const res = await updateCollection(collection.id, {
        title: editTitle,
        body: editBody || null,
        visibility: editVisibility,
        tags: parsedTags,
      })
      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to update post.')
        return
      }
      setCollection((prev) => ({
        ...prev,
        title: res.data!.title,
        description: res.data!.description,
        body: res.data!.body ?? (editBody || null),
        visibility: res.data!.visibility,
        tags: res.data!.tags,
      }))
      setSettingsOpen(false)
      toast.success('Post updated!')
    })
  }

  function handleDeleteCollection() {
    if (!confirm('Delete this entire post and all its saved items?')) return
    startTransition(async () => {
      const res = await deleteCollection(collection.id)
      if (res.error) {
        toast.error(res.error)
        return
      }
      toast.success('Deleted')
      router.push(backHref)
    })
  }

  function handlePostComment(e: React.FormEvent) {
    e.preventDefault()
    if (!commentText.trim()) return

    startTransition(async () => {
      const res = await addCollectionComment(collection.id, commentText)
      if (res.error || !res.data) {
        toast.error(res.error || 'Could not post comment.')
        return
      }
      setComments((prev) => [res.data!, ...prev])
      setCommentText('')
      toast.success('Comment posted!')
    })
  }

  function handleDeleteComment(commentId: string) {
    startTransition(async () => {
      const res = await deleteCollectionComment(commentId)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setComments((prev) => prev.filter((c) => c.id !== commentId))
      toast.success('Comment deleted')
    })
  }

  function handleSubmitReport(e: React.FormEvent) {
    e.preventDefault()
    if (!reportTarget) return

    startTransition(async () => {
      const res = await reportCollectionContent({
        collectionId: collection.id,
        itemId: reportTarget.itemId,
        reason: reportReason,
        details: reportDetails,
      })
      if (res.error) {
        toast.error(res.error)
        return
      }
      setReportTarget(null)
      setReportDetails('')
      toast.success('Report submitted. Thank you for keeping the community safe.')
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top Back + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          <ArrowLeft className="size-4" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleLike}
            disabled={isPending}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
              isLiked
                ? 'border-primary/40 bg-primary/15 text-primary'
                : 'border-border bg-card text-foreground hover:bg-muted'
            }`}
          >
            <ArrowBigUp className={`size-4 ${isLiked ? 'fill-current' : ''}`} />
            <span className="tabular-nums">{likesCount}</span>
          </button>

          {collection.visibility !== 'private' && (
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Share2 className="size-3.5" />
              <span>Share</span>
            </button>
          )}

          {!collection.isOwner && (
            <>
              <button
                type="button"
                onClick={handleClone}
                disabled={isPending}
                title="Copy this post into your private collections"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Copy className="size-3.5" />
                <span>Clone</span>
              </button>
              <button
                type="button"
                onClick={() => setReportTarget({})}
                aria-label="Report post"
                title="Report post"
                className="grid size-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-destructive active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Flag className="size-3.5" />
              </button>
            </>
          )}

          {collection.isOwner && (
            <>
              <button
                type="button"
                onClick={() => setAddTextOpen(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <FileText className="size-3.5 text-muted-foreground" />
                <span>Add Text</span>
              </button>
              <button
                type="button"
                onClick={() => setAddLinkOpen(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Film className="size-3.5" />
                <span>Add Link / RedGIFs</span>
              </button>
              <button
                type="button"
                onClick={() => setAddPhotoOpen(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <ImagePlus className="size-3.5" />
                <span>Add Photos</span>
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Post settings"
                className="grid size-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Settings className="size-4" />
              </button>
              <button
                type="button"
                onClick={handleDeleteCollection}
                disabled={isPending}
                aria-label="Delete post"
                title="Delete post"
                className="grid size-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Trash2 className="size-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Post Header + Body */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs text-muted-foreground">
          {isCommunityView && (
            <span className="inline-flex items-center rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-rose-400">
              18+ NSFW
            </span>
          )}
          <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium ${vis.className}`}>
            <VisIcon className="size-3" />
            {vis.label}
          </span>
          <span>{formatRelativeDate(collection.created_at)}</span>
          {!isCommunityView && (
            <>
              <span className="tabular-nums">{photoCount} photos</span>
              <span className="tabular-nums">{redgifCount} RedGIFs</span>
              <span className="tabular-nums">{linkCount} links</span>
              <span className="tabular-nums">{textCount} notes</span>
            </>
          )}
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl break-words min-w-0">
          {collection.title}
        </h1>
        {mainBody && (
          <div className="mt-3 max-w-3xl text-sm sm:text-base text-foreground/90 whitespace-pre-line leading-relaxed">
            {mainBody}
          </div>
        )}

        {collection.tags && collection.tags.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {collection.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/user/${collection.user_id}`}
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              {collection.owner?.avatar_url ? (
                <img
                  src={collection.owner.avatar_url}
                  alt={collection.owner.name || 'User'}
                  className="size-6 rounded-full object-cover"
                />
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                  {(collection.owner?.name || 'U').charAt(0).toUpperCase()}
                </span>
              )}
              <span>
                Posted by <strong className="font-semibold text-foreground">u/{collection.owner?.name || 'User'}</strong>
              </span>
            </Link>

            {!collection.isOwner && (
              <button
                type="button"
                onClick={handleToggleFollow}
                disabled={isPending}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  isFollowing
                    ? 'bg-muted text-foreground'
                    : 'bg-primary/15 text-primary hover:bg-primary/25'
                }`}
              >
                {isFollowing ? <UserCheck className="size-3.5" /> : <UserPlus className="size-3.5" />}
                <span>{isFollowing ? 'Following' : 'Follow'}</span>
                {followerCount > 0 && <span className="opacity-75 tabular-nums">({followerCount})</span>}
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 tabular-nums">
            <span>{viewsCount} views</span>
            <span>{likesCount} upvotes</span>
          </div>
        </div>
      </div>

      {/* Items Section */}
      {(items.length > 0 || collection.isOwner) && (
        <>
          {items.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border pb-3">
              {(
                [
                  { key: 'all', label: `All (${items.length})` },
                  { key: 'redgif', label: `RedGIFs (${redgifCount})` },
                  { key: 'photo', label: `Photos (${photoCount})` },
                  { key: 'link', label: `Links (${linkCount})` },
                  { key: 'text', label: `Notes (${textCount})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setFilter(t.key)}
                  className={`min-h-8 rounded-lg px-3 py-1.5 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    filter === t.key
                      ? 'bg-foreground text-background'
                      : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {visibleItems.length === 0 ? (
            collection.isOwner && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-10 text-center">
                <p className="text-sm font-medium text-foreground">
                  {mainBody
                    ? 'Optionally attach RedGIFs links, external links, photos, or notes to this post.'
                    : 'This collection has no items yet.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAddLinkOpen(true)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <Film className="size-3.5" />
                    Add Link / RedGIFs
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddPhotoOpen(true)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <ImagePlus className="size-3.5" />
                    Add Photos
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddTextOpen(true)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <FileText className="size-3.5 text-muted-foreground" />
                    Add Text Note
                  </button>
                </div>
              </div>
            )
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => {
                const parsedRedgif =
                  item.redgifs_id
                    ? { id: item.redgifs_id, watchUrl: item.url || `https://www.redgifs.com/watch/${item.redgifs_id}` }
                    : parseRedgifsUrl(item.url)

                if (parsedRedgif) {
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card sm:col-span-2 lg:col-span-3"
                    >
                      <RedgifsEmbed
                        redgifsId={parsedRedgif.id}
                        title={item.title}
                        watchUrl={parsedRedgif.watchUrl}
                        lazyPlay={false}
                      />
                      <div className="flex items-start justify-between gap-3 p-4">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.title || `RedGIFs: ${parsedRedgif.id}`}
                          </h3>
                          {item.note && (
                            <p className="mt-1 text-xs text-muted-foreground whitespace-pre-line">
                              {item.note}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {collection.isOwner ? (
                            <>
                              {filter === 'all' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'up')}
                                    title="Move up"
                                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowUp className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'down')}
                                    title="Move down"
                                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowDown className="size-3.5" />
                                  </button>
                                </>
                              )}
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleDeleteItem(item.id)}
                                aria-label="Delete RedGIFs"
                                className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setReportTarget({ itemId: item.id })}
                              aria-label="Report RedGIFs"
                              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                            >
                              <Flag className="size-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                }

                if (item.item_type === 'text') {
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 sm:col-span-2 lg:col-span-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs text-primary font-semibold mb-1.5">
                            <FileText className="size-3.5" />
                            <span>{item.title || 'Text Note'}</span>
                          </div>
                          {item.note && (
                            <p className="text-sm text-foreground/90 whitespace-pre-line leading-relaxed">
                              {item.note}
                            </p>
                          )}
                        </div>
                        {collection.isOwner && (
                          <button
                            type="button"
                            disabled={isPending}
                            onClick={() => handleDeleteItem(item.id)}
                            aria-label="Delete text note"
                            className="shrink-0 rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  )
                }

                if (item.item_type === 'photo' && item.photo_url) {
                  const isCover = collection.cover_image_url === item.photo_url
                  return (
                    <div
                      key={item.id}
                      className="group relative overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxPhoto(item)}
                        className="block aspect-[4/3] w-full overflow-hidden bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <img
                          src={item.photo_url}
                          alt={item.title || 'Collection photo'}
                          className="h-full w-full object-cover"
                        />
                      </button>
                      <div className="flex items-start justify-between gap-2 p-3.5">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {item.title || 'Photo'}
                          </p>
                          {item.note && (
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                              {item.note}
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {collection.isOwner ? (
                            <>
                              <button
                                type="button"
                                disabled={isPending || isCover}
                                onClick={() => handleSetCover(item.photo_url!)}
                                title={isCover ? 'Current cover' : 'Set as cover'}
                                className={`rounded-lg p-1.5 active:translate-y-px transition-colors cursor-pointer ${
                                  isCover
                                    ? 'text-primary bg-primary/10'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                              >
                                <ImageIcon className="size-3.5" />
                              </button>
                              {filter === 'all' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'up')}
                                    title="Move up"
                                    className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowUp className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'down')}
                                    title="Move down"
                                    className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowDown className="size-3.5" />
                                  </button>
                                </>
                              )}
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleDeleteItem(item.id)}
                                aria-label="Delete photo"
                                className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setReportTarget({ itemId: item.id })}
                              aria-label="Report photo"
                              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                            >
                              <Flag className="size-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                }

                // External Link item
                const domain = item.domain || getHostname(item.url)
                return (
                  <div
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30"
                  >
                    {item.preview_image_url && (
                      <a
                        href={item.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-[16/9] w-full overflow-hidden bg-muted/40"
                      >
                        <img
                          src={item.preview_image_url}
                          alt={item.title || domain}
                          className="h-full w-full object-cover"
                        />
                      </a>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
                            <LinkIcon className="size-3.5 text-primary shrink-0" />
                            <span className="truncate font-medium">{domain}</span>
                          </div>
                          <a
                            href={item.url || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="line-clamp-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                          >
                            {item.title || item.url}
                          </a>
                          {item.note && (
                            <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
                              {item.note}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {collection.isOwner ? (
                            <>
                              {filter === 'all' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'up')}
                                    title="Move up"
                                    className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowUp className="size-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleMoveItem(item.id, 'down')}
                                    title="Move down"
                                    className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
                                  >
                                    <ArrowDown className="size-3.5" />
                                  </button>
                                </>
                              )}
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleDeleteItem(item.id)}
                                aria-label="Delete link"
                                className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setReportTarget({ itemId: item.id })}
                              aria-label="Report link"
                              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive active:translate-y-px transition-colors cursor-pointer"
                            >
                              <Flag className="size-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-muted-foreground">
                          {item.url}
                        </span>
                        <a
                          href={item.url || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-muted px-3 py-1 text-xs font-medium text-foreground hover:bg-muted/80 transition-colors"
                        >
                          <span>Open</span>
                          <ExternalLink className="size-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}

      {/* Community Discussion / Comments */}
      {collection.visibility !== 'private' && (
        <section id="comments" className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="size-5 text-primary" />
              <h2 className="text-base font-bold">
                Conversation ({comments.length})
              </h2>
            </div>

            {comments.length > 1 && (
              <div className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/40 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setCommentSort('newest')}
                  className={`rounded-full px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    commentSort === 'newest' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Newest
                </button>
                <button
                  type="button"
                  onClick={() => setCommentSort('oldest')}
                  className={`rounded-full px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    commentSort === 'oldest' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Oldest
                </button>
              </div>
            )}
          </div>

          {isLoggedIn ? (
            <form onSubmit={handlePostComment} className="flex flex-col gap-2">
              <textarea
                rows={2}
                maxLength={500}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Join the conversation…"
                className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground tabular-nums">
                  {commentText.length}/500
                </span>
                <button
                  type="submit"
                  disabled={isPending || !commentText.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <Send className="size-3.5" />
                  <span>Comment</span>
                </button>
              </div>
            </form>
          ) : (
            <p className="text-xs text-muted-foreground rounded-xl border border-border bg-muted/20 px-4 py-3">
              <Link href={`/login?redirectTo=${backHref}/${collection.slug}`} className="font-semibold text-primary hover:underline">
                Log in
              </Link>{' '}
              to share your thoughts in this thread.
            </p>
          )}

          {sortedComments.length > 0 && (
            <div className="flex flex-col gap-4 pt-3 border-t border-border">
              {sortedComments.map((c) => {
                const authorName = c.author?.name || 'Member'
                const canDeleteComment = Boolean(currentUserId && c.user_id === currentUserId)
                return (
                  <div key={c.id} className="flex items-start justify-between gap-3 text-sm border-l-2 border-border pl-3.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Link href={`/user/${c.user_id}`} className="shrink-0 mt-0.5">
                        {c.author?.avatar_url ? (
                          <img
                            src={c.author.avatar_url}
                            alt={authorName}
                            className="size-7 rounded-full object-cover"
                          />
                        ) : (
                          <span className="grid size-7 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                            {authorName.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </Link>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <Link
                            href={`/user/${c.user_id}`}
                            className="font-semibold text-foreground hover:text-primary"
                          >
                            u/{authorName}
                          </Link>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">
                            {formatRelativeDate(c.created_at)}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-foreground/90 whitespace-pre-line break-words leading-relaxed">{c.content}</p>
                      </div>
                    </div>
                    {canDeleteComment && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(c.id)}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive active:translate-y-px cursor-pointer"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )}

      {/* Lightbox for Photo */}
      {lightboxPhoto && lightboxPhoto.photo_url && (() => {
        const photoItems = items.filter((i) => i.item_type === 'photo' && Boolean(i.photo_url))
        const curIdx = photoItems.findIndex((i) => i.id === lightboxPhoto.id)
        const hasMultiple = photoItems.length > 1

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg bg-card p-2 text-foreground hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {hasMultiple && curIdx !== -1 && (
              <>
                <span className="absolute left-4 top-4 rounded-lg bg-card px-2.5 py-1 text-xs font-semibold text-foreground tabular-nums">
                  {curIdx + 1} / {photoItems.length}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    const prevIdx = curIdx <= 0 ? photoItems.length - 1 : curIdx - 1
                    setLightboxPhoto(photoItems[prevIdx])
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-card text-foreground hover:bg-muted active:translate-y-[calc(-50%+1px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    const nextIdx = curIdx >= photoItems.length - 1 ? 0 : curIdx + 1
                    setLightboxPhoto(photoItems[nextIdx])
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 -translate-y-1/2 grid size-10 place-items-center rounded-full bg-card text-foreground hover:bg-muted active:translate-y-[calc(-50%+1px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}

            <div
              className="max-h-[90vh] max-w-5xl flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxPhoto.photo_url}
                alt={lightboxPhoto.title || 'Photo'}
                className="max-h-[80vh] max-w-full rounded-xl object-contain"
              />
              {(lightboxPhoto.title || lightboxPhoto.note) && (
                <div className="text-center text-foreground">
                  {lightboxPhoto.title && <p className="text-sm font-semibold">{lightboxPhoto.title}</p>}
                  {lightboxPhoto.note && <p className="text-xs text-muted-foreground mt-0.5">{lightboxPhoto.note}</p>}
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* Add Link / RedGIFs Modal */}
      {addLinkOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !isPending && setAddLinkOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add Link or RedGIFs</h2>
              <button
                type="button"
                onClick={() => setAddLinkOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleAddLink} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  URL (RedGIFs or any website) *
                </label>
                <input
                  type="url"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://www.redgifs.com/watch/… or https://…"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {detectedRedgif ? (
                  <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/30 px-2.5 py-0.5 text-xs font-medium text-primary">
                    <CheckCircle2 className="size-3" />
                    <span>RedGIFs embed detected ({detectedRedgif.id})</span>
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-muted-foreground">
                    RedGIFs URLs embed automatically; other links auto-fetch title and preview.
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Title (optional)</label>
                <input
                  type="text"
                  maxLength={160}
                  value={linkTitle}
                  onChange={(e) => setLinkTitle(e.target.value)}
                  placeholder="Auto-detected if blank"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Note (optional)</label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={linkNote}
                  onChange={(e) => setLinkNote(e.target.value)}
                  placeholder="Short note…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setAddLinkOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="size-4 animate-spin" />}
                  <span>{detectedRedgif ? 'Embed RedGIFs' : 'Save Link'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Text Note Modal */}
      {addTextOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !isPending && setAddTextOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add Text Note</h2>
              <button
                type="button"
                onClick={() => setAddTextOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleAddText} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Heading (optional)</label>
                <input
                  type="text"
                  maxLength={160}
                  value={textTitle}
                  onChange={(e) => setTextTitle(e.target.value)}
                  placeholder="Section heading…"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Text *</label>
                <textarea
                  rows={4}
                  required
                  maxLength={400}
                  value={textBody}
                  onChange={(e) => setTextBody(e.target.value)}
                  placeholder="Write your note…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setAddTextOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="size-4 animate-spin" />}
                  <span>Add Note</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Photos Modal */}
      {addPhotoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !uploadProgress && !isPending && setAddPhotoOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add Photos</h2>
              <button
                type="button"
                onClick={() => setAddPhotoOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setPhotoMode('upload')}
                className={`flex-1 rounded-lg py-1.5 text-xs font-semibold active:translate-y-px transition-colors cursor-pointer ${
                  photoMode === 'upload' ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
                }`}
              >
                Upload Photos
              </button>
              <button
                type="button"
                onClick={() => setPhotoMode('url')}
                className={`flex-1 rounded-lg py-1.5 text-xs font-semibold active:translate-y-px transition-colors cursor-pointer ${
                  photoMode === 'url' ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
                }`}
              >
                Photo URL
              </button>
            </div>

            <form onSubmit={handleAddPhoto} className="flex flex-col gap-4">
              {photoMode === 'upload' ? (
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    onChange={(e) => {
                      const files = Array.from(e.target.files || [])
                      if (files.length > 0) setPhotoFiles(files)
                    }}
                    className="hidden"
                  />
                  <div
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault()
                      setIsDragging(false)
                      const dropped = Array.from(e.dataTransfer.files || []).filter((f) =>
                        f.type.startsWith('image/')
                      )
                      if (dropped.length > 0) setPhotoFiles(dropped)
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors cursor-pointer ${
                      isDragging
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-muted/30 hover:bg-muted/50'
                    }`}
                  >
                    <Upload className="size-6 text-primary" />
                    <span className="text-sm font-medium">
                      {photoFiles.length > 0
                        ? `${photoFiles.length} ${photoFiles.length === 1 ? 'photo' : 'photos'} selected`
                        : 'Drag and drop photos here, or click to browse'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      JPG, PNG, WEBP, GIF (max 15MB each)
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    Direct Photo URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="https://…"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              )}

              {photoMode === 'url' || photoFiles.length <= 1 ? (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Title (optional)</label>
                  <input
                    type="text"
                    maxLength={160}
                    value={photoTitle}
                    onChange={(e) => setPhotoTitle(e.target.value)}
                    placeholder="Photo title"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
              ) : null}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Note (optional)</label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={photoNote}
                  onChange={(e) => setPhotoNote(e.target.value)}
                  placeholder="Short note…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {uploadProgress && (
                <div className="text-xs text-muted-foreground tabular-nums">
                  Uploading {uploadProgress.done} / {uploadProgress.total}…
                </div>
              )}

              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setAddPhotoOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(uploadProgress) || isPending}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
                >
                  {(Boolean(uploadProgress) || isPending) && <Loader2 className="size-4 animate-spin" />}
                  <span>
                    {photoMode === 'upload'
                      ? `Upload ${photoFiles.length > 1 ? `(${photoFiles.length})` : 'Photo'}`
                      : 'Add Photo'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !isPending && setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Post Settings</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Title *</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Post Text / Description</label>
                <textarea
                  rows={4}
                  maxLength={5000}
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Topic Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={editTags}
                  onChange={(e) => setEditTags(e.target.value)}
                  placeholder="redgifs, discussion, links"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Visibility</label>
                <select
                  value={editVisibility}
                  onChange={(e) => setEditVisibility(e.target.value as CollectionVisibility)}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="public">Public (listed &amp; shareable)</option>
                  <option value="unlisted">Unlisted (shareable link only)</option>
                  <option value="private">Private (only you)</option>
                </select>
              </div>
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={handleDeleteCollection}
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 active:translate-y-px cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                  Delete Post
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
                  >
                    {isPending && <Loader2 className="size-4 animate-spin" />}
                    Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !isPending && setReportTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Report Content</h2>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitReport} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Reason</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="broken_link">Broken or Dead Link</option>
                  <option value="spam">Spam or Malware</option>
                  <option value="copyright">Copyright / DMCA</option>
                  <option value="non_consensual">Non-consensual Content</option>
                  <option value="underage">Prohibited / Illegal Content</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Details (optional)
                </label>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Provide any helpful context…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportTarget(null)}
                  className="rounded-lg px-4 py-2 text-sm text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-lg bg-destructive px-5 py-2 text-sm font-semibold text-destructive-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="size-4 animate-spin" />}
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
