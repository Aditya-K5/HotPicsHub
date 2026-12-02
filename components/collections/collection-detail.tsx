'use client'

import { useMemo, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  ImagePlus,
  Link2,
  LinkIcon,
  Loader2,
  Lock,
  Settings,
  Share2,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import type {
  CollectionDetailData,
  CollectionItem,
  CollectionVisibility,
} from '@/lib/data/collection-queries'
import {
  addLinkToCollection,
  addPhotoUrlToCollection,
  deleteCollection,
  deleteCollectionItem,
  updateCollection,
} from '@/lib/actions/collection-actions'

const VISIBILITY_BADGE: Record<
  CollectionVisibility,
  { label: string; icon: React.ElementType; className: string }
> = {
  public: {
    label: 'Public',
    icon: Globe,
    className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
  },
  unlisted: {
    label: 'Unlisted (Shareable Link)',
    icon: Link2,
    className: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
  },
  private: {
    label: 'Private',
    icon: Lock,
    className: 'border-rose-500/30 bg-rose-500/10 text-rose-400',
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

export function CollectionDetail({ initialData }: { initialData: CollectionDetailData }) {
  const router = useRouter()
  const [collection, setCollection] = useState(initialData)
  const [items, setItems] = useState<CollectionItem[]>(initialData.items)
  const [filter, setFilter] = useState<'all' | 'photo' | 'link'>('all')
  const [lightboxPhoto, setLightboxPhoto] = useState<CollectionItem | null>(null)

  // Modals
  const [addLinkOpen, setAddLinkOpen] = useState(false)
  const [addPhotoOpen, setAddPhotoOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  // Add Link form
  const [linkUrl, setLinkUrl] = useState('')
  const [linkTitle, setLinkTitle] = useState('')
  const [linkNote, setLinkNote] = useState('')

  // Add Photo form
  const [photoMode, setPhotoMode] = useState<'upload' | 'url'>('upload')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoUrl, setPhotoUrl] = useState('')
  const [photoTitle, setPhotoTitle] = useState('')
  const [photoNote, setPhotoNote] = useState('')
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Settings form
  const [editTitle, setEditTitle] = useState(initialData.title)
  const [editDescription, setEditDescription] = useState(initialData.description || '')
  const [editVisibility, setEditVisibility] = useState<CollectionVisibility>(initialData.visibility)

  const [isPending, startTransition] = useTransition()

  const photoCount = useMemo(() => items.filter((i) => i.item_type === 'photo').length, [items])
  const linkCount = useMemo(() => items.filter((i) => i.item_type === 'link').length, [items])

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items
    return items.filter((i) => i.item_type === filter)
  }, [items, filter])

  const vis = VISIBILITY_BADGE[collection.visibility] || VISIBILITY_BADGE.public
  const VisIcon = vis.icon

  function handleCopyShareLink() {
    const url = `${window.location.origin}/collections/${collection.slug}`
    navigator.clipboard.writeText(url).then(
      () => toast.success('Share link copied to clipboard!'),
      () => toast.error('Could not copy link.')
    )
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
      toast.success('Link added to collection!')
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

    if (!photoFile) {
      toast.error('Please select a photo file.')
      return
    }

    setUploadingPhoto(true)
    try {
      const fd = new FormData()
      fd.append('collectionId', collection.id)
      fd.append('file', photoFile)
      if (photoTitle.trim()) fd.append('title', photoTitle.trim())
      if (photoNote.trim()) fd.append('note', photoNote.trim())

      const response = await fetch('/api/collections/upload', {
        method: 'POST',
        body: fd,
      })
      const payload = await response.json()
      if (!response.ok || !payload.item) {
        toast.error(payload.error || 'Photo upload failed.')
        return
      }

      setItems((prev) => [payload.item as CollectionItem, ...prev])
      setPhotoFile(null)
      setPhotoTitle('')
      setPhotoNote('')
      setAddPhotoOpen(false)
      toast.success('Photo uploaded to collection!')
    } catch {
      toast.error('Network error while uploading photo.')
    } finally {
      setUploadingPhoto(false)
    }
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
      toast.success('Removed from collection')
    })
  }

  function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const res = await updateCollection(collection.id, {
        title: editTitle,
        description: editDescription || null,
        visibility: editVisibility,
      })
      if (res.error || !res.data) {
        toast.error(res.error || 'Failed to update collection.')
        return
      }
      setCollection((prev) => ({
        ...prev,
        title: res.data!.title,
        description: res.data!.description,
        visibility: res.data!.visibility,
      }))
      setSettingsOpen(false)
      toast.success('Collection updated!')
    })
  }

  function handleDeleteCollection() {
    if (!confirm('Delete this entire collection and all its saved links & photos?')) return
    startTransition(async () => {
      const res = await deleteCollection(collection.id)
      if (res.error) {
        toast.error(res.error)
        return
      }
      toast.success('Collection deleted')
      router.push('/collections')
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top Back + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/collections"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Community Space</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {collection.visibility !== 'private' && (
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted cursor-pointer"
            >
              <Share2 className="size-3.5" />
              <span>Copy Share Link</span>
            </button>
          )}

          {collection.isOwner && (
            <>
              <button
                type="button"
                onClick={() => setAddLinkOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90 cursor-pointer"
              >
                <LinkIcon className="size-3.5" />
                <span>Add Link</span>
              </button>
              <button
                type="button"
                onClick={() => setAddPhotoOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted cursor-pointer"
              >
                <ImagePlus className="size-3.5" />
                <span>Add Photo</span>
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Collection settings"
                className="grid size-8 place-items-center rounded-full border border-border bg-muted/40 text-muted-foreground transition hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <Settings className="size-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Collection Header */}
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${vis.className}`}>
            <VisIcon className="size-3" />
            {vis.label}
          </span>
          <span className="text-xs text-muted-foreground">
            {photoCount} {photoCount === 1 ? 'photo' : 'photos'} &middot; {linkCount}{' '}
            {linkCount === 1 ? 'link' : 'links'}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{collection.title}</h1>
        {collection.description && (
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground whitespace-pre-line">
            {collection.description}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <Link
            href={`/user/${collection.user_id}`}
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            {collection.owner?.avatar_url ? (
              <img
                src={collection.owner.avatar_url}
                alt={collection.owner.name || 'User'}
                className="size-5 rounded-full object-cover"
              />
            ) : (
              <span className="grid size-5 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                {(collection.owner?.name || 'U').charAt(0).toUpperCase()}
              </span>
            )}
            <span>
              Shared by <strong className="font-medium text-foreground">{collection.owner?.name || 'User'}</strong>
            </span>
          </Link>
          <span>&middot;</span>
          <span>{collection.views} views</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-3">
        {(
          [
            { key: 'all', label: `All (${items.length})` },
            { key: 'photo', label: `Photos (${photoCount})` },
            { key: 'link', label: `Links (${linkCount})` },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              filter === t.key
                ? 'bg-foreground text-background'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      {visibleItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
          <p className="text-sm font-medium text-foreground">
            No {filter === 'all' ? 'links or photos' : `${filter}s`} in this collection yet.
          </p>
          {collection.isOwner && (
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAddLinkOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground cursor-pointer"
              >
                <LinkIcon className="size-3.5" />
                Add Link
              </button>
              <button
                type="button"
                onClick={() => setAddPhotoOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-4 py-2 text-xs font-semibold text-foreground cursor-pointer"
              >
                <ImagePlus className="size-3.5" />
                Add Photo
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            if (item.item_type === 'photo' && item.photo_url) {
              return (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(item)}
                    className="block aspect-[4/3] w-full overflow-hidden bg-muted/40 cursor-pointer"
                  >
                    <img
                      src={item.photo_url}
                      alt={item.title || 'Collection photo'}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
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
                    {collection.isOwner && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDeleteItem(item.id)}
                        aria-label="Delete photo"
                        className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition cursor-pointer"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                </div>
              )
            }

            // Link item
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/25"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1.5">
                      <LinkIcon className="size-3.5 text-primary shrink-0" />
                      <span className="truncate">{getHostname(item.url)}</span>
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

                  {collection.isOwner && (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDeleteItem(item.id)}
                      aria-label="Delete link"
                      className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition cursor-pointer"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                  <span className="truncate text-[11px] text-muted-foreground/80">
                    {item.url}
                  </span>
                  <a
                    href={item.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground hover:bg-muted/80 transition"
                  >
                    <span>Open</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Lightbox for Photo */}
      {lightboxPhoto && lightboxPhoto.photo_url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="size-5" />
          </button>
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
              <div className="text-center text-white">
                {lightboxPhoto.title && <p className="text-sm font-semibold">{lightboxPhoto.title}</p>}
                {lightboxPhoto.note && <p className="text-xs text-white/70 mt-0.5">{lightboxPhoto.note}</p>}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Link Modal */}
      {addLinkOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !isPending && setAddLinkOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add Link</h2>
              <button
                type="button"
                onClick={() => setAddLinkOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-muted cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleAddLink} className="flex flex-col gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">URL *</label>
                <input
                  type="url"
                  required
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com/..."
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Title (optional)</label>
                <input
                  type="text"
                  maxLength={160}
                  value={linkTitle}
                  onChange={(e) => setLinkTitle(e.target.value)}
                  placeholder="Descriptive title"
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Note (optional)</label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={linkNote}
                  onChange={(e) => setLinkNote(e.target.value)}
                  placeholder="Short note..."
                  className="w-full resize-none rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setAddLinkOpen(false)}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50 cursor-pointer"
                >
                  {isPending && <Loader2 className="size-4 animate-spin" />}
                  <span>Save Link</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {addPhotoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !uploadingPhoto && !isPending && setAddPhotoOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Add Photo</h2>
              <button
                type="button"
                onClick={() => setAddPhotoOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-muted cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setPhotoMode('upload')}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition cursor-pointer ${
                  photoMode === 'upload' ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
                }`}
              >
                Upload Photo
              </button>
              <button
                type="button"
                onClick={() => setPhotoMode('url')}
                className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition cursor-pointer ${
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
                    accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center hover:bg-muted/50 transition cursor-pointer"
                  >
                    <Upload className="size-6 text-primary" />
                    <span className="text-sm font-medium">
                      {photoFile ? photoFile.name : 'Choose a photo (JPG, PNG, WEBP, GIF)'}
                    </span>
                    <span className="text-xs text-muted-foreground">Max 15MB &middot; Photos only</span>
                  </button>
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
                    placeholder="https://..."
                    className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Title (optional)</label>
                <input
                  type="text"
                  maxLength={160}
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Photo title"
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Note (optional)</label>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={photoNote}
                  onChange={(e) => setPhotoNote(e.target.value)}
                  placeholder="Short note..."
                  className="w-full resize-none rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setAddPhotoOpen(false)}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadingPhoto || isPending}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50 cursor-pointer"
                >
                  {(uploadingPhoto || isPending) && <Loader2 className="size-4 animate-spin" />}
                  <span>{photoMode === 'upload' ? 'Upload Photo' : 'Add Photo'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => !isPending && setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Collection Settings</h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-muted cursor-pointer"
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
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Description</label>
                <textarea
                  rows={3}
                  maxLength={600}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full resize-none rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Visibility</label>
                <select
                  value={editVisibility}
                  onChange={(e) => setEditVisibility(e.target.value as CollectionVisibility)}
                  className="w-full rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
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
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10 cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                  Delete Collection
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className="rounded-full px-4 py-2 text-sm text-muted-foreground hover:bg-muted cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50 cursor-pointer"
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
    </div>
  )
}
