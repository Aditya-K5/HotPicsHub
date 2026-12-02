'use client'

import { useMemo, useState, useTransition } from 'react'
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
  Users,
  Eye,
  Sparkles,
  ArrowUpDown,
} from 'lucide-react'
import type { CollectionSummary, CollectionVisibility } from '@/lib/data/collection-queries'
import { createCollection } from '@/lib/actions/collection-actions'

const VISIBILITY_META: Record<
  CollectionVisibility,
  { label: string; description: string; icon: React.ElementType; badgeClass: string }
> = {
  public: {
    label: 'Public',
    description: 'Featured in the Community Space for everyone to browse.',
    icon: Globe,
    badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  },
  unlisted: {
    label: 'Unlisted',
    description: 'Hidden from the Community Space, but anyone with the link can view.',
    icon: Link2,
    badgeClass: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  },
  private: {
    label: 'Private',
    description: 'Only you can view this collection.',
    icon: Lock,
    badgeClass: 'border-rose-500/30 bg-rose-500/10 text-rose-400',
  },
}

type SortKey = 'updated' | 'popular' | 'items' | 'newest'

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

export function CollectionsExplorer({
  initialPublicCollections,
  initialMyCollections,
  isLoggedIn,
}: {
  initialPublicCollections: CollectionSummary[]
  initialMyCollections: CollectionSummary[]
  isLoggedIn: boolean
}) {
  const router = useRouter()
  const [tab, setTab] = useState<'public' | 'mine'>('public')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('updated')
  const [myCollections, setMyCollections] = useState<CollectionSummary[]>(initialMyCollections)
  const [publicCollections, setPublicCollections] = useState<CollectionSummary[]>(initialPublicCollections)
  const [createOpen, setCreateOpen] = useState(false)

  // Create modal state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [visibility, setVisibility] = useState<CollectionVisibility>('public')
  const [isPending, startTransition] = useTransition()

  const communityStats = useMemo(() => {
    const totalCollections = publicCollections.length
    const totalItems = publicCollections.reduce((sum, c) => sum + (c.items_count || 0), 0)
    const contributors = new Set(publicCollections.map((c) => c.user_id)).size
    return { totalCollections, totalItems, contributors }
  }, [publicCollections])

  const activeList = tab === 'mine' ? myCollections : publicCollections

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const base = q
      ? activeList.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            (c.description && c.description.toLowerCase().includes(q)) ||
            (c.owner?.name && c.owner.name.toLowerCase().includes(q))
        )
      : [...activeList]

    base.sort((a, b) => {
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0)
      if (sortBy === 'items') return (b.items_count || 0) - (a.items_count || 0)
      if (sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    })

    return base
  }, [activeList, search, sortBy])

  function handleCopyShareLink(e: React.MouseEvent, slug: string) {
    e.preventDefault()
    e.stopPropagation()
    const url = `${window.location.origin}/collections/${slug}`
    navigator.clipboard.writeText(url).then(
      () => toast.success('Collection link copied!'),
      () => toast.error('Could not copy link')
    )
  }

  function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter a collection title.')
      return
    }

    startTransition(async () => {
      const res = await createCollection({
        title: title.trim(),
        description: description.trim() || undefined,
        visibility,
      })

      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to create collection.')
        return
      }

      const created = res.data
      setMyCollections((prev) => [created, ...prev])
      if (created.visibility === 'public') {
        setPublicCollections((prev) => [created, ...prev])
      }
      setCreateOpen(false)
      setTitle('')
      setDescription('')
      setVisibility('public')
      toast.success('Collection created!')
      router.push(`/collections/${created.slug}`)
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Community Space Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-primary/5 p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary mb-3">
              <Sparkles className="size-3.5" />
              <span>Community Space &middot; Links &amp; Photos Only</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Community Collections
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Explore collections shared by the community, or create your own space to store and share links and photos.
            </p>

            {/* Quick Community Stats */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <FolderHeart className="size-4 text-primary" />
                <strong className="font-semibold text-foreground">{communityStats.totalCollections}</strong> public collections
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Images className="size-4 text-primary" />
                <strong className="font-semibold text-foreground">{communityStats.totalItems}</strong> shared links &amp; photos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                <strong className="font-semibold text-foreground">{communityStats.contributors}</strong> contributors
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-95 cursor-pointer"
              >
                <Plus className="size-4" />
                <span>Share a Collection</span>
              </button>
            ) : (
              <Link
                href="/login?redirectTo=/collections"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                <Plus className="size-4" />
                <span>Log in to Share</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Tabs + Sort + Search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('public')}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition cursor-pointer ${
              tab === 'public'
                ? 'bg-foreground text-background'
                : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            Community Feed ({publicCollections.length})
          </button>
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => setTab('mine')}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition cursor-pointer ${
                tab === 'mine'
                  ? 'bg-foreground text-background'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              My Collections ({myCollections.length})
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort collections"
              className="rounded-full border border-border bg-muted/40 py-2 pl-8 pr-4 text-xs font-medium text-foreground focus:border-foreground/40 focus:outline-none cursor-pointer"
            >
              <option value="updated">Recently Updated</option>
              <option value="popular">Most Viewed</option>
              <option value="items">Most Items</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search collections or users..."
              className="w-full rounded-full border border-border bg-muted/40 py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
          <FolderHeart className="size-10 text-muted-foreground/60 mb-3" />
          <h2 className="text-base font-semibold">
            {search
              ? 'No matching collections'
              : tab === 'mine'
              ? 'You have no collections yet'
              : 'No community collections yet'}
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {tab === 'mine'
              ? 'Create your first collection to store and share your favorite links and photos.'
              : 'Be the first community member to share a collection of links and photos.'}
          </p>
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer"
            >
              <Plus className="size-4" />
              <span>Share a Collection</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((col) => {
            const vis = VISIBILITY_META[col.visibility] || VISIBILITY_META.public
            const VisIcon = vis.icon
            const ownerName = col.owner?.name || 'Community Member'
            const ownerInitial = ownerName.charAt(0).toUpperCase()

            return (
              <div
                key={col.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-foreground/25 hover:shadow-lg"
              >
                {/* Cover */}
                <Link
                  href={`/collections/${col.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-muted/50 block"
                >
                  {col.cover_image_url ? (
                    <img
                      src={col.cover_image_url}
                      alt={col.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted/80 to-muted/30">
                      <div className="flex items-center gap-2 text-muted-foreground/60">
                        <Images className="size-6" />
                        <ExternalLink className="size-5" />
                      </div>
                    </div>
                  )}

                  {tab === 'mine' && (
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${vis.badgeClass}`}
                    >
                      <VisIcon className="size-3" />
                      {vis.label}
                    </span>
                  )}

                  {col.visibility !== 'private' && (
                    <button
                      type="button"
                      onClick={(e) => handleCopyShareLink(e, col.slug)}
                      title="Copy share link"
                      aria-label="Copy share link"
                      className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 hover:bg-black/80 cursor-pointer"
                    >
                      <Share2 className="size-3.5" />
                    </button>
                  )}
                </Link>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <Link href={`/collections/${col.slug}`} className="block">
                    <h3 className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {col.title}
                    </h3>
                    {col.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {col.description}
                      </p>
                    )}
                  </Link>

                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground pt-2.5 border-t border-border/60">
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
                      <span className="truncate font-medium text-foreground/90">{ownerName}</span>
                    </Link>

                    <div className="flex shrink-0 items-center gap-2.5 text-[11px]">
                      <span className="inline-flex items-center gap-1" title="Views">
                        <Eye className="size-3" />
                        {col.views}
                      </span>
                      <span className="font-medium text-foreground">
                        {col.items_count} {col.items_count === 1 ? 'item' : 'items'}
                      </span>
                      <span className="hidden sm:inline text-muted-foreground/70">
                        {formatRelativeDate(col.updated_at)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Create Collection Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !isPending && setCreateOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Share a Collection</h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Favorite Links & Sets"
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Description (optional)
                </label>
                <textarea
                  rows={3}
                  maxLength={600}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What's in this collection?"
                  className="w-full resize-none rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Visibility
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {(['public', 'unlisted', 'private'] as CollectionVisibility[]).map((v) => {
                    const meta = VISIBILITY_META[v]
                    const Icon = meta.icon
                    const selected = visibility === v
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVisibility(v)}
                        className={`flex items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                          selected
                            ? 'border-primary bg-primary/10'
                            : 'border-border bg-muted/20 hover:bg-muted/40'
                        }`}
                      >
                        <Icon className={`mt-0.5 size-4 shrink-0 ${selected ? 'text-primary' : 'text-muted-foreground'}`} />
                        <div>
                          <div className="text-sm font-medium text-foreground">{meta.label}</div>
                          <div className="text-xs text-muted-foreground">{meta.description}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  disabled={isPending}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="size-4 animate-spin" />}
                  <span>Create</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
