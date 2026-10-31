'use client'

import { useState, useMemo, useEffect } from 'react'
import { offlineDeleteModel } from '@/lib/offline/actions'
import { cacheModels, getCachedModels } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
import { Plus, Pencil, Trash2, User, Loader2, Search, Database, RefreshCw, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { Upload, Images, Tags, Layers } from 'lucide-react'
import { ModelForm, type ModelFormData } from '@/components/model-form'

type Model = ModelFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  rank_updated_at?: string | null
}

export type SortOption = 'alpha-asc' | 'alpha-desc' | 'rank-asc' | 'rank-desc' | 'images-desc' | 'recent'

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function ModelManagement({ initialModels = [] }: { initialModels: Model[] }) {
  const [models, setModels] = useState<Model[]>(initialModels)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('rank-asc')
  const [showForm, setShowForm] = useState(false)
  const [editingModel, setEditingModel] = useState<Model | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string; imageCount: number } | null>(null)
  const [isSyncing, setIsSyncing] = useState(false)
  const [isIafdSyncing, setIsIafdSyncing] = useState(false)

  useEffect(() => {
    if (initialModels && initialModels.length > 0) {
      cacheModels(initialModels)
    } else {
      getCachedModels().then((cached) => {
        if (cached && cached.length > 0) {
          setModels(cached)
        }
      })
    }
  }, [initialModels])

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    const result = models.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.slug.toLowerCase().includes(q)
    )

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'alpha-asc':
          return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
        case 'alpha-desc':
          return b.name.localeCompare(a.name, undefined, { sensitivity: 'base' })
        case 'rank-asc': {
          const aRank = a.pornhub_rank
          const bRank = b.pornhub_rank
          if (aRank != null && bRank != null) return aRank - bRank
          if (aRank != null) return -1
          if (bRank != null) return 1
          return a.name.localeCompare(b.name)
        }
        case 'rank-desc': {
          const aRank = a.pornhub_rank
          const bRank = b.pornhub_rank
          if (aRank != null && bRank != null) return bRank - aRank
          if (aRank != null) return -1
          if (bRank != null) return 1
          return a.name.localeCompare(b.name)
        }
        case 'images-desc': {
          const diff = (b.image_count ?? 0) - (a.image_count ?? 0)
          if (diff !== 0) return diff
          return a.name.localeCompare(b.name)
        }
        case 'recent': {
          if (a.created_at && b.created_at) {
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          }
          return 0
        }
        default:
          return 0
      }
    })
  }, [models, searchQuery, sortBy])

  function toggleSort(field: 'alpha' | 'rank' | 'images') {
    if (field === 'alpha') {
      setSortBy(prev => (prev === 'alpha-asc' ? 'alpha-desc' : 'alpha-asc'))
    } else if (field === 'rank') {
      setSortBy(prev => (prev === 'rank-asc' ? 'rank-desc' : 'rank-asc'))
    } else if (field === 'images') {
      setSortBy(prev => (prev === 'images-desc' ? 'recent' : 'images-desc'))
    }
  }

  function openCreate() {
    setEditingModel(null)
    setShowForm(true)
  }

  function openEdit(model: Model) {
    setEditingModel(model)
    setShowForm(true)
  }

  function handleSaved(saved: Model & { id: string; thumbnail_url: string | null }) {
    setModels(prev => {
      const exists = prev.some(m => m.id === saved.id)
      if (exists) return prev.map(m => m.id === saved.id ? { ...m, ...saved } : m)
      return [saved, ...prev]
    })
    setShowForm(false)
    setEditingModel(null)
    toast.success(editingModel ? `"${saved.name}" updated` : `"${saved.name}" created`)
  }

  async function handleSyncRankings() {
    setIsSyncing(true)
    try {
      const res = await fetch('/api/admin/models/sync-ranks', {
        method: 'POST',
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        toast.error(data.error || 'Failed to sync rankings with Pornhub')
        return
      }

      if (Array.isArray(data.performers) && data.performers.length > 0) {
        const performerMap = new Map<string, { rank: number; views?: number; slug: string }>()
        for (const p of data.performers) {
          if (p.id) performerMap.set(p.id, p)
          if (p.name) performerMap.set(p.name.toLowerCase().trim(), p)
          if (p.slug) performerMap.set(p.slug.toLowerCase().trim(), p)
        }

        setModels(prev =>
          prev.map(m => {
            const match =
              performerMap.get(m.id) ||
              performerMap.get(m.name.toLowerCase().trim()) ||
              performerMap.get(m.slug.toLowerCase().trim())
            if (match) {
              return {
                ...m,
                pornhub_rank: match.rank,
                pornhub_views: match.views ?? m.pornhub_views,
                pornhub_slug: match.slug,
                rank_updated_at: data.timestamp,
              }
            }
            return m
          })
        )
      }

      const sourceLabel = data.source === 'live-scrape' ? 'Live Pornhub Scrape' : 'Benchmark Snapshot'
      toast.success(
        `Synced ${data.modelsUpdated ?? 0} pornstar ranking${data.modelsUpdated === 1 ? '' : 's'} (${sourceLabel})`
      )
    } catch (err: any) {
      toast.error(err?.message || 'Network error while syncing rankings')
    } finally {
      setIsSyncing(false)
    }
  }

  async function handleSyncIafdAll() {
    setIsIafdSyncing(true)
    toast.info('Starting IAFD metadata sync for all pornstars...')
    try {
      const res = await fetch('/api/admin/models/iafd/sync-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forceAll: false }),
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        toast.error(data.error || 'Failed to sync with IAFD')
        return
      }

      if (Array.isArray(data.updatedModels) && data.updatedModels.length > 0) {
        const updateMap = new Map<string, string>()
        for (const u of data.updatedModels) {
          if (u.id && u.description) updateMap.set(u.id, u.description)
        }

        setModels(prev => {
          const updated = prev.map(m => {
            const newDesc = updateMap.get(m.id)
            if (newDesc) {
              return { ...m, description: newDesc }
            }
            return m
          })
          cacheModels(updated)
          return updated
        })
      }

      toast.success(
        data.message ||
          `IAFD sync complete: ${data.updatedCount ?? 0} updated, ${data.skippedCount ?? 0} already had stats.`
      )
    } catch (err: any) {
      toast.error(err?.message || 'Network error while syncing IAFD data')
    } finally {
      setIsIafdSyncing(false)
    }
  }

  async function handleDeleteClick(model: Model) {
    setDeletingId(model.id)
    try {
      const res = await offlineDeleteModel(model.id)
      const data = res

      if (data.requiresConfirm) {
        setDeleteConfirm({ id: model.id, name: model.name, imageCount: data.imageCount || 0 })
        return
      }

      if (res.error) {
        toast.error(data.error || 'Failed to delete model')
        return
      }

      setModels(prev => prev.filter(m => m.id !== model.id))
      toast.success(`"${model.name}" deleted`)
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
      const res = await offlineDeleteModel(id, true)
      if (res.error) { toast.error(res.error || 'Failed to delete model'); return }
      setModels(prev => prev.filter(m => m.id !== id))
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
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Pornstar Directory</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Verified performer profiles, photo collections, aliases, and external database references.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleSyncIafdAll}
                disabled={isIafdSyncing || isSyncing}
                title="Sync all performer bios, aliases, and body measurements from IAFD (npm run sync:iafd -- --sync-all)"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3.5 text-sm font-medium text-purple-400 transition hover:bg-purple-500/20 disabled:opacity-50"
              >
                {isIafdSyncing ? (
                  <Loader2 className="size-4 animate-spin text-purple-400" />
                ) : (
                  <Database className="size-4 text-purple-400" />
                )}
                {isIafdSyncing ? 'Syncing IAFD...' : 'Sync IAFD (All)'}
              </button>
              <button
                onClick={handleSyncRankings}
                disabled={isSyncing || isIafdSyncing}
                title="Sync rankings with Pornhub"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 text-sm font-medium text-amber-500 transition hover:bg-amber-500/20 disabled:opacity-50"
              >
                {isSyncing ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <RefreshCw className="size-4" />
                )}
                {isSyncing ? 'Syncing...' : 'Sync Rankings'}
              </button>
              <button
                onClick={openCreate}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
              >
                <Plus className="size-4" />
                New pornstar
              </button>
            </div>
          </div>

          {/* Search & Sort bar */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search pornstars..."
                className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
              />
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <ArrowUpDown className="size-4 text-muted-foreground shrink-0" />
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-medium outline-none focus:ring-4 focus:ring-ring/10 transition text-foreground cursor-pointer"
              >
                <option value="alpha-asc">Alphabetical (A → Z)</option>
                <option value="alpha-desc">Alphabetical (Z → A)</option>
                <option value="rank-asc">Pornhub Rank (Top #1 First)</option>
                <option value="rank-desc">Pornhub Rank (Lowest First)</option>
                <option value="images-desc">Most Images</option>
                <option value="recent">Recently Added</option>
              </select>
            </div>
          </div>

          {/* Models table/grid */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <User className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-4 font-medium">
                {searchQuery ? 'No pornstars match your search.' : 'No pornstars yet.'}
              </p>
              {!searchQuery && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first pornstar to get started.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      <button
                        onClick={() => toggleSort('alpha')}
                        className="inline-flex items-center gap-1.5 hover:text-foreground transition group"
                        title="Sort alphabetically"
                      >
                        <span>Pornstar</span>
                        {sortBy === 'alpha-asc' ? (
                          <ArrowUp className="size-3.5 text-primary" />
                        ) : sortBy === 'alpha-desc' ? (
                          <ArrowDown className="size-3.5 text-primary" />
                        ) : (
                          <ArrowUpDown className="size-3.5 opacity-40 group-hover:opacity-100 transition" />
                        )}
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">
                      <button
                        onClick={() => toggleSort('rank')}
                        className="inline-flex items-center gap-1.5 hover:text-foreground transition group"
                        title="Sort by Pornhub rank"
                      >
                        <span>PH Rank</span>
                        {sortBy === 'rank-asc' ? (
                          <ArrowUp className="size-3.5 text-amber-500" />
                        ) : sortBy === 'rank-desc' ? (
                          <ArrowDown className="size-3.5 text-amber-500" />
                        ) : (
                          <ArrowUpDown className="size-3.5 opacity-40 group-hover:opacity-100 transition" />
                        )}
                      </button>
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Slug</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden md:table-cell">
                      <button
                        onClick={() => toggleSort('images')}
                        className="inline-flex items-center gap-1.5 justify-end hover:text-foreground transition group ml-auto"
                        title="Sort by image count"
                      >
                        <span>Images</span>
                        {sortBy === 'images-desc' ? (
                          <ArrowDown className="size-3.5 text-primary" />
                        ) : (
                          <ArrowUpDown className="size-3.5 opacity-40 group-hover:opacity-100 transition" />
                        )}
                      </button>
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((model, i) => (
                    <tr
                      key={model.id}
                      className={`border-b border-border last:border-0 transition hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {model.thumbnail_url ? (
                            <img
                              src={model.thumbnail_url}
                              alt={model.name}
                              className="size-10 rounded-lg object-cover shrink-0"
                            />
                          ) : (
                            <span className="grid size-10 place-items-center rounded-lg bg-muted shrink-0">
                              <User className="size-5 text-muted-foreground" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium truncate">{model.name}</p>
                              <EntitySyncBadge entityId={model.id} />
                              {typeof model.pornhub_rank === 'number' && (
                                <span className="sm:hidden rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-500">
                                  #{model.pornhub_rank}
                                </span>
                              )}
                            </div>
                            {model.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-[200px]">{model.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        {typeof model.pornhub_rank === 'number' ? (
                          <div className="inline-flex flex-col">
                            <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-bold text-amber-500 dark:text-amber-400">
                              #{model.pornhub_rank}
                            </span>
                            {model.pornhub_views ? (
                              <span className="text-[10px] text-muted-foreground mt-0.5 font-mono">
                                {model.pornhub_views >= 1e9
                                  ? (model.pornhub_views / 1e9).toFixed(1) + 'B'
                                  : model.pornhub_views >= 1e6
                                    ? (model.pornhub_views / 1e6).toFixed(0) + 'M'
                                    : model.pornhub_views.toLocaleString()}{' '}
                                views
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground/50">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden md:table-cell">
                        {model.slug}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden md:table-cell">
                        {model.image_count ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(model)}
                            disabled={!!deletingId}
                            aria-label={`Edit ${model.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(model)}
                            disabled={!!deletingId}
                            aria-label={`Delete ${model.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                          >
                            {deletingId === model.id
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
        <ModelForm
          initial={editingModel ? {
            id: editingModel.id,
            name: editingModel.name,
            slug: editingModel.slug,
            description: editingModel.description || '',
            thumbnail_url: editingModel.thumbnail_url,
          } : undefined}
          onClose={() => { setShowForm(false); setEditingModel(null) }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h2 className="text-lg font-semibold">Delete pornstar?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>"{deleteConfirm.name}"</strong> has{' '}
              <strong>{deleteConfirm.imageCount} image{deleteConfirm.imageCount !== 1 ? 's' : ''}</strong>{' '}
              associated with it. Deleting this pornstar will disassociate those images (they will not be deleted).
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
