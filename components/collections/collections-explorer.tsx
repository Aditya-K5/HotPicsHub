'use client'

import { useMemo, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  FolderHeart,
  Plus,
  Search,
  Globe,
  Link2,
  Lock,
  Share2,
  Images,
  ExternalLink,
  X,
  Loader2,
  Eye,
  Hash,
  ArrowBigUp,
  MessageSquare,
  FileText,
  Film,
  LayoutList,
  LayoutGrid,
  Flame,
  Clock,
  Trophy,
  Upload,
  CheckCircle2,
  Trash2,
} from 'lucide-react'
import type {
  CollectionPostType,
  CollectionSummary,
  CollectionVisibility,
} from '@/lib/data/collection-queries'
import {
  createCollection,
  deleteCollection,
  loadMorePublicCollections,
  toggleCollectionLike,
} from '@/lib/actions/collection-actions'
import { parseRedgifsUrl } from '@/lib/utils/redgifs'
import { RedgifsEmbed } from '@/components/collections/redgifs-embed'
import { PhotoCarousel } from '@/components/collections/photo-carousel'

const VISIBILITY_META: Record<
  CollectionVisibility,
  { label: string; description: string; icon: React.ElementType; badgeClass: string }
> = {
  public: {
    label: 'Public',
    description: 'Featured in the community feed for everyone.',
    icon: Globe,
    badgeClass: 'border-border bg-muted text-foreground',
  },
  unlisted: {
    label: 'Unlisted',
    description: 'Hidden from the feed, viewable with the share link.',
    icon: Link2,
    badgeClass: 'border-border bg-muted text-muted-foreground',
  },
  private: {
    label: 'Private',
    description: 'Only you can view this post or collection.',
    icon: Lock,
    badgeClass: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
}

const POST_TYPE_BADGE: Record<
  CollectionPostType,
  { label: string; icon: React.ElementType; className: string }
> = {
  text: {
    label: 'Text',
    icon: FileText,
    className: 'border-border bg-muted text-foreground',
  },
  redgif: {
    label: 'RedGIFs',
    icon: Film,
    className: 'border-primary/30 bg-primary/10 text-primary',
  },
  link: {
    label: 'Link',
    icon: Link2,
    className: 'border-border bg-muted text-foreground',
  },
  photo: {
    label: 'Photos',
    icon: Images,
    className: 'border-border bg-muted text-foreground',
  },
  collection: {
    label: 'Collection',
    icon: FolderHeart,
    className: 'border-primary/30 bg-primary/10 text-primary',
  },
}

type SortKey = 'hot' | 'newest' | 'top' | 'discussed' | 'popular'
type ComposerMode = 'text' | 'link' | 'photo'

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

function getHostname(url: string | null): string {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function computeHotScore(c: CollectionSummary): number {
  const ageHours = Math.max(1, (Date.now() - new Date(c.created_at).getTime()) / 3600000)
  const score = (c.likes_count || 0) * 3 + (c.comments_count || 0) * 2 + (c.items_count || 0) * 0.5 + 1
  return score / Math.pow(ageHours + 2, 1.35)
}

export function CollectionsExplorer({
  initialPublicCollections,
  totalPublicCount,
  initialMyCollections,
  initialFollowingCollections = [],
  initialLikedIds = [],
  isLoggedIn,
  currentUserId = null,
}: {
  initialPublicCollections: CollectionSummary[]
  totalPublicCount?: number
  initialMyCollections: CollectionSummary[]
  initialFollowingCollections?: CollectionSummary[]
  initialLikedIds?: string[]
  isLoggedIn: boolean
  currentUserId?: string | null
}) {
  const router = useRouter()
  const [tab, setTab] = useState<'public' | 'following' | 'mine'>('public')
  const [viewMode, setViewMode] = useState<'feed' | 'grid'>('feed')
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<string>('')
  const [sortBy, setSortBy] = useState<SortKey>('hot')

  const [myCollections, setMyCollections] = useState<CollectionSummary[]>(initialMyCollections)
  const [publicCollections, setPublicCollections] = useState<CollectionSummary[]>(initialPublicCollections)
  const [followingCollections, setFollowingCollections] = useState<CollectionSummary[]>(initialFollowingCollections)
  const [likedIds, setLikedIds] = useState<Set<string>>(() => new Set(initialLikedIds))
  const [totalPublic, setTotalPublic] = useState<number>(totalPublicCount ?? initialPublicCollections.length)
  const [loadingMore, setLoadingMore] = useState(false)

  // Create Post Modal
  const [createOpen, setCreateOpen] = useState(false)
  const [composerMode, setComposerMode] = useState<ComposerMode>('text')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [linkUrl, setLinkUrl] = useState('')
  const [photoFiles, setPhotoFiles] = useState<File[]>([])
  const [tagsInput, setTagsInput] = useState('')
  const [visibility, setVisibility] = useState<CollectionVisibility>('public')
  const [submittingPost, setSubmittingPost] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [, startTransition] = useTransition()

  const detectedRedgif = useMemo(() => parseRedgifsUrl(linkUrl), [linkUrl])

  const communityStats = useMemo(() => {
    const totalCollections = Math.max(totalPublic, publicCollections.length)
    const totalItems = publicCollections.reduce((sum, c) => sum + (c.items_count || 0), 0)
    const contributors = new Set(publicCollections.map((c) => c.user_id)).size
    return { totalCollections, totalItems, contributors }
  }, [publicCollections, totalPublic])

  const activeList =
    tab === 'mine'
      ? myCollections
      : tab === 'following'
      ? followingCollections
      : publicCollections

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const c of activeList) {
      for (const t of c.tags || []) {
        counts.set(t, (counts.get(t) || 0) + 1)
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([tag]) => tag)
  }, [activeList])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = activeList.filter((c) => {
      if (selectedTag && !(c.tags || []).includes(selectedTag)) return false
      if (!q) return true
      return (
        c.title.toLowerCase().includes(q) ||
        (c.body && c.body.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.owner?.name && c.owner.name.toLowerCase().includes(q)) ||
        (c.tags || []).some((t) => t.toLowerCase().includes(q))
      )
    })

    const sorted = [...base]
    sorted.sort((a, b) => {
      if (sortBy === 'top') return (b.likes_count || 0) - (a.likes_count || 0)
      if (sortBy === 'discussed') return (b.comments_count || 0) - (a.comments_count || 0)
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0)
      if (sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
      return computeHotScore(b) - computeHotScore(a)
    })

    return sorted
  }, [activeList, search, selectedTag, sortBy])

  const hasMorePublic =
    tab === 'public' &&
    !search.trim() &&
    !selectedTag &&
    publicCollections.length < totalPublic

  function openComposer(mode: ComposerMode) {
    if (!isLoggedIn) {
      router.push('/login?redirectTo=/collections')
      return
    }
    setComposerMode(mode)
    setCreateOpen(true)
  }

  async function handleLoadMore() {
    if (loadingMore) return
    setLoadingMore(true)
    try {
      const res = await loadMorePublicCollections({
        offset: publicCollections.length,
        limit: 24,
      })
      if (res.error) {
        toast.error(res.error)
        return
      }
      setPublicCollections((prev) => {
        const seen = new Set(prev.map((p) => p.id))
        const next = res.collections.filter((c) => !seen.has(c.id))
        return [...prev, ...next]
      })
      setTotalPublic(res.totalCount)
    } finally {
      setLoadingMore(false)
    }
  }

  function handleCopyShareLink(e: React.MouseEvent, slug: string) {
    e.preventDefault()
    e.stopPropagation()
    const url = `${window.location.origin}/collections/${slug}`
    navigator.clipboard.writeText(url).then(
      () => toast.success('Post link copied!'),
      () => toast.error('Could not copy link')
    )
  }

  function handleDeletePost(e: React.MouseEvent, colId: string) {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm('Delete this post and all its saved links & photos?')) return

    startTransition(async () => {
      const res = await deleteCollection(colId)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setPublicCollections((prev) => prev.filter((c) => c.id !== colId))
      setMyCollections((prev) => prev.filter((c) => c.id !== colId))
      setFollowingCollections((prev) => prev.filter((c) => c.id !== colId))
      setTotalPublic((prev) => Math.max(0, prev - 1))
      toast.success('Post deleted')
    })
  }

  function handleFeedUpvote(e: React.MouseEvent, colId: string) {
    e.preventDefault()
    e.stopPropagation()
    if (!isLoggedIn) {
      toast.error('Please log in to upvote posts.')
      return
    }

    const wasLiked = likedIds.has(colId)
    const delta = wasLiked ? -1 : 1

    setLikedIds((prev) => {
      const next = new Set(prev)
      if (wasLiked) next.delete(colId)
      else next.add(colId)
      return next
    })

    const applyDelta = (list: CollectionSummary[]) =>
      list.map((c) =>
        c.id === colId ? { ...c, likes_count: Math.max(0, (c.likes_count || 0) + delta) } : c
      )

    setPublicCollections(applyDelta)
    setMyCollections(applyDelta)
    setFollowingCollections(applyDelta)

    startTransition(async () => {
      const res = await toggleCollectionLike(colId)
      if (res.error) {
        setLikedIds((prev) => {
          const next = new Set(prev)
          if (wasLiked) next.add(colId)
          else next.delete(colId)
          return next
        })
        const revertDelta = (list: CollectionSummary[]) =>
          list.map((c) =>
            c.id === colId ? { ...c, likes_count: Math.max(0, (c.likes_count || 0) - delta) } : c
          )
        setPublicCollections(revertDelta)
        setMyCollections(revertDelta)
        setFollowingCollections(revertDelta)
        toast.error(res.error)
      }
    })
  }

  async function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter a post title.')
      return
    }
    if (composerMode === 'link' && !linkUrl.trim()) {
      toast.error('Please paste a link or RedGIFs URL.')
      return
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    setSubmittingPost(true)
    try {
      const postType: CollectionPostType =
        composerMode === 'text'
          ? 'text'
          : composerMode === 'link'
          ? detectedRedgif
            ? 'redgif'
            : 'link'
          : photoFiles.length > 0
          ? 'photo'
          : 'collection'

      const res = await createCollection({
        title: title.trim(),
        body: body.trim() || undefined,
        postType,
        url: composerMode === 'link' ? linkUrl.trim() : undefined,
        visibility,
        tags: parsedTags,
      })

      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to publish post.')
        return
      }

      let created = res.data

      if (composerMode === 'photo' && photoFiles.length > 0) {
        let firstCover: string | null = null
        let uploadedCount = 0
        for (const file of photoFiles) {
          const fd = new FormData()
          fd.append('collectionId', created.id)
          fd.append('file', file)
          const upRes = await fetch('/api/collections/upload', { method: 'POST', body: fd })
          const upJson = await upRes.json()
          if (upRes.ok && upJson.item) {
            uploadedCount += 1
            if (!firstCover && upJson.item.photo_url) {
              firstCover = upJson.item.photo_url
            }
          }
        }
        created = {
          ...created,
          items_count: uploadedCount,
          cover_image_url: created.cover_image_url || firstCover,
        }
      }

      setMyCollections((prev) => [created, ...prev])
      if (created.visibility === 'public') {
        setPublicCollections((prev) => [created, ...prev])
        setTotalPublic((prev) => prev + 1)
      }

      setCreateOpen(false)
      setTitle('')
      setBody('')
      setLinkUrl('')
      setPhotoFiles([])
      setTagsInput('')
      setVisibility('public')
      toast.success('Posted to Community Space!')
      router.push(`/collections/${created.slug}`)
    } catch {
      toast.error('Network error while publishing post.')
    } finally {
      setSubmittingPost(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Editorial Community Header */}
      <header className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl break-words">
            Community Collections
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Share text posts, RedGIFs embeds, links, and photo collections.
          </p>
        </div>

        <dl className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground shrink-0">
          <div className="flex items-baseline gap-1.5">
            <dt>Posts</dt>
            <dd className="font-semibold text-foreground tabular-nums">{communityStats.totalCollections}</dd>
          </div>
          <div className="h-3.5 w-px bg-border" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <dt>Items</dt>
            <dd className="font-semibold text-foreground tabular-nums">{communityStats.totalItems}</dd>
          </div>
          <div className="h-3.5 w-px bg-border" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <dt>Contributors</dt>
            <dd className="font-semibold text-foreground tabular-nums">{communityStats.contributors}</dd>
          </div>
        </dl>
      </header>

      {/* Search Bar + Create Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts, tags, users…"
            className="w-full min-h-10 rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <button
          type="button"
          onClick={() => openComposer('text')}
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          <Plus className="size-4" />
          <span>Create</span>
        </button>
      </div>

      {/* Tabs + Sort + Search + View Toggle */}
      <div className="flex flex-col gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setTab('public')
                setSelectedTag('')
              }}
              className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                tab === 'public'
                  ? 'bg-foreground text-background'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              Community ({totalPublic})
            </button>
            {isLoggedIn && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setTab('following')
                    setSelectedTag('')
                  }}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    tab === 'following'
                      ? 'bg-foreground text-background'
                      : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  Following ({followingCollections.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('mine')
                    setSelectedTag('')
                  }}
                  className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    tab === 'mine'
                      ? 'bg-foreground text-background'
                      : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  My Posts ({myCollections.length})
                </button>
              </>
            )}
          </div>

          <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('feed')}
              aria-label="Feed view"
              title="Feed view"
              className={`rounded-md p-1.5 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                viewMode === 'feed' ? 'bg-background text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutList className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              title="Grid view"
              className={`rounded-md p-1.5 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                viewMode === 'grid' ? 'bg-background text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <LayoutGrid className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {/* Sort Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { key: 'hot', label: 'Hot', icon: Flame },
                { key: 'newest', label: 'New', icon: Clock },
                { key: 'top', label: 'Top', icon: Trophy },
                { key: 'discussed', label: 'Discussed', icon: MessageSquare },
              ] as const
            ).map((s) => {
              const Icon = s.icon
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSortBy(s.key)}
                  className={`inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                    sortBy === s.key
                      ? 'bg-primary/15 text-primary border border-primary/30'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="size-3.5" />
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Topic Tag Filter Pills */}
      {availableTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 -mt-1">
          <button
            type="button"
            onClick={() => setSelectedTag('')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
              selectedTag === ''
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            All topics
          </button>
          {availableTags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTag((prev) => (prev === t ? '' : t))}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                selectedTag === t
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Hash className="size-3" />
              {t}
            </button>
          ))}
        </div>
      )}

      {/* Feed / Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <FolderHeart className="size-9 text-muted-foreground/60 mb-3" />
          <h2 className="text-base font-semibold">
            {search || selectedTag
              ? 'No matching posts'
              : tab === 'following'
              ? 'No posts from followed contributors yet'
              : tab === 'mine'
              ? 'You have no posts yet'
              : 'No community posts yet'}
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Share a text post, RedGIFs link, external link, or photo collection.
          </p>
          <button
            type="button"
            onClick={() => openComposer('text')}
            className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <Plus className="size-4" />
            <span>Create Post</span>
          </button>
        </div>
      ) : viewMode === 'feed' ? (
        <div className="flex flex-col gap-3">
          {filtered.map((col) => {
            const isLiked = likedIds.has(col.id)
            const ownerName = col.owner?.name || 'Member'
            const ownerInitial = ownerName.charAt(0).toUpperCase()
            const typeBadge = POST_TYPE_BADGE[col.post_type] || POST_TYPE_BADGE.collection
            const TypeIcon = typeBadge.icon
            const vis = VISIBILITY_META[col.visibility] || VISIBILITY_META.public
            const VisIcon = vis.icon
            const displayBody = col.body || col.description
            const redgifsId = col.redgifs_id || parseRedgifsUrl(col.primary_url)?.id || null
            const postPhotos =
              col.photo_urls && col.photo_urls.length > 0
                ? col.photo_urls
                : col.cover_image_url
                ? [col.cover_image_url]
                : []
            const isOwner = Boolean(currentUserId && col.user_id === currentUserId)

            return (
              <article
                key={col.id}
                className="flex rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-foreground/25"
              >
                {/* Left Upvote Rail (Desktop) */}
                <div className="hidden sm:flex flex-col items-center gap-1 bg-muted/20 px-2 py-3 border-r border-border w-13 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleFeedUpvote(e, col.id)}
                    aria-label="Upvote post"
                    className={`grid size-8 place-items-center rounded-lg active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                      isLiked
                        ? 'bg-primary/15 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <ArrowBigUp className={`size-5 ${isLiked ? 'fill-current' : ''}`} />
                  </button>
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isLiked ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {col.likes_count || 0}
                  </span>
                </div>

                {/* Main Post Body */}
                <div className="flex-1 min-w-0 p-4 flex flex-col gap-2.5">
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Link
                      href={`/user/${col.user_id}`}
                      className="inline-flex items-center gap-1.5 font-medium text-foreground/90 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      {col.owner?.avatar_url ? (
                        <img
                          src={col.owner.avatar_url}
                          alt={ownerName}
                          className="size-5 rounded-full object-cover"
                        />
                      ) : (
                        <span className="grid size-5 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                          {ownerInitial}
                        </span>
                      )}
                      <span>u/{ownerName}</span>
                    </Link>

                    <span>{formatRelativeDate(col.created_at)}</span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${typeBadge.className}`}
                    >
                      <TypeIcon className="size-3" />
                      {typeBadge.label}
                    </span>

                    {tab === 'mine' && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${vis.badgeClass}`}
                      >
                        <VisIcon className="size-3" />
                        {vis.label}
                      </span>
                    )}

                    {(col.tags || []).slice(0, 3).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTag(t)}
                        className="rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        #{t}
                      </button>
                    ))}
                  </div>

                  {/* Title */}
                  <Link
                    href={`/collections/${col.slug}`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    <h2 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug break-words">
                      {col.title}
                    </h2>
                  </Link>

                  {/* Text Snippet */}
                  {displayBody && (
                    <Link href={`/collections/${col.slug}`} className="block">
                      <p className="text-sm text-foreground/80 whitespace-pre-line line-clamp-4 leading-relaxed">
                        {displayBody}
                      </p>
                    </Link>
                  )}

                  {/* Inline RedGIFs Player */}
                  {redgifsId && (
                    <RedgifsEmbed
                      redgifsId={redgifsId}
                      title={col.title}
                      watchUrl={col.primary_url}
                      lazyPlay={true}
                      className="max-w-xl"
                    />
                  )}

                  {/* Inline Photo / Carousel Preview */}
                  {!redgifsId && postPhotos.length > 0 && (
                    <PhotoCarousel
                      photos={postPhotos}
                      title={col.title}
                      href={`/collections/${col.slug}`}
                      className="max-w-xl"
                    />
                  )}

                  {/* External Link Pill */}
                  {!redgifsId && col.primary_url && (
                    <a
                      href={col.primary_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit max-w-full items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-1.5 text-xs font-medium text-primary hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ExternalLink className="size-3.5 shrink-0" />
                      <span className="truncate">{getHostname(col.primary_url)}</span>
                    </a>
                  )}

                  {/* Bottom Action Bar */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-muted-foreground">
                    <button
                      type="button"
                      onClick={(e) => handleFeedUpvote(e, col.id)}
                      className={`sm:hidden inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold active:translate-y-px cursor-pointer ${
                        isLiked
                          ? 'border-primary/40 bg-primary/15 text-primary'
                          : 'border-border bg-muted/40 text-foreground'
                      }`}
                    >
                      <ArrowBigUp className={`size-4 ${isLiked ? 'fill-current' : ''}`} />
                      <span className="tabular-nums">{col.likes_count || 0}</span>
                    </button>

                    <Link
                      href={`/collections/${col.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <MessageSquare className="size-3.5" />
                      <span className="tabular-nums">{col.comments_count || 0} Comments</span>
                    </Link>

                    {col.visibility !== 'private' && (
                      <button
                        type="button"
                        onClick={(e) => handleCopyShareLink(e, col.slug)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 hover:bg-muted hover:text-foreground active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <Share2 className="size-3.5" />
                        <span>Share</span>
                      </button>
                    )}

                    <Link
                      href={`/collections/${col.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 hover:bg-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <FolderHeart className="size-3.5" />
                      <span className="tabular-nums">{col.items_count} items</span>
                    </Link>

                    {isOwner && (
                      <button
                        type="button"
                        onClick={(e) => handleDeletePost(e, col.id)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-destructive hover:bg-destructive/10 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                        <span>Delete</span>
                      </button>
                    )}

                    <span className="inline-flex items-center gap-1 ml-auto text-xs tabular-nums">
                      <Eye className="size-3.5" />
                      {col.views}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((col) => {
            const vis = VISIBILITY_META[col.visibility] || VISIBILITY_META.public
            const VisIcon = vis.icon
            const ownerName = col.owner?.name || 'Member'
            const ownerInitial = ownerName.charAt(0).toUpperCase()
            const typeBadge = POST_TYPE_BADGE[col.post_type] || POST_TYPE_BADGE.collection
            const TypeIcon = typeBadge.icon

            return (
              <div
                key={col.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30"
              >
                <Link
                  href={`/collections/${col.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-muted/50 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {col.cover_image_url ? (
                    <img
                      src={col.cover_image_url}
                      alt={col.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted/40">
                      <TypeIcon className="size-8 text-muted-foreground/60" />
                    </div>
                  )}

                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${typeBadge.className}`}
                  >
                    <TypeIcon className="size-3" />
                    {typeBadge.label}
                  </span>

                  {tab === 'mine' && (
                    <span
                      className={`absolute left-3 bottom-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${vis.badgeClass}`}
                    >
                      <VisIcon className="size-3" />
                      {vis.label}
                    </span>
                  )}
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <Link href={`/collections/${col.slug}`} className="block">
                    <h3 className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {col.title}
                    </h3>
                    {(col.body || col.description) && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {col.body || col.description}
                      </p>
                    )}
                  </Link>

                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground pt-2.5 border-t border-border">
                    <Link
                      href={`/user/${col.user_id}`}
                      className="flex min-w-0 items-center gap-2 hover:text-foreground transition-colors"
                    >
                      {col.owner?.avatar_url ? (
                        <img
                          src={col.owner.avatar_url}
                          alt={ownerName}
                          className="size-5 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                          {ownerInitial}
                        </span>
                      )}
                      <span className="truncate font-medium text-foreground/90">u/{ownerName}</span>
                    </Link>

                    <div className="flex shrink-0 items-center gap-2.5 text-xs tabular-nums">
                      <span className="inline-flex items-center gap-0.5 text-primary font-semibold">
                        <ArrowBigUp className="size-3.5" />
                        {col.likes_count || 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare className="size-3" />
                        {col.comments_count || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {hasMorePublic && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={loadingMore}
            onClick={handleLoadMore}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-card px-5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            {loadingMore && <Loader2 className="size-4 animate-spin" />}
            <span>Load More Posts</span>
          </button>
        </div>
      )}

      {/* Tabbed Create Post Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
          onClick={() => !submittingPost && setCreateOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-border bg-card p-6 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Create a Community Post</h2>
              <button
                type="button"
                onClick={() => !submittingPost && setCreateOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Post Type Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-muted/50 p-1 mb-4 border border-border">
              <button
                type="button"
                onClick={() => setComposerMode('text')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  composerMode === 'text'
                    ? 'bg-background text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <FileText className="size-3.5" />
                <span>Text Only</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode('link')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  composerMode === 'link'
                    ? 'bg-background text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Film className="size-3.5 text-primary" />
                <span>RedGIFs / Link</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode('photo')}
                className={`flex items-center justify-center gap-1.5 rounded-md py-2 text-xs font-semibold active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  composerMode === 'photo'
                    ? 'bg-background text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Images className="size-3.5" />
                <span>Photo / Set</span>
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="flex flex-col gap-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="An interesting title…"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {composerMode === 'link' && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    RedGIFs or External URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    placeholder="https://www.redgifs.com/watch/… or any URL"
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {detectedRedgif && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-primary/10 border border-primary/30 px-2.5 py-0.5 text-xs font-medium text-primary">
                      <CheckCircle2 className="size-3" />
                      <span>RedGIFs embed detected ({detectedRedgif.id})</span>
                    </div>
                  )}
                </div>
              )}

              {composerMode === 'photo' && (
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    onChange={(e) => setPhotoFiles(Array.from(e.target.files || []))}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-muted/30 p-5 text-center hover:bg-muted/50 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <Upload className="size-5 text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      {photoFiles.length > 0
                        ? `${photoFiles.length} photo(s) selected`
                        : 'Select photo(s) to upload (optional)'}
                    </span>
                  </button>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  {composerMode === 'text' ? 'Text Body' : 'Text / Notes (optional)'}
                </label>
                <textarea
                  rows={composerMode === 'text' ? 5 : 3}
                  maxLength={5000}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={
                    composerMode === 'text'
                      ? 'Write your post text, recommendations, or discussion topic…'
                      : 'Optional description or commentary…'
                  }
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="redgifs, discussion, links"
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Visibility
                  </label>
                  <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value as CollectionVisibility)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="public">Public (Community Feed)</option>
                    <option value="unlisted">Unlisted (Link Only)</option>
                    <option value="private">Private (Only Me)</option>
                  </select>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  disabled={submittingPost}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingPost}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:translate-y-px disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  {submittingPost && <Loader2 className="size-4 animate-spin" />}
                  <span>Post</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
