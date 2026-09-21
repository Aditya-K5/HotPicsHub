'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Loader2, Search, Video, ExternalLink, User, Sparkles } from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { Upload, Images, Tags, Layers, Grid3x3 } from 'lucide-react'
import { CreatorForm, type CreatorFormData } from '@/components/creator-form'
import Link from 'next/link'

type Creator = CreatorFormData & {
  id: string
  thumbnail_url: string | null
  image_count?: number
  created_at?: string
}

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/models', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Sparkles },
  { href: '/admin/creators', label: 'Creators', icon: Video },
]

function AdminSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <img src="/gh-logo.svg" alt="GH logo" className="size-8 rounded-lg object-cover" />
        Gooner Hub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={`rounded-xl px-3 py-2.5 transition ${
              link.href === '/admin/creators' ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            {link.icon && <link.icon className="mr-2 inline size-4" />}{link.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function AdminMobileNav() {
  return (
    <div className="border-b border-border md:hidden">
      <div className="flex items-center p-4">
        <a href="/" className="flex items-center gap-2 text-sm font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
          <img src="/gh-logo.svg" alt="GH logo" className="size-8 rounded-lg object-cover" />
          Gooner Hub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${
              link.href === '/admin/creators' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  )
}

export function CreatorManagement({ initialCreators = [] }: { initialCreators: Creator[] }) {
  const [creators, setCreators] = useState<Creator[]>(initialCreators)
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCreator, setEditingCreator] = useState<Creator | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string; imageCount: number } | null>(null)
  const { resolvedTheme } = useTheme()

  const filtered = creators.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  function openCreate() {
    setEditingCreator(null)
    setShowForm(true)
  }

  function openEdit(creator: Creator) {
    setEditingCreator(creator)
    setShowForm(true)
  }

  function handleSaved(saved: Creator & { id: string; thumbnail_url: string | null }) {
    setCreators(prev => {
      const exists = prev.some(c => c.id === saved.id)
      if (exists) return prev.map(c => c.id === saved.id ? { ...c, ...saved } : c)
      return [saved, ...prev]
    })
    setShowForm(false)
    setEditingCreator(null)
    toast.success(editingCreator ? `"${saved.name}" updated` : `"${saved.name}" created`)
  }

  async function handleDeleteClick(creator: Creator) {
    setDeletingId(creator.id)
    try {
      const res = await fetch(`/api/admin/creators/${creator.id}`, { method: 'DELETE' })
      const data = await res.json()

      if (res.status === 409 && data.requiresConfirm) {
        setDeleteConfirm({ id: creator.id, name: creator.name, imageCount: data.imageCount })
        return
      }

      if (!res.ok) {
        toast.error(data.error || 'Failed to delete creator')
        return
      }

      setCreators(prev => prev.filter(c => c.id !== creator.id))
      toast.success(`"${creator.name}" deleted`)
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
      const res = await fetch(`/api/admin/creators/${id}?force=true`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error || 'Failed to delete creator'); return }
      setCreators(prev => prev.filter(c => c.id !== id))
      toast.success(`"${name}" deleted`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme={(resolvedTheme as any) || 'system'} />
      <AdminMobileNav />

      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />

        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Creators</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Create and manage creators for your image gallery.
              </p>
            </div>
            <button
              onClick={openCreate}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/80"
            >
              <Plus className="size-4" />
              New creator
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search creators..."
              className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </div>

          {/* Creators table */}
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border py-16 text-center">
              <Video className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-4 font-medium">
                {searchQuery ? 'No creators match your search.' : 'No creators yet.'}
              </p>
              {!searchQuery && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first creator profile to get started.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Creator</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Slug</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground hidden md:table-cell">Images</th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((creator, i) => (
                    <tr
                      key={creator.id}
                      className={`border-b border-border last:border-0 transition hover:bg-muted/20 ${i % 2 === 0 ? '' : 'bg-muted/10'}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {creator.thumbnail_url ? (
                            <img
                              src={creator.thumbnail_url}
                              alt={creator.name}
                              className="size-10 rounded-lg object-cover shrink-0"
                            />
                          ) : (
                            <span className="grid size-10 place-items-center rounded-lg bg-muted shrink-0">
                              <Video className="size-5 text-muted-foreground" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-medium truncate">{creator.name}</p>
                              <Link
                                href={`/creator/${creator.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                                title="View public creator page"
                              >
                                <ExternalLink className="size-3" />
                              </Link>
                            </div>
                            {creator.description && (
                              <p className="text-xs text-muted-foreground truncate max-w-[220px]">{creator.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {creator.slug}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground hidden md:table-cell">
                        {creator.image_count ?? 0}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(creator)}
                            disabled={!!deletingId}
                            aria-label={`Edit ${creator.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(creator)}
                            disabled={!!deletingId}
                            aria-label={`Delete ${creator.name}`}
                            className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                          >
                            {deletingId === creator.id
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
        </main>
      </div>

      {/* Create / Edit form modal */}
      {showForm && (
        <CreatorForm
          initial={editingCreator ? {
            id: editingCreator.id,
            name: editingCreator.name,
            slug: editingCreator.slug,
            description: editingCreator.description || '',
            thumbnail_url: editingCreator.thumbnail_url,
          } : undefined}
          onClose={() => { setShowForm(false); setEditingCreator(null) }}
          onSaved={handleSaved}
        />
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <h2 className="text-lg font-semibold">Delete creator?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <strong>"{deleteConfirm.name}"</strong> has{' '}
              <strong>{deleteConfirm.imageCount} image{deleteConfirm.imageCount !== 1 ? 's' : ''}</strong>{' '}
              associated with it. Deleting this creator will disassociate those images (they will not be deleted).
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
