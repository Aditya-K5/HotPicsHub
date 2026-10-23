'use client'

import { Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User, Sparkles, Grid3x3, Search, ArrowRight } from 'lucide-react'
import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { createCategory, deleteCategory, createTag, deleteTag } from '@/lib/actions/taxonomy-actions'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import Link from 'next/link'

type Taxonomy = { id: string, name: string, slug: string }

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
  const [tagSearch, setTagSearch] = useState('')

  const [loading, setLoading] = useState<Record<string, boolean>>({})

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  const filteredTags = useMemo(() => {
    const q = tagSearch.toLowerCase().trim()
    if (!q) return tags
    return tags.filter(t => t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q))
  }, [tags, tagSearch])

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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme="dark" />
      <AdminMobileNav active="/admin/tags" />
      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar active="/admin/tags" />
        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Search Tags & Categories</h1>
            <p className="mt-2 text-sm text-muted-foreground">Manage internal search tags and quick category taxomony.</p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Tags Section */}
            <section>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="font-semibold text-lg">Search tags</h2>
                  <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded-md">
                    {filteredTags.length} of {tags.length}
                  </span>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">Internal search metadata — hidden from visitors and used only for search keyword matching.</p>

                <form onSubmit={handleAddTag} className="flex gap-2 mb-4">
                  <input
                    value={tagName}
                    onChange={e => setTagName(e.target.value)}
                    className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                    placeholder="New search tag (e.g. cosplay, brunette)"
                  />
                  <Button type="submit" disabled={loading['add-tag'] || !tagName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                    {loading['add-tag'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add Tag</>}
                  </Button>
                </form>

                {/* Filter input */}
                {tags.length > 5 && (
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <input
                      value={tagSearch}
                      onChange={e => setTagSearch(e.target.value)}
                      placeholder="Filter search tags..."
                      className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-xs outline-none focus:ring-4 focus:ring-ring/10 transition"
                    />
                  </div>
                )}

                <ul className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
                  {filteredTags.map(tag => (
                    <li key={tag.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted/70 transition">
                      <div className="min-w-0 pr-2">
                        <span className="font-medium text-sm text-foreground">{tag.name}</span>
                        <span className="text-xs text-muted-foreground ml-3 font-mono">{tag.slug}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteTag(tag)}
                        disabled={loading[tag.id]}
                        aria-label={`Delete tag ${tag.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                      >
                        {loading[tag.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                      </button>
                    </li>
                  ))}
                  {filteredTags.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-6">
                      {tagSearch ? 'No tags match your search query.' : 'No tags created yet.'}
                    </p>
                  )}
                </ul>
              </div>
            </section>

            {/* Categories Section */}
            <section>
              <div className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg">Categories</h2>
                  <Link
                    href="/admin/categories"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Full Manager <ArrowRight className="size-3" />
                  </Link>
                </div>

                <form onSubmit={handleAddCategory} className="flex gap-2 mb-4">
                  <input
                    value={categoryName}
                    onChange={e => setCategoryName(e.target.value)}
                    className="flex-1 h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                    placeholder="Quick add category name"
                  />
                  <Button type="submit" disabled={loading['add-category'] || !categoryName.trim()} className="h-11 px-4 rounded-xl shrink-0">
                    {loading['add-category'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Add</>}
                  </Button>
                </form>

                <p className="mb-4 text-xs text-muted-foreground">
                  Need to set category thumbnails, top categories, or unique SEO descriptions? Open the{' '}
                  <Link href="/admin/categories" className="text-primary hover:underline font-medium">
                    Categories Manager
                  </Link>.
                </p>

                <ul className="flex flex-col gap-2 max-h-[460px] overflow-y-auto pr-1">
                  {categories.map(category => (
                    <li key={category.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted/70 transition">
                      <div className="min-w-0 pr-2">
                        <span className="font-medium text-sm text-foreground">{category.name}</span>
                        <span className="text-xs text-muted-foreground ml-3 font-mono">{category.slug}</span>
                      </div>
                      <button
                        onClick={() => handleDeleteCategory(category)}
                        disabled={loading[category.id]}
                        aria-label={`Delete category ${category.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                      >
                        {loading[category.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                      </button>
                    </li>
                  ))}
                  {categories.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No categories created yet.</p>}
                </ul>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}