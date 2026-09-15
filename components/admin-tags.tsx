'use client'

import { Sparkles, Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { createCategory, deleteCategory, createTag, deleteTag } from '@/lib/actions/taxonomy-actions'

type Taxonomy = { id: string, name: string, slug: string }

import { Grid3x3 } from 'lucide-react'

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/models', label: 'Models', icon: User },
]

function AdminSidebar({ active }: { active: string }) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} className={`rounded-xl px-3 py-2.5 transition ${active === link.href ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'}`} href={link.href}>
            {link.icon && <link.icon className="mr-2 inline size-4" />}{link.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function AdminMobileNav({ active }: { active: string }) {
  return (
    <div className="border-b border-border md:hidden">
      <div className="flex items-center p-4">
        <a href="/" className="flex items-center gap-2 text-sm font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${active === link.href ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>
        ))}
      </nav>
    </div>
  )
}

export function AdminTags({
  initialCategories = [],
  initialTags = []
}: {
  initialCategories: Taxonomy[],
  initialTags: Taxonomy[]
}) {
  const [categories, setCategories] = useState<Taxonomy[]>(initialCategories)
  const [tags, setTags] = useState<Taxonomy[]>(initialTags)

  const [categoryName, setCategoryName] = useState('')
  const [tagName, setTagName] = useState('')

  const [loading, setLoading] = useState<Record<string, boolean>>({})
  const { resolvedTheme } = useTheme()

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleAddCategory(e: React.FormEvent) {
    e.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = 'add-category'
    setBusy(id, true)
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const res = await createCategory(name, slug)
    if (res.error) {
      toast.error(res.error)
    } else if (res.category) {
      if (!categories.some(c => c.id === res.category.id)) {
        setCategories(current => [...current, res.category])
      }
      setCategoryName('')
      toast.success(`Category “${res.category.name}” created`)
    }
    setBusy(id, false)
  }

  async function handleAddTag(e: React.FormEvent) {
    e.preventDefault()
    const name = tagName.trim()
    if (!name) return
    const id = 'add-tag'
    setBusy(id, true)
    const res = await createTag(name)
    if (res.error || !res.tag) {
      toast.error(res.error || 'Failed to create tag')
    } else {
      if (!tags.some(t => t.id === res.tag.id)) {
        setTags(current => [...current, res.tag])
      }
      setTagName('')
      toast.success(`Tag “${res.tag.name}” created`)
    }
    setBusy(id, false)
  }

  async function handleDeleteCategory(category: Taxonomy) {
    if (!confirm('Delete this category?')) return
    setBusy(category.id, true)
    const res = await deleteCategory(category.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setCategories(current => current.filter(c => c.id !== category.id))
      toast.success(`Category “${category.name}” deleted`)
    }
    setBusy(category.id, false)
  }

  async function handleDeleteTag(tag: Taxonomy) {
    if (!confirm('Delete this tag?')) return
    setBusy(tag.id, true)
    const res = await deleteTag(tag.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setTags(current => current.filter(t => t.id !== tag.id))
      toast.success(`Tag “${tag.name}” deleted`)
    }
    setBusy(tag.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme={(resolvedTheme as any) || 'system'} />
    <AdminMobileNav active="/admin/tags" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/tags" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Categories & Tags</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage the taxonomy used to organize your images.</p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {/* Categories Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-semibold text-lg mb-4">Categories</h2>

              <form onSubmit={handleAddCategory} className="flex gap-2 mb-6">
                <input
                  value={categoryName}
                  onChange={e => setCategoryName(e.target.value)}
                  className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                  placeholder="New category name"
                />
                <Button type="submit" disabled={loading['add-category'] || !categoryName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                  {loading['add-category'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add</>}
                </Button>
              </form>

              <ul className="flex flex-col gap-2">
                {categories.map(category => (
                  <li key={category.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                    <div>
                      <span className="font-medium text-sm">{category.name}</span>
                      <span className="text-xs text-muted-foreground ml-3 font-mono">{category.slug}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(category)}
                      disabled={loading[category.id]}
                      aria-label={`Delete category ${category.name}`}
                      className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                    >
                      {loading[category.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </li>
                ))}
                {categories.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No categories created yet.</p>}
              </ul>
            </div>
          </section>

          {/* Tags Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-semibold text-lg mb-1">Search tags</h2>
              <p className="mb-4 text-sm text-muted-foreground">Internal search metadata — hidden from site visitors and used only by the public search box.</p>

              <form onSubmit={handleAddTag} className="flex gap-2 mb-6">
                <input
                  value={tagName}
                  onChange={e => setTagName(e.target.value)}
                  className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                  placeholder="New search tag (e.g. anime, naruto)"
                />
                <Button type="submit" disabled={loading['add-tag'] || !tagName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                  {loading['add-tag'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add</>}
                </Button>
              </form>

              <ul className="flex flex-col gap-2">
                {tags.map(tag => (
                  <li key={tag.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                    <div>
                      <span className="font-medium text-sm">{tag.name}</span>
                      <span className="text-xs text-muted-foreground ml-3 font-mono">{tag.slug}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteTag(tag)}
                      disabled={loading[tag.id]}
                      aria-label={`Delete tag ${tag.name}`}
                      className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                    >
                      {loading[tag.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </li>
                ))}
                {tags.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No tags created yet.</p>}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
}