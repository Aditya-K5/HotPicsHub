'use client'

import { useState, useEffect } from 'react'
import { offlineDeleteCelebrity } from '@/lib/offline/actions'
import { cacheCelebrities, getCachedCelebrities } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, Loader2, Search, Star, ExternalLink, User } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Upload, Images, Tags, Layers, Grid3x3 } from 'lucide-react'
import { CelebrityForm, type CelebrityFormData } from '@/components/celebrity-form'
import Link from 'next/link'

type Celebrity = CelebrityFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
}

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function CelebrityManagement({ initialCelebrities = [] }: { initialCelebrities: Celebrity[] }) {
  const [celebrities, setCelebrities] = useState<Celebrity[]>(initialCelebrities)
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCelebrity, setEditingCelebrity] = useState<Celebrity | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string; imageCount: number } | null>(null)

  useEffect(() => {
    if (initialCelebrities && initialCelebrities.length > 0) {
      cacheCelebrities(initialCelebrities)
    } else {
      getCachedCelebrities().then((cached: any[] | null) => {
        if (cached && cached.length > 0) {
          setCelebrities(cached)
        }
      })
    }
  }, [initialCelebrities])

  const filtered = celebrities.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  function openCreate() {
    setEditingCelebrity(null)
    setShowForm(true)
  }

  function openEdit(celebrity: Celebrity) {
    setEditingCelebrity(celebrity)
    setShowForm(true)
  }

  function handleSaved(saved: Celebrity & { id: string; thumbnail_url: string | null }) {
    setCelebrities(prev => {
      const exists = prev.some(c => c.id === saved.id)
      if (exists) return prev.map(c => c.id === saved.id ? { ...c, ...saved } : c)
      return [saved, ...prev]
    })
    setShowForm(false)
    setEditingCelebrity(null)
    toast.success(editingCelebrity ? `"${saved.name}" updated` : `"${saved.name}" created`)
  }

  async function handleDeleteClick(celebrity: Celebrity) {
    setDeletingId(celebrity.id)
    try {
      const res = await offlineDeleteCelebrity(celebrity.id)
      const data = res

      if (data.requiresConfirm) {
        setDeleteConfirm({ id: celebrity.id, name: celebrity.name, imageCount: data.imageCount || 0 })
        return
      }

      if (res.error) {
        toast.error(data.error || 'Failed to delete celebrity')
        return
      }

      setCelebrities(prev => prev.filter(c => c.id !== celebrity.id))
      toast.success(`"${celebrity.name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  async function handleForceDelete() {
    if (!deleteConfirm) return
    const { id, name } = deleteConfirm
    setDeleteConfirm(null)
    setDeletingId(id)
    try {
      const res = await offlineDeleteCelebrity(id, true)
      const data = res
      if (res.error) { toast.error(data.error || 'Failed to delete celebrity'); return }
      setCelebrities(prev => prev.filter(c => c.id !== id))
      toast.success(`"${name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />
      <AdminMobileNav />

      <div className="flex min-h-screen w-full">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Celebrity Profiles</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Public figures, mainstream spotlights, and trending celebrity photo archives.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
            >
              <Plus className="size-4" />
              New celebrity
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search celebrities..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </div>

          {/* Celebrities table */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <Star className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-4 font-medium">
                {searchQuery ? 'No celebrities match your search.' : 'No celebrities yet.'}
              </p>
              {!searchQuery && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first celebrity profile to get started.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Celebrity</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Slug</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden md:table-cell">Images</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((celebrity, i) => (
                    <tr
                      key={celebrity.id}
                      className={`border-b border-border last:border-0 transition hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {celebrity.thumbnail_url ? (
                            <img
                              src={celebrity.thumbnail_url}
                              alt={celebrity.name}
                              className="size-10 rounded-lg object-cover shrink-0"
                            />
                          ) : (
                            <span className="grid size-10 place-items-center rounded-lg bg-muted shrink-0">
                              <Star className="size-5 text-muted-foreground" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium truncate">{celebrity.name}</p>
                              <EntitySyncBadge entityId={celebrity.id} />
                              <Link
                                href={`/celebrity/${celebrity.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                                title="View public celebrity page"
                              >
                                <ExternalLink className="size-3" />
                              </Link>
                            </div>
                            {celebrity.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-[220px]">{celebrity.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {celebrity.slug}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden md:table-cell">
                        {celebrity.image_count ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(celebrity)}
                            disabled={!!deletingId}
                            aria-label={`Edit ${celebrity.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(celebrity)}
                            disabled={!!deletingId}
                            aria-label={`Delete ${celebrity.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                          >
                            {deletingId === celebrity.id
                              ? <Loader2 className="size-4 animate-spin" />
                              : <Trash2 className="size-4" />
                            }
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          </div>
        </main>
      </div>

      {/* Create / Edit form modal */}
      {showForm && (
        <CelebrityForm
          initial={editingCelebrity ? {
            id: editingCelebrity.id,
            name: editingCelebrity.name,
            slug: editingCelebrity.slug,
            description: editingCelebrity.description || '',
            thumbnail_url: editingCelebrity.thumbnail_url,
          } : undefined}
          onClose={() => { setShowForm(false); setEditingCelebrity(null) }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h2 className="text-lg font-semibold">Delete celebrity?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>"{deleteConfirm.name}"</strong> has{' '}
              <strong>{deleteConfirm.imageCount} image{deleteConfirm.imageCount !== 1 ? 's' : ''}</strong>{' '}
              associated with it. Deleting this celebrity will disassociate those images (they will not be deleted).
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="h-10 rounded-xl border border-input px-4 text-sm hover:bg-muted transition"
              >
                Cancel
              </button>
              <button
                onClick={handleForceDelete}
                className="h-10 rounded-xl bg-destructive px-4 text-sm font-medium text-white hover:bg-destructive/80 transition"
              >
                Delete anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
