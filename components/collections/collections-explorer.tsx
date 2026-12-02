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
} from 'lucide-react'
import type { CollectionSummary, CollectionVisibility } from '@/lib/data/collection-queries'
import { createCollection } from '@/lib/actions/collection-actions'

const VISIBILITY_META: Record<
  CollectionVisibility,
  { label: string; description: string; icon: React.ElementType; badgeClass: string }
> = {
  public: {
    label: 'Public',
    description: 'Anyone can discover and view this collection.',
    icon: Globe,
    badgeClass: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  },
  unlisted: {
    label: 'Unlisted',
    description: 'Hidden from browse, but anyone with the link can view.',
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
  const [tab, setTab] = useState<'public' | 'mine'>(
    isLoggedIn && initialMyCollections.length > 0 ? 'mine' : 'public'
  )
  const [search, setSearch] = useState('')
  const [myCollections, setMyCollections] = useState<CollectionSummary[]>(initialMyCollections)
  const [publicCollections, setPublicCollections] = useState<CollectionSummary[]>(initialPublicCollections)
  const [createOpen, setCreateOpen] = useState(false)

  // Create modal state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [visibility, setVisibility] = useState<CollectionVisibility>('public')
  const [isPending, startTransition] = useTransition()

  const activeList = tab === 'mine' ? myCollections : publicCollections

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return activeList
    return activeList.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.owner?.name && c.owner.name.toLowerCase().includes(q))
    )
  }, [activeList, search])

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
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <FolderHeart className="size-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Collections
            </h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Store and share your collections of links and photos.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-95 cursor-pointer"
            >
              <Plus className="size-4" />
              <span>New Collection</span>
            </button>
          ) : (
            <Link
              href="/login?redirectTo=/collections"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
            >
              <Plus className="size-4" />
              <span>Log in to Create</span>
            </Link>
          )}
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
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
            Public Collections ({publicCollections.length})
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

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter collections..."
            className="w-full rounded-full border border-border bg-muted/40 py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
          />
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
              : 'No public collections yet'}
          </h2>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {tab === 'mine'
              ? 'Create your first collection to store and share your favorite links and photos.'
              : 'Be the first to publish a collection of links and photos.'}
          </p>
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer"
            >
              <Plus className="size-4" />
              <span>Create Collection</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((col) => {
            const vis = VISIBILITY_META[col.visibility] || VISIBILITY_META.public
            const VisIcon = vis.icon

            return (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-foreground/25 hover:shadow-lg"
              >
                {/* Cover */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted/50">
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

                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md ${vis.badgeClass}`}
                  >
                    <VisIcon className="size-3" />
                    {vis.label}
                  </span>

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
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <h3 className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {col.title}
                    </h3>
                    {col.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {col.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/60">
                    <span className="truncate">
                      by <strong className="font-medium text-foreground">{col.owner?.name || 'User'}</strong>
                    </span>
                    <span className="shrink-0 font-medium">
                      {col.items_count} {col.items_count === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                </div>
              </Link>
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
              <h2 className="text-lg font-bold">Create Collection</h2>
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
