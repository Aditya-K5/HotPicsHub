'use client'

import { useEffect, useMemo, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  ArrowBigUp,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  Film,
  Flame,
  FolderHeart,
  Globe,
  Hash,
  Images,
  Link2,
  List,
  Loader2,
  Lock,
  MessageSquare,
  Plus,
  Rows3,
  Search,
  Share2,
  ShieldCheck,
  Trash2,
  Trophy,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import type {
  CollectionPostType,
  CollectionSummary,
  CollectionVisibility,
} from '@/lib/data/collection-queries'
import {
  cloneCollection,
  createCollection,
  deleteCollection,
  loadMorePublicCollections,
  toggleCollectionLike,
  toggleFollowUser,
} from '@/lib/actions/collection-actions'
import { parseRedgifsUrl } from '@/lib/utils/redgifs'
import { optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'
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
    description: 'Only you can view this post.',
    icon: Lock,
    badgeClass: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
}

const POST_TYPE_BADGE: Record<
  CollectionPostType,
  { label: string; icon: React.ElementType; className: string }
> = {
  text: {
    label: 'Discussion',
    icon: FileText,
    className: 'border-border bg-muted/70 text-foreground',
  },
  redgif: {
    label: 'RedGIFs',
    icon: Film,
    className: 'border-primary/35 bg-primary/15 text-primary',
  },
  link: {
    label: 'Link',
    icon: Link2,
    className: 'border-border bg-muted/70 text-foreground',
  },
  photo: {
    label: 'Photos',
    icon: Images,
    className: 'border-border bg-muted/70 text-foreground',
  },
  collection: {
    label: 'Collection',
    icon: FolderHeart,
    className: 'border-primary/35 bg-primary/15 text-primary',
  },
}

const QUICK_FLAIRS = ['discussion', 'redgifs', 'photos', 'links', 'recommendations']

const COMMUNITY_RULES = [
  {
    title: '18+ Consenting Adults Only',
    detail: 'All uploads and links must depict consenting adults and comply with site rules.',
  },
  {
    title: 'Use Clear Titles & Flairs',
    detail: 'Add relevant topic flairs so members can browse and search threads easily.',
  },
  {
    title: 'Direct RedGIFs & Photo Sets',
    detail: 'Paste a direct RedGIFs watch URL for inline video or upload multi-photo carousels.',
  },
  {
    title: 'Keep Discussions Respectful',
    detail: 'No spam, broken redirects, doxxing, or repetitive self-promotion.',
  },
]

type SortKey = 'hot' | 'newest' | 'top' | 'discussed'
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
  const [viewMode, setViewMode] = useState<'card' | 'compact'>('card')
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState<string>('')
  const [sortBy, setSortBy] = useState<SortKey>('hot')

  const [myCollections, setMyCollections] = useState<CollectionSummary[]>(initialMyCollections)
  const [publicCollections, setPublicCollections] = useState<CollectionSummary[]>(initialPublicCollections)
  const [followingCollections, setFollowingCollections] = useState<CollectionSummary[]>(initialFollowingCollections)
  const [likedIds, setLikedIds] = useState<Set<string>>(() => new Set(initialLikedIds))
  const [followedAuthorIds, setFollowedAuthorIds] = useState<Set<string>>(
    () => new Set(initialFollowingCollections.map((c) => c.user_id))
  )
  const [savedPostIds, setSavedPostIds] = useState<Set<string>>(() => new Set())
  const [totalPublic, setTotalPublic] = useState<number>(totalPublicCount ?? initialPublicCollections.length)
  const [loadingMore, setLoadingMore] = useState(false)

  // Create Post Modal
  const [createOpen, setCreateOpen] = useState(false)
  const [composerMode, setComposerMode] = useState<ComposerMode>('text')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [linkUrl, setLinkUrl] = useState('')
  const [photoFiles, setPhotoFiles] = useState<File[]>([])
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([])
  const [tagsInput, setTagsInput] = useState('')
  const [visibility, setVisibility] = useState<CollectionVisibility>('public')
  const [submittingPost, setSubmittingPost] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [, startTransition] = useTransition()

  const detectedRedgif = useMemo(() => parseRedgifsUrl(linkUrl), [linkUrl])

  useEffect(() => {
    if (photoFiles.length === 0) {
      setPhotoPreviews([])
      return
    }
    const urls = photoFiles.map((f) => URL.createObjectURL(f))
    setPhotoPreviews(urls)
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u))
    }
  }, [photoFiles])

  const communityStats = useMemo(() => {
    const totalPosts = Math.max(totalPublic, publicCollections.length)
    const totalUpvotes = publicCollections.reduce((sum, c) => sum + (c.likes_count || 0), 0)
    const contributors = new Set(publicCollections.map((c) => c.user_id)).size
    return { totalPosts, totalUpvotes, contributors }
  }, [publicCollections, totalPublic])

  const topContributors = useMemo(() => {
    const map = new Map<
      string,
      { id: string; name: string; avatar_url: string | null; posts: number; karma: number }
    >()
    for (const c of publicCollections) {
      const existing = map.get(c.user_id)
      const score = (c.likes_count || 0) + (c.comments_count || 0)
      if (existing) {
        existing.posts += 1
        existing.karma += score
      } else {
        map.set(c.user_id, {
          id: c.user_id,
          name: c.owner?.name || 'Member',
          avatar_url: c.owner?.avatar_url || null,
          posts: 1,
          karma: score,
        })
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.karma - a.karma || b.posts - a.posts)
      .slice(0, 5)
  }, [publicCollections])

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
      router.push('/login?redirectTo=/community')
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
        scope: 'community',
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
    const url = `${window.location.origin}/community/${slug}`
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

  function handleFollowAuthor(e: React.MouseEvent, targetUserId: string) {
    e.preventDefault()
    e.stopPropagation()
    if (!isLoggedIn) {
      toast.error('Please log in to follow contributors.')
      return
    }
    const wasFollowing = followedAuthorIds.has(targetUserId)
    setFollowedAuthorIds((prev) => {
      const next = new Set(prev)
      if (wasFollowing) next.delete(targetUserId)
      else next.add(targetUserId)
      return next
    })

    startTransition(async () => {
      const res = await toggleFollowUser(targetUserId)
      if (res.error) {
        setFollowedAuthorIds((prev) => {
          const next = new Set(prev)
          if (wasFollowing) next.add(targetUserId)
          else next.delete(targetUserId)
          return next
        })
        toast.error(res.error)
        return
      }
      toast.success(res.following ? 'Joined contributor feed' : 'Unfollowed contributor')
    })
  }

  function handleSaveToCollection(e: React.MouseEvent, colId: string) {
    e.preventDefault()
    e.stopPropagation()
    if (!isLoggedIn) {
      toast.error('Please log in to save posts to your collections.')
      return
    }
    if (savedPostIds.has(colId)) {
      toast.info('Already saved to your Collections')
      return
    }

    startTransition(async () => {
      const res = await cloneCollection(colId)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setSavedPostIds((prev) => new Set(prev).add(colId))
      toast.success('Saved to your private Collections!')
    })
  }

  function handleSelectPhotoFiles(incoming: File[]) {
    if (incoming.length === 0) return
    setPhotoFiles((prev) => {
      const seen = new Set(prev.map((f) => `${f.name}:${f.size}`))
      const merged = [...prev]
      for (const f of incoming) {
        if (!f.type.startsWith('image/')) continue
        const key = `${f.name}:${f.size}`
        if (seen.has(key)) continue
        if (merged.length >= 15) {
          toast.warning('Maximum 15 photos per post.')
          break
        }
        seen.add(key)
        merged.push(f)
      }
      return merged
    })
  }

  function handleAddQuickFlair(flair: string) {
    const existing = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
    if (existing.includes(flair)) return
    if (existing.length >= 5) {
      toast.info('Up to 5 flairs per post.')
      return
    }
    setTagsInput([...existing, flair].join(', '))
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
        const optimizedFiles = await optimizeImageFilesForUpload(photoFiles)
        const uploadedUrls: string[] = []

        // Upload concurrently in batches of 3 for fast multi-photo publishing
        for (let i = 0; i < optimizedFiles.length; i += 3) {
          const chunk = optimizedFiles.slice(i, i + 3)
          const results = await Promise.all(
            chunk.map(async (file) => {
              const fd = new FormData()
              fd.append('collectionId', created.id)
              fd.append('file', file)
              const upRes = await fetch('/api/collections/upload', { method: 'POST', body: fd })
              const upJson = await upRes.json()
              if (upRes.ok && upJson.item?.photo_url) {
                return String(upJson.item.photo_url)
              }
              return null
            })
          )
          for (const u of results) {
            if (u) uploadedUrls.push(u)
          }
        }

        created = {
          ...created,
          items_count: uploadedUrls.length,
          photo_urls: uploadedUrls,
          cover_image_url: created.cover_image_url || uploadedUrls[0] || null,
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
      toast.success('Posted to h/HotPicsHub!')
      router.push(`/community/${created.slug}`)
    } catch {
      toast.error('Network error while publishing post.')
    } finally {
      setSubmittingPost(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Subreddit-style Banner Header */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="h-16 sm:h-20 w-full bg-gradient-to-r from-primary/25 via-primary/10 to-muted/40 border-b border-border/60" />
        <div className="px-4 sm:px-6 pb-4 pt-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-end gap-3.5 -mt-6 sm:-mt-7 min-w-0">
            <div className="grid size-14 sm:size-16 shrink-0 place-items-center rounded-2xl border-4 border-card bg-primary text-primary-foreground text-xl font-black shadow-md">
              h/
            </div>
            <div className="min-w-0 pt-7 sm:pt-8">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  h/HotPicsHub
                </h1>
                <span className="rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-rose-400">
                  18+ NSFW
                </span>
              </div>
              <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground line-clamp-1">
                Community forum for text discussions, RedGIFs, links, and multi-photo threads.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openComposer('text')}
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Plus className="size-4" />
              <span>Create Post</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-Column Reddit Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_312px] gap-6 items-start">
        {/* Left: Feed Column */}
        <div className="min-w-0 flex flex-col gap-3.5">
          {/* Search Bar + Quick-Launch Composer Modes */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 rounded-2xl border border-border bg-card p-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search h/HotPicsHub posts, flairs, u/users…"
                className="w-full min-h-9 rounded-full border border-border bg-background py-1.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto">
              <button
                type="button"
                onClick={() => openComposer('text')}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <FileText className="size-3.5" />
                <span>Text</span>
              </button>
              <button
                type="button"
                onClick={() => openComposer('link')}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted active:translate-y-px cursor-pointer"
              >
                <Film className="size-3.5 text-primary" />
                <span>RedGIFs / Link</span>
              </button>
              <button
                type="button"
                onClick={() => openComposer('photo')}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px cursor-pointer"
              >
                <Images className="size-3.5" />
                <span>Photo Set</span>
              </button>
            </div>
          </div>

          {/* Feed Tabs + Sort + Card/Compact Density Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card px-3 py-2.5">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setTab('public')
                  setSelectedTag('')
                }}
                className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  tab === 'public'
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                All ({totalPublic})
              </button>
              {isLoggedIn && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setTab('following')
                      setSelectedTag('')
                    }}
                    className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      tab === 'following'
                        ? 'bg-foreground text-background'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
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
                    className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      tab === 'mine'
                        ? 'bg-foreground text-background'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    My Posts ({myCollections.length})
                  </button>
                </>
              )}

              <span className="mx-1 h-4 w-px bg-border hidden sm:inline-block" aria-hidden="true" />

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
                    className={`inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      sortBy === s.key
                        ? 'bg-primary/15 text-primary'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon className="size-3.5" />
                    <span>{s.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Density switcher: Card vs Compact */}
            <div className="inline-flex rounded-full border border-border bg-muted/40 p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('card')}
                aria-label="Card view"
                title="Card view"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'card' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Rows3 className="size-3.5" />
                <span className="hidden sm:inline">Card</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compact')}
                aria-label="Compact view"
                title="Compact view"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  viewMode === 'compact' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <List className="size-3.5" />
                <span className="hidden sm:inline">Compact</span>
              </button>
            </div>
          </div>

          {/* Active Flair Filter Banner / Mobile Flair Strip */}
          {availableTags.length > 0 && (
            <div className={`flex flex-wrap items-center gap-1.5 ${selectedTag ? '' : 'lg:hidden'}`}>
              <button
                type="button"
                onClick={() => setSelectedTag('')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selectedTag === ''
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                All topics
              </button>
              {availableTags.map(([tag]) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag((prev) => (prev === tag ? '' : tag))}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Hash className="size-3" />
                  {tag}
                </button>
              ))}
            </div>
          )}

          {/* Posts Feed */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <MessageSquare className="size-9 text-muted-foreground/60 mb-3" />
              <h2 className="text-base font-semibold">
                {search || selectedTag
                  ? 'No matching community posts'
                  : tab === 'following'
                  ? 'No posts from followed contributors yet'
                  : tab === 'mine'
                  ? 'You have not posted yet'
                  : 'No community posts yet'}
              </h2>
              <p className="mt-1 max-w-md text-sm text-muted-foreground">
                Start a discussion thread, drop a RedGIFs link, share a URL, or upload a photo carousel.
              </p>
              <button
                type="button"
                onClick={() => openComposer('text')}
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity cursor-pointer"
              >
                <Plus className="size-4" />
                <span>Create Post</span>
              </button>
            </div>
          ) : viewMode === 'card' ? (
            <div className="flex flex-col gap-3">
              {filtered.map((col) => {
                const isLiked = likedIds.has(col.id)
                const isSaved = savedPostIds.has(col.id)
                const isFollowingAuthor = followedAuthorIds.has(col.user_id)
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
                    className="rounded-2xl border border-border bg-card p-4 sm:p-5 transition-colors hover:border-foreground/20 flex flex-col gap-2.5"
                  >
                    {/* Author + Timestamp + Inline Follow / Delete Header (Reddit layout) */}
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <Link
                          href={`/user/${col.user_id}`}
                          className="inline-flex items-center gap-2 font-semibold text-foreground/95 hover:text-primary transition-colors min-w-0"
                        >
                          {col.owner?.avatar_url ? (
                            <img
                              src={col.owner.avatar_url}
                              alt={ownerName}
                              className="size-6 shrink-0 rounded-full object-cover"
                            />
                          ) : (
                            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                              {ownerInitial}
                            </span>
                          )}
                          <span className="truncate">u/{ownerName}</span>
                        </Link>
                        <span aria-hidden="true">•</span>
                        <span className="shrink-0">{formatRelativeDate(col.created_at)}</span>

                        {tab === 'mine' && (
                          <span
                            className={`ml-1 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${vis.badgeClass}`}
                          >
                            <VisIcon className="size-3" />
                            {vis.label}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!isOwner && isLoggedIn && (
                          <button
                            type="button"
                            onClick={(e) => handleFollowAuthor(e, col.user_id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              isFollowingAuthor
                                ? 'bg-muted text-foreground hover:bg-muted/80'
                                : 'bg-primary/15 text-primary hover:bg-primary/25'
                            }`}
                          >
                            {isFollowingAuthor ? (
                              <>
                                <UserCheck className="size-3" />
                                <span>Following</span>
                              </>
                            ) : (
                              <>
                                <UserPlus className="size-3" />
                                <span>Follow</span>
                              </>
                            )}
                          </button>
                        )}
                        {isOwner && (
                          <button
                            type="button"
                            onClick={(e) => handleDeletePost(e, col.id)}
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                            title="Delete post"
                          >
                            <Trash2 className="size-3.5" />
                            <span className="hidden sm:inline">Delete</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Flairs Row */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-rose-400">
                        18+ NSFW
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${typeBadge.className}`}
                      >
                        <TypeIcon className="size-3" />
                        {typeBadge.label}
                      </span>
                      {(col.tags || []).slice(0, 4).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTag((prev) => (prev === t ? '' : t))}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                            selectedTag === t
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          #{t}
                        </button>
                      ))}
                    </div>

                    {/* Title */}
                    <Link
                      href={`/community/${col.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      <h2 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-snug break-words">
                        {col.title}
                      </h2>
                    </Link>

                    {/* Body Preview */}
                    {displayBody && (
                      <Link href={`/community/${col.slug}`} className="block">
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
                        className="w-full"
                      />
                    )}

                    {/* Reddit-Style Media Carousel Container */}
                    {!redgifsId && postPhotos.length > 0 && (
                      <PhotoCarousel
                        photos={postPhotos}
                        title={col.title}
                        href={`/community/${col.slug}`}
                        className="w-full"
                      />
                    )}

                    {/* External Link Rich Bar */}
                    {!redgifsId && col.primary_url && (
                      <a
                        href={col.primary_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5 text-xs hover:bg-muted/60 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Link2 className="size-4 shrink-0 text-primary" />
                          <span className="truncate font-medium text-foreground">{col.primary_url}</span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-background px-2.5 py-1 font-semibold text-primary border border-border">
                          <span>{getHostname(col.primary_url)}</span>
                          <ExternalLink className="size-3" />
                        </span>
                      </a>
                    )}

                    {/* Reddit Bottom Action Pill Bar */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      <button
                        type="button"
                        onClick={(e) => handleFeedUpvote(e, col.id)}
                        aria-label="Upvote post"
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-semibold active:translate-y-px transition-colors cursor-pointer ${
                          isLiked
                            ? 'border-primary/40 bg-primary/15 text-primary'
                            : 'border-border bg-muted/40 text-foreground hover:bg-muted'
                        }`}
                      >
                        <ArrowBigUp className={`size-4 ${isLiked ? 'fill-current' : ''}`} />
                        <span className="tabular-nums">{col.likes_count || 0}</span>
                      </button>

                      <Link
                        href={`/community/${col.slug}#comments`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 font-medium text-foreground hover:bg-muted transition-colors"
                      >
                        <MessageSquare className="size-3.5" />
                        <span className="tabular-nums">{col.comments_count || 0}</span>
                      </Link>

                      {!isOwner && col.visibility !== 'private' && (
                        <button
                          type="button"
                          onClick={(e) => handleSaveToCollection(e, col.id)}
                          title="Save post to your private Collections"
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium active:translate-y-px transition-colors cursor-pointer ${
                            isSaved
                              ? 'border-primary/40 bg-primary/15 text-primary'
                              : 'border-border bg-muted/40 text-foreground hover:bg-muted'
                          }`}
                        >
                          <Bookmark className={`size-3.5 ${isSaved ? 'fill-current' : ''}`} />
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      )}

                      {col.visibility !== 'private' && (
                        <button
                          type="button"
                          onClick={(e) => handleCopyShareLink(e, col.slug)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 font-medium text-foreground hover:bg-muted active:translate-y-px transition-colors cursor-pointer"
                        >
                          <Share2 className="size-3.5" />
                          <span>Share</span>
                        </button>
                      )}

                      <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                        <Eye className="size-3.5" />
                        {col.views}
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            /* Reddit Classic Compact View */
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {filtered.map((col) => {
                const isLiked = likedIds.has(col.id)
                const ownerName = col.owner?.name || 'Member'
                const typeBadge = POST_TYPE_BADGE[col.post_type] || POST_TYPE_BADGE.collection
                const TypeIcon = typeBadge.icon
                const isOwner = Boolean(currentUserId && col.user_id === currentUserId)
                const thumb = col.cover_image_url || (col.photo_urls && col.photo_urls[0]) || null

                return (
                  <article
                    key={col.id}
                    className="flex items-center gap-3 p-3 sm:px-4 hover:bg-muted/30 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={(e) => handleFeedUpvote(e, col.id)}
                      aria-label="Upvote post"
                      className={`flex flex-col items-center justify-center rounded-xl px-2 py-1.5 min-w-[44px] text-xs font-bold transition-colors cursor-pointer ${
                        isLiked
                          ? 'bg-primary/15 text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <ArrowBigUp className={`size-4 ${isLiked ? 'fill-current' : ''}`} />
                      <span className="tabular-nums">{col.likes_count || 0}</span>
                    </button>

                    <Link
                      href={`/community/${col.slug}`}
                      className="grid size-14 sm:size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-muted/40"
                    >
                      {thumb ? (
                        <img src={thumb} alt={col.title} className="h-full w-full object-cover" />
                      ) : (
                        <TypeIcon className="size-5 text-muted-foreground" />
                      )}
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                        <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-0 text-[10px] font-medium ${typeBadge.className}`}>
                          {typeBadge.label}
                        </span>
                        {(col.tags || []).slice(0, 2).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTag(t)}
                            className="text-[11px] text-muted-foreground hover:text-primary cursor-pointer"
                          >
                            #{t}
                          </button>
                        ))}
                      </div>
                      <Link href={`/community/${col.slug}`} className="block">
                        <h3 className="truncate text-sm font-semibold text-foreground hover:text-primary transition-colors">
                          {col.title}
                        </h3>
                      </Link>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                        <Link href={`/user/${col.user_id}`} className="hover:text-foreground font-medium">
                          u/{ownerName}
                        </Link>
                        <span>•</span>
                        <span>{formatRelativeDate(col.created_at)}</span>
                        <span>•</span>
                        <Link href={`/community/${col.slug}#comments`} className="inline-flex items-center gap-1 hover:text-foreground">
                          <MessageSquare className="size-3" />
                          <span>{col.comments_count || 0} comments</span>
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {col.visibility !== 'private' && (
                        <button
                          type="button"
                          onClick={(e) => handleCopyShareLink(e, col.slug)}
                          aria-label="Share link"
                          className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                        >
                          <Share2 className="size-4" />
                        </button>
                      )}
                      {isOwner && (
                        <button
                          type="button"
                          onClick={(e) => handleDeletePost(e, col.id)}
                          aria-label="Delete post"
                          className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      )}
                    </div>
                  </article>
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
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-6 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px disabled:opacity-50 cursor-pointer"
              >
                {loadingMore && <Loader2 className="size-4 animate-spin" />}
                <span>Load More Posts</span>
              </button>
            </div>
          )}
        </div>

        {/* Right: Reddit Community Sidebar */}
        <aside className="hidden lg:flex flex-col gap-4 sticky top-20">
          {/* About Community Widget */}
          <div className="rounded-2xl border border-border bg-card p-4 flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                About Community
              </h2>
              <span className="rounded-md bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-400">
                NSFW
              </span>
            </div>

            <p className="text-xs text-foreground/85 leading-relaxed">
              The place to post RedGIFs finds, model discussions, photo carousels, and curated links with the HotPicsHub community.
            </p>

            <dl className="grid grid-cols-3 gap-2 border-y border-border py-3 text-center">
              <div>
                <dt className="text-[11px] text-muted-foreground">Posts</dt>
                <dd className="text-sm font-bold text-foreground tabular-nums">{communityStats.totalPosts}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-muted-foreground">Authors</dt>
                <dd className="text-sm font-bold text-foreground tabular-nums">{communityStats.contributors}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-muted-foreground">Upvotes</dt>
                <dd className="text-sm font-bold text-foreground tabular-nums">{communityStats.totalUpvotes}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => openComposer('text')}
              className="w-full rounded-full bg-primary py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity cursor-pointer"
            >
              Create Post
            </button>
          </div>

          {/* Topic Flairs Widget */}
          {availableTags.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Topic Flairs
                </h2>
                {selectedTag && (
                  <button
                    type="button"
                    onClick={() => setSelectedTag('')}
                    className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {availableTags.map(([tag, count]) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag((prev) => (prev === tag ? '' : tag))}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Hash className="size-3" />
                    <span>{tag}</span>
                    <span className="opacity-70 text-[10px] tabular-nums">{count}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Top Contributors Widget */}
          {topContributors.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-4 flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Users className="size-3.5" />
                <span>Top Contributors</span>
              </div>
              <ul className="flex flex-col gap-2.5">
                {topContributors.map((u, idx) => (
                  <li key={u.id} className="flex items-center justify-between gap-2">
                    <Link
                      href={`/user/${u.id}`}
                      className="flex items-center gap-2 min-w-0 hover:text-primary transition-colors"
                    >
                      <span className="w-4 text-[11px] font-bold text-muted-foreground tabular-nums">
                        {idx + 1}
                      </span>
                      {u.avatar_url ? (
                        <img src={u.avatar_url} alt={u.name} className="size-6 shrink-0 rounded-full object-cover" />
                      ) : (
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                          {u.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <span className="truncate text-xs font-semibold text-foreground">u/{u.name}</span>
                    </Link>
                    <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                      {u.posts} {u.posts === 1 ? 'post' : 'posts'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Community Rules Widget */}
          <div className="rounded-2xl border border-border bg-card p-4 flex flex-col gap-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <ShieldCheck className="size-3.5" />
              <span>h/HotPicsHub Rules</span>
            </div>
            <ol className="flex flex-col gap-2.5 divide-y divide-border/60">
              {COMMUNITY_RULES.map((rule, i) => (
                <li key={rule.title} className={i > 0 ? 'pt-2.5' : ''}>
                  <p className="text-xs font-semibold text-foreground">
                    {i + 1}. {rule.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-relaxed">
                    {rule.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>

      {/* Tabbed Reddit Create Post Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
          onClick={() => !submittingPost && setCreateOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 my-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold">Create a Post</h2>
                <p className="text-xs text-muted-foreground">Posting to h/HotPicsHub</p>
              </div>
              <button
                type="button"
                onClick={() => !submittingPost && setCreateOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Post Type Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-muted/50 p-1 mb-4 border border-border">
              <button
                type="button"
                onClick={() => setComposerMode('text')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  composerMode === 'text'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <FileText className="size-3.5" />
                <span>Post / Text</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode('link')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  composerMode === 'link'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Film className="size-3.5 text-primary" />
                <span>RedGIFs / Link</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode('photo')}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  composerMode === 'photo'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Images className="size-3.5" />
                <span>Images ({photoFiles.length})</span>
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
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {detectedRedgif && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/30 px-2.5 py-0.5 text-xs font-medium text-primary">
                      <CheckCircle2 className="size-3" />
                      <span>RedGIFs embed detected ({detectedRedgif.id})</span>
                    </div>
                  )}
                </div>
              )}

              {composerMode === 'photo' && (
                <div className="flex flex-col gap-2.5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    onChange={(e) => {
                      handleSelectPhotoFiles(Array.from(e.target.files || []))
                      e.target.value = ''
                    }}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <Upload className="size-5 text-primary" />
                    <span className="text-xs font-semibold text-foreground">
                      {photoFiles.length > 0
                        ? `Add more photos (${photoFiles.length}/15 selected)`
                        : 'Select photos to upload (up to 15, auto-optimized)'}
                    </span>
                  </button>

                  {photoFiles.length > 0 && (
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-44 overflow-y-auto p-1">
                      {photoFiles.map((file, idx) => (
                        <div
                          key={`${file.name}-${file.size}-${idx}`}
                          className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-black/40"
                        >
                          {photoPreviews[idx] && (
                            <img src={photoPreviews[idx]} alt={file.name} className="h-full w-full object-cover" />
                          )}
                          <span className="absolute left-1 top-1 rounded bg-black/70 px-1 py-0.5 text-[9px] font-bold text-white">
                            {idx === 0 ? 'Cover' : idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setPhotoFiles((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label={`Remove ${file.name}`}
                            className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-black/75 text-white hover:bg-destructive"
                          >
                            <X className="size-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  {composerMode === 'text' ? 'Body' : 'Body / Commentary (optional)'}
                </label>
                <textarea
                  rows={composerMode === 'text' ? 5 : 3}
                  maxLength={5000}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={
                    composerMode === 'text'
                      ? 'Write your post text, recommendations, or discussion topic…'
                      : 'Optional commentary…'
                  }
                  className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Topic Flairs (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="redgifs, discussion, links"
                    className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {QUICK_FLAIRS.map((flair) => (
                      <button
                        key={flair}
                        type="button"
                        onClick={() => handleAddQuickFlair(flair)}
                        className="rounded-full bg-muted/60 px-2 py-0.5 text-[10px] text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                      >
                        +{flair}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Visibility
                  </label>
                  <select
                    value={visibility}
                    onChange={(e) => setVisibility(e.target.value as CollectionVisibility)}
                    className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingPost}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:translate-y-px disabled:opacity-50 cursor-pointer"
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
