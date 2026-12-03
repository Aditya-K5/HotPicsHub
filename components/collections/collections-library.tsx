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
  Eye,
  Hash,
  Trash2,
  ArrowUpDown,
} from 'lucide-react'
import type { CollectionSummary, CollectionVisibility } from '@/lib/data/collection-queries'
import {
  createCollection,
  deleteCollection,
  loadMorePublicCollections,
} from '@/lib/actions/collection-actions'

const VISIBILITY_META: Record<
  CollectionVisibility,
  { label: string; description: string; icon: React.ElementType; badgeClass: string }
> = {
  public: {
    label: 'Public',
    description: 'Anyone can discover and view this collection.',
    icon: Globe,
    badgeClass: 'border-border bg-muted text-foreground',
  },
  unlisted: {
    label: 'Unlisted',
    description: 'Hidden from browse, viewable by anyone with the link.',
    icon: Link2,
    badgeClass: 'border-border bg-muted text-muted-foreground',
  },
  private: {
    label: 'Private',
    description: 'Only you can view this collection.',
    icon: Lock,
    badgeClass: 'border-destructive/40 bg-destructive/10 text-destructive',
  },
}

type SortKey = 'updated' | 'popular' | 'items' | 'newest'

export function CollectionsLibrary({
  initialPublicCollections,
  totalPublicCount,
  initialMyCollections,
  isLoggedIn,
  currentUserId = null,
}: {
  initialPublicCollections: CollectionSummary[]
  totalPublicCount?: number
  initialMyCollections: CollectionSummary[]
  isLoggedIn: boolean
  currentUserId?: string | null
}) {
  const router = useRouter()
  const [tab, setTab] = useState<'public' | 'mine'>(
    isLoggedIn && initialMyCollections.length > 0 ? 'mine' : 'public'
  )
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('updated')
  const [myCollections, setMyCollections] = useState<CollectionSummary[]>(initialMyCollections)
  const [publicCollections, setPublicCollections] = useState<CollectionSummary[]>(initialPublicCollections)
  const [totalPublic, setTotalPublic] = useState<number>(totalPublicCount ?? initialPublicCollections.length)
  const [loadingMore, setLoadingMore] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)

  // Create Collection Modal
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [visibility, setVisibility] = useState<CollectionVisibility>('public')
  const [isPending, startTransition] = useTransition()

  const activeList = tab === 'mine' ? myCollections : publicCollections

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
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.owner?.name && c.owner.name.toLowerCase().includes(q)) ||
        (c.tags || []).some((t) => t.toLowerCase().includes(q))
      )
    })

    const sorted = [...base]
    sorted.sort((a, b) => {
      if (sortBy === 'popular') return (b.views || 0) - (a.views || 0)
      if (sortBy === 'items') return (b.items_count || 0) - (a.items_count || 0)
      if (sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    })

    return sorted
  }, [activeList, search, selectedTag, sortBy])

  const hasMorePublic =
    tab === 'public' && !search.trim() && !selectedTag && publicCollections.length < totalPublic

  async function handleLoadMore() {
    if (loadingMore) return
    setLoadingMore(true)
    try {
      const res = await loadMorePublicCollections({
        scope: 'collections',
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
      () => toast.success('Collection link copied!'),
      () => toast.error('Could not copy link')
    )
  }

  function handleDeleteCollection(e: React.MouseEvent, colId: string) {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm('Delete this collection and all its saved links and photos?')) return

    startTransition(async () => {
      const res = await deleteCollection(colId)
      if (res.error) {
        toast.error(res.error)
        return
      }
      setMyCollections((prev) => prev.filter((c) => c.id !== colId))
      setPublicCollections((prev) => prev.filter((c) => c.id !== colId))
      setTotalPublic((prev) => Math.max(0, prev - 1))
      toast.success('Collection deleted')
    })
  }

  function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter a collection title.')
      return
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    startTransition(async () => {
      const res = await createCollection({
        title: title.trim(),
        description: description.trim() || undefined,
        postType: 'collection',
        visibility,
        tags: parsedTags,
      })

      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to create collection.')
        return
      }

      const created = res.data
      setMyCollections((prev) => [created, ...prev])
      if (created.visibility === 'public') {
        setPublicCollections((prev) => [created, ...prev])
        setTotalPublic((prev) => prev + 1)
      }
      setCreateOpen(false)
      setTitle('')
      setDescription('')
      setTagsInput('')
      setVisibility('public')
      toast.success('Collection created!')
      router.push(`/collections/${created.slug}`)
    })
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <header className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Collections
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Store, organize, and share folders of your links and photos.
          </p>
        </div>

        <dl className="flex items-center gap-4 text-xs text-muted-foreground shrink-0">
          <div className="flex items-baseline gap-1.5">
            <dt>Public</dt>
            <dd className="font-semibold text-foreground tabular-nums">{totalPublic}</dd>
          </div>
          {isLoggedIn && (
            <>
              <div className="h-3.5 w-px bg-border" aria-hidden="true" />
              <div className="flex items-baseline gap-1.5">
                <dt>Yours</dt>
                <dd className="font-semibold text-foreground tabular-nums">{myCollections.length}</dd>
              </div>
            </>
          )}
        </dl>
      </header>

      {/* Search Bar + New Collection Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search collections, tags, or creators…"
            className="w-full min-h-10 rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        {isLoggedIn ? (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <Plus className="size-4" />
            <span>New Collection</span>
          </button>
        ) : (
          <Link
            href="/login?redirectTo=/collections"
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus className="size-4" />
            <span>Log in to Create</span>
          </Link>
        )}
      </div>

      {/* Tabs + Sort */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {isLoggedIn && (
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
              My Collections ({myCollections.length})
            </button>
          )}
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
            Public Collections ({totalPublic})
          </button>
        </div>

        <div className="relative flex items-center w-fit">
          <ArrowUpDown className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort collections"
            className="min-h-9 rounded-lg border border-border bg-card py-1.5 pl-8 pr-4 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <option value="updated">Recently Updated</option>
            <option value="popular">Most Viewed</option>
            <option value="items">Most Items</option>
            <option value="newest">Newest</option>
          </select>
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

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <FolderHeart className="size-9 text-muted-foreground/60 mb-3" />
          <h2 className="text-base font-semibold">
            {search || selectedTag
              ? 'No matching collections'
              : tab === 'mine'
              ? 'You have no collections yet'
              : 'No public collections yet'}
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Create a collection to save and share links and photos.
          </p>
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <Plus className="size-4" />
              <span>New Collection</span>
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((col) => {
              const vis = VISIBILITY_META[col.visibility] || VISIBILITY_META.public
              const VisIcon = vis.icon
              const ownerName = col.owner?.name || 'User'
              const isOwner = Boolean(currentUserId && col.user_id === currentUserId)

              return (
                <div
                  key={col.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/30"
                >
                  <Link
                    href={`/collections/${col.slug}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-muted/40 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {col.cover_image_url ? (
                      <img
                        src={col.cover_image_url}
                        alt={col.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center gap-3 text-muted-foreground/60">
                        <Images className="size-6" />
                        <ExternalLink className="size-5" />
                      </div>
                    )}

                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${vis.badgeClass}`}
                    >
                      <VisIcon className="size-3" />
                      {vis.label}
                    </span>

                    <div className="absolute right-3 top-3 flex items-center gap-1.5">
                      {col.visibility !== 'private' && (
                        <button
                          type="button"
                          onClick={(e) => handleCopyShareLink(e, col.slug)}
                          title="Copy share link"
                          aria-label="Copy share link"
                          className="grid size-8 place-items-center rounded-lg bg-black/75 text-white hover:bg-black/90 active:translate-y-px cursor-pointer"
                        >
                          <Share2 className="size-3.5" />
                        </button>
                      )}
                      {isOwner && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCollection(e, col.id)}
                          title="Delete collection"
                          aria-label="Delete collection"
                          className="grid size-8 place-items-center rounded-lg bg-black/75 text-destructive hover:bg-black/90 active:translate-y-px cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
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
                      {col.tags && col.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {col.tags.slice(0, 3).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setSelectedTag(t)}
                              className="rounded-md bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              #{t}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground pt-2.5 border-t border-border">
                      <Link
                        href={`/user/${col.user_id}`}
                        className="truncate font-medium text-foreground/90 hover:text-primary transition-colors"
                      >
                        {ownerName}
                      </Link>
                      <div className="flex shrink-0 items-center gap-3 tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="size-3.5" />
                          {col.views}
                        </span>
                        <span className="font-medium text-foreground">
                          {col.items_count} {col.items_count === 1 ? 'item' : 'items'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {hasMorePublic && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                disabled={loadingMore}
                onClick={handleLoadMore}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-card px-5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:translate-y-px disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                {loadingMore && <Loader2 className="size-4 animate-spin" />}
                <span>Load More Collections</span>
              </button>
            </div>
          )}
        </>
      )}

      {/* Create Collection Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => !isPending && setCreateOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-border bg-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">New Collection</h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px cursor-pointer"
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
                  placeholder="e.g., Favorite Links & Photos"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                  placeholder="What is in this collection?"
                  className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="links, photos, favorites"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                        className={`flex items-start gap-3 rounded-lg border p-3 text-left active:translate-y-px transition-colors cursor-pointer ${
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
                  className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground active:translate-y-px disabled:opacity-50 cursor-pointer"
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
