'use client'

import { useEffect, useState, useTransition } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { FolderHeart, Plus, Loader2, X, Globe, Link2, Lock, Check } from 'lucide-react'
import {
  addPhotoUrlToCollection,
  createCollection,
  getMyCollectionsForPicker,
} from '@/lib/actions/collection-actions'
import type { CollectionVisibility } from '@/lib/data/collection-queries'

type PickerCollection = {
  id: string
  title: string
  slug: string
  visibility: CollectionVisibility
  items_count: number
}

export function SaveToCollectionModal({
  open,
  onClose,
  photoUrl,
  title,
  imageId,
}: {
  open: boolean
  onClose: () => void
  photoUrl: string
  title?: string
  imageId?: string
}) {
  const [loading, setLoading] = useState(false)
  const [requiresAuth, setRequiresAuth] = useState(false)
  const [collections, setCollections] = useState<PickerCollection[]>([])
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set())
  const [creating, setCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newVisibility, setNewVisibility] = useState<CollectionVisibility>('public')
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setLoading(true)
    setRequiresAuth(false)
    setSavedIds(new Set())

    getMyCollectionsForPicker().then((res) => {
      if (cancelled) return
      setLoading(false)
      if (res.error === 'Not logged in') {
        setRequiresAuth(true)
        return
      }
      setCollections(res.collections || [])
    })

    return () => {
      cancelled = true
    }
  }, [open])

  if (!open) return null

  function handleSaveToExisting(col: PickerCollection) {
    if (savedIds.has(col.id)) return
    startTransition(async () => {
      const res = await addPhotoUrlToCollection({
        collectionId: col.id,
        photoUrl,
        title,
        imageId,
      })
      if (res.error) {
        toast.error(res.error)
        return
      }
      setSavedIds((prev) => new Set(prev).add(col.id))
      setCollections((prev) =>
        prev.map((c) => (c.id === col.id ? { ...c, items_count: c.items_count + 1 } : c))
      )
      toast.success(`Saved to "${col.title}"`)
    })
  }

  function handleCreateAndSave(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return

    startTransition(async () => {
      const created = await createCollection({
        title: newTitle.trim(),
        postType: 'collection',
        visibility: newVisibility,
      })
      if (created.error || !created.data) {
        toast.error(created.error || 'Failed to create collection.')
        return
      }

      const added = await addPhotoUrlToCollection({
        collectionId: created.data.id,
        photoUrl,
        title,
        imageId,
      })
      if (added.error) {
        toast.error(added.error)
        return
      }

      const newCol: PickerCollection = {
        id: created.data.id,
        title: created.data.title,
        slug: created.data.slug,
        visibility: created.data.visibility,
        items_count: 1,
      }
      setCollections((prev) => [newCol, ...prev])
      setSavedIds((prev) => new Set(prev).add(newCol.id))
      setNewTitle('')
      setCreating(false)
      toast.success(`Created "${newCol.title}" and saved photo!`)
    })
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-border bg-card p-5 text-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FolderHeart className="size-5 text-primary" />
            <h2 className="text-base font-bold">Save to Collection</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <X className="size-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-10 text-muted-foreground">
            <Loader2 className="size-5 animate-spin mr-2" />
            <span className="text-sm">Loading your collections…</span>
          </div>
        ) : requiresAuth ? (
          <div className="rounded-lg border border-border bg-muted/30 p-5 text-center">
            <p className="text-sm text-muted-foreground">
              Log in to organize and share your collections of links and photos.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Log in
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {collections.length > 0 && (
              <div className="max-h-60 overflow-y-auto flex flex-col gap-1.5 pr-1">
                {collections.map((col) => {
                  const isAdded = savedIds.has(col.id)
                  const VisIcon =
                    col.visibility === 'private'
                      ? Lock
                      : col.visibility === 'unlisted'
                      ? Link2
                      : Globe

                  return (
                    <button
                      key={col.id}
                      type="button"
                      disabled={isPending || isAdded}
                      onClick={() => handleSaveToExisting(col)}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                        isAdded
                          ? 'border-primary/40 bg-primary/10'
                          : 'border-border bg-muted/20 hover:bg-muted/50'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <VisIcon className="size-3.5 text-muted-foreground shrink-0" />
                          <span className="truncate text-sm font-medium">{col.title}</span>
                        </div>
                        <span className="text-xs text-muted-foreground tabular-nums">
                          {col.items_count} {col.items_count === 1 ? 'item' : 'items'}
                        </span>
                      </div>
                      {isAdded ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          <Check className="size-4" />
                          Saved
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-primary">Save</span>
                      )}
                    </button>
                  )
                })}
              </div>
            )}

            {!creating ? (
              <button
                type="button"
                onClick={() => setCreating(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2.5 text-xs font-semibold text-foreground hover:bg-muted/40 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                <Plus className="size-4 text-primary" />
                <span>Create New Collection</span>
              </button>
            ) : (
              <form
                onSubmit={handleCreateAndSave}
                className="flex flex-col gap-2.5 rounded-lg border border-border bg-muted/20 p-3"
              >
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="New collection title…"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
                <div className="flex items-center justify-between gap-2">
                  <select
                    value={newVisibility}
                    onChange={(e) => setNewVisibility(e.target.value as CollectionVisibility)}
                    className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  >
                    <option value="public">Public</option>
                    <option value="unlisted">Unlisted</option>
                    <option value="private">Private</option>
                  </select>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCreating(false)}
                      className="rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted active:translate-y-px cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isPending}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground active:translate-y-px cursor-pointer"
                    >
                      {isPending && <Loader2 className="size-3 animate-spin" />}
                      <span>Create &amp; Save</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
