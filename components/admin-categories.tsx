'use client'

import { Upload, Images, Tags, Layers, Plus, Trash2, Loader2, User, Sparkles, ImagePlus, CheckCircle2, Grid3x3 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { createCategory, updateCategory, uploadCategoryThumbnail, removeCategoryThumbnail, deleteCategory } from '@/lib/actions/taxonomy-actions'
import { CldImage } from '@/components/ui/cld-image'

type Category = {
  id: string
  name: string
  slug: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url: string | null
  is_top_category: boolean
}

const MAX_FILE_SIZE_MB = 15

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/pornstars', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Sparkles },
]

function AdminSidebar({ active }: { active: string }) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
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
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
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

export function AdminCategories({
  initialCategories = []
}: {
  initialCategories: Category[]
}) {
  const [categories, setCategories] = useState<Category[]>(initialCategories)

  const [categoryName, setCategoryName] = useState('')
  const [categorySeoTitle, setCategorySeoTitle] = useState('')
  const [categorySeoDescription, setCategorySeoDescription] = useState('')
  const [isTopCategory, setIsTopCategory] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [editName, setEditName] = useState('')
  const [editSlug, setEditSlug] = useState('')
  const [editSeoTitle, setEditSeoTitle] = useState('')
  const [editSeoDescription, setEditSeoDescription] = useState('')
  const [editIsTopCategory, setEditIsTopCategory] = useState(false)

  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)

  const [loading, setLoading] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
      return () => URL.revokeObjectURL(url)
    }
    if (removeThumbnail) {
      setPreviewUrl(null)
      return
    }
    if (editingCategory?.thumbnail_url) {
      setPreviewUrl(editingCategory.thumbnail_url)
    } else {
      setPreviewUrl(null)
    }
  }, [file, editingCategory, removeThumbnail])

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]
    if (!selected) return
    if (!selected.type.startsWith('image/')) {
      toast.error('Only image files are allowed.')
      event.target.value = ''
      return
    }
    if (selected.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      toast.error(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`)
      event.target.value = ''
      return
    }
    setFile(selected)
    setRemoveThumbnail(false)
    event.target.value = ''
  }

  function handleRemoveThumbnail(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setFile(null)
    setRemoveThumbnail(true)
    setPreviewUrl(null)
  }

  function startEdit(cat: Category) {
    setEditingCategory(cat)
    setEditName(cat.name)
    setEditSlug(cat.slug)
    setEditSeoTitle(cat.seo_title || '')
    setEditSeoDescription(cat.seo_description || '')
    setEditIsTopCategory(cat.is_top_category)
    setFile(null)
    setRemoveThumbnail(false)
    setPreviewUrl(cat.thumbnail_url || null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setEditingCategory(null)
    setEditName('')
    setEditSlug('')
    setEditSeoTitle('')
    setEditSeoDescription('')
    setEditIsTopCategory(false)
    setFile(null)
    setRemoveThumbnail(false)
    setPreviewUrl(null)
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    const name = categoryName.trim()
    if (!name) return
    const id = 'add-category'
    setBusy(id, true)

    try {
      // Auto-generate slug
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      const res = await createCategory(name, slug, isTopCategory, categorySeoTitle, categorySeoDescription)

      if (res.error) {
        toast.error(res.error)
        setBusy(id, false)
        return
      }

      if (res.category) {
        let newCat: Category = {
          ...res.category,
          thumbnail_url: null,
          is_top_category: isTopCategory,
          seo_title: categorySeoTitle.trim() || null,
          seo_description: categorySeoDescription.trim() || null,
        }

        if (file) {
          const form = new FormData()
          form.append('file', file)
          const uploadRes = await uploadCategoryThumbnail(res.category.id, form)
          if (uploadRes.error) {
            toast.error(`Category created, but thumbnail upload failed: ${uploadRes.error}`)
          } else if (uploadRes.category) {
            newCat = { ...newCat, ...uploadRes.category }
            toast.success(`Category “${res.category.name}” created with thumbnail`)
          }
        } else {
          toast.success(`Category “${res.category.name}” created`)
        }

        setCategories(current => [...current, newCat])
        setCategoryName('')
        setCategorySeoTitle('')
        setCategorySeoDescription('')
        setIsTopCategory(false)
        setFile(null)
        setRemoveThumbnail(false)
        setPreviewUrl(null)
      }
    } catch (err: any) {
      toast.error(err.message || 'An unexpected error occurred.')
    } finally {
      setBusy(id, false)
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!editingCategory) return

    const name = editName.trim()
    const slug = editSlug.trim()
    if (!name || !slug) {
      toast.error("Name and slug are required")
      return
    }

    const id = 'update-category'
    setBusy(id, true)

    try {
      let updatedCat = editingCategory

      // 1. Update text/boolean/SEO metadata if changed
      const titleChanged = editSeoTitle.trim() !== (editingCategory.seo_title || '')
      const descChanged = editSeoDescription.trim() !== (editingCategory.seo_description || '')
      if (
        name !== editingCategory.name ||
        slug !== editingCategory.slug ||
        editIsTopCategory !== editingCategory.is_top_category ||
        titleChanged ||
        descChanged
      ) {
        const res = await updateCategory(
          editingCategory.id,
          name,
          slug,
          editIsTopCategory,
          editSeoTitle,
          editSeoDescription
        )
        if (res.error) {
          toast.error(res.error)
          setBusy(id, false)
          return
        }
        if (res.category) {
          updatedCat = { ...updatedCat, ...res.category }
        }
      }

      // 2. Remove thumbnail if requested
      if (removeThumbnail && !file && editingCategory.thumbnail_url) {
        const removeRes = await removeCategoryThumbnail(editingCategory.id)
        if (removeRes.error) {
          toast.error(`Failed to remove thumbnail: ${removeRes.error}`)
          setBusy(id, false)
          return
        }
        if (removeRes.category) {
          updatedCat = { ...updatedCat, ...removeRes.category }
        }
      }

      // 3. Upload new thumbnail if selected
      if (file) {
        const form = new FormData()
        form.append('file', file)
        const uploadRes = await uploadCategoryThumbnail(editingCategory.id, form)

        if (uploadRes.error) {
          toast.error(`Thumbnail upload failed: ${uploadRes.error}`)
          setBusy(id, false)
          return
        } else if (uploadRes.category) {
          updatedCat = { ...updatedCat, ...uploadRes.category }
        }
      }

      // Update local state
      setCategories(current => current.map(c => c.id === updatedCat.id ? updatedCat : c))
      toast.success("Category updated successfully")

      cancelEdit()
    } catch (err: any) {
      toast.error(err.message || 'An unexpected error occurred.')
    } finally {
      setBusy(id, false)
    }
  }

  async function handleDeleteCategory(category: Category) {
    if (!confirm('Delete this category? This will not delete the images inside it, but will remove them from this category.')) return
    setBusy(category.id, true)
    const res = await deleteCategory(category.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setCategories(current => current.filter(c => c.id !== category.id))
      toast.success(`Category “${category.name}” deleted`)
      if (editingCategory?.id === category.id) {
        cancelEdit()
      }
    }
    setBusy(category.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme="dark" />
    <AdminMobileNav active="/admin/categories" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/categories" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Categories</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage categories and their thumbnails.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          {/* Editor/Creator Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6 sticky top-6">
              <h2 className="font-semibold text-lg mb-4">
                {editingCategory ? `Edit: ${editingCategory.name}` : 'Create Category'}
              </h2>

              {!editingCategory ? (
                <form onSubmit={handleCreate} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Name</label>
                    <input
                      value={categoryName}
                      onChange={e => setCategoryName(e.target.value)}
                      className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                      placeholder="New category name"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Thumbnail (Optional)</label>
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-dashed border-border bg-muted/30">
                      {previewUrl ? (
                        <div className="relative w-full h-full group">
                          <img
                            src={previewUrl}
                            alt="Category thumbnail preview"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <label className="cursor-pointer bg-background/90 hover:bg-background text-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow transition">
                              Change
                              <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                            </label>
                            <button
                              type="button"
                              onClick={handleRemoveThumbnail}
                              className="bg-destructive/90 hover:bg-destructive text-destructive-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow transition"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label className="group flex h-full w-full cursor-pointer flex-col items-center justify-center p-4 text-center transition hover:bg-muted/60">
                          <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                          <span className="mb-2 grid size-10 place-items-center rounded-2xl bg-background border border-border shadow-sm">
                            <ImagePlus className="size-4 text-muted-foreground group-hover:text-foreground transition" />
                          </span>
                          <p className="font-medium text-sm">Add Thumbnail</p>
                          <p className="text-xs text-muted-foreground mt-0.5">JPG, PNG, WebP up to {MAX_FILE_SIZE_MB}MB</p>
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        SEO Title
                        <span className="rounded-md bg-primary/10 px-1.5 py-0.2 text-[10px] font-semibold text-primary">SEO</span>
                        <span className="text-xs font-normal">(Optional)</span>
                      </label>
                      <span className={`text-[11px] ${categorySeoTitle.length > 65 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                        {categorySeoTitle.length}/60
                      </span>
                    </div>
                    <input
                      value={categorySeoTitle}
                      onChange={e => setCategorySeoTitle(e.target.value)}
                      className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                      placeholder="e.g. Asian Porn Pics - HD Asian Sex Photos"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        SEO Meta Description
                        <span className="rounded-md bg-primary/10 px-1.5 py-0.2 text-[10px] font-semibold text-primary">SEO</span>
                        <span className="text-xs font-normal">(Optional)</span>
                      </label>
                      <span className={`text-[11px] ${categorySeoDescription.length > 160 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                        {categorySeoDescription.length}/160
                      </span>
                    </div>
                    <textarea
                      value={categorySeoDescription}
                      onChange={e => setCategorySeoDescription(e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-input bg-background p-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm resize-y min-h-[70px]"
                      placeholder="e.g. Browse the best Asian porn pics and high-resolution sex photos for free on HotPicsHub..."
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={isTopCategory}
                      onChange={e => setIsTopCategory(e.target.checked)}
                      className="rounded border-input text-primary focus:ring-primary"
                    />
                    Mark as Top Category
                  </label>
                  <Button type="submit" disabled={loading['add-category'] || !categoryName.trim()} className="h-11 rounded-xl w-full">
                    {loading['add-category'] ? <Loader2 className="animate-spin size-4" /> : <><Plus className="size-4 mr-2" />Create</>}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleUpdate} className="flex flex-col gap-4">

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Thumbnail</label>
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-dashed border-border bg-muted/30">
                      {previewUrl ? (
                        <div className="relative w-full h-full group">
                          <img
                            src={previewUrl}
                            alt="Category thumbnail preview"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <label className="cursor-pointer bg-background/90 hover:bg-background text-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow transition">
                              Change
                              <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                            </label>
                            <button
                              type="button"
                              onClick={handleRemoveThumbnail}
                              className="bg-destructive/90 hover:bg-destructive text-destructive-foreground text-xs font-medium px-3 py-1.5 rounded-lg shadow transition"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label className="group flex h-full w-full cursor-pointer flex-col items-center justify-center p-4 text-center transition hover:bg-muted/60">
                          <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                          <span className="mb-2 grid size-10 place-items-center rounded-2xl bg-background border border-border shadow-sm">
                            <ImagePlus className="size-4 text-muted-foreground group-hover:text-foreground transition" />
                          </span>
                          <p className="font-medium text-sm">Add Thumbnail</p>
                          <p className="text-xs text-muted-foreground mt-0.5">JPG, PNG, WebP up to {MAX_FILE_SIZE_MB}MB</p>
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Name</label>
                    <input
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                      placeholder="Category name"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-muted-foreground">URL Slug</label>
                    <input
                      value={editSlug}
                      onChange={e => setEditSlug(e.target.value)}
                      className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm font-mono"
                      placeholder="category-slug"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        SEO Title
                        <span className="rounded-md bg-primary/10 px-1.5 py-0.2 text-[10px] font-semibold text-primary">SEO</span>
                        <span className="text-xs font-normal">(Optional)</span>
                      </label>
                      <span className={`text-[11px] ${editSeoTitle.length > 65 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                        {editSeoTitle.length}/60
                      </span>
                    </div>
                    <input
                      value={editSeoTitle}
                      onChange={e => setEditSeoTitle(e.target.value)}
                      className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                      placeholder="e.g. Asian Porn Pics - HD Asian Sex Photos"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                        SEO Meta Description
                        <span className="rounded-md bg-primary/10 px-1.5 py-0.2 text-[10px] font-semibold text-primary">SEO</span>
                        <span className="text-xs font-normal">(Optional)</span>
                      </label>
                      <span className={`text-[11px] ${editSeoDescription.length > 160 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                        {editSeoDescription.length}/160
                      </span>
                    </div>
                    <textarea
                      value={editSeoDescription}
                      onChange={e => setEditSeoDescription(e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-input bg-background p-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm resize-y min-h-[70px]"
                      placeholder="e.g. Browse the best Asian porn pics and high-resolution sex photos for free on HotPicsHub..."
                    />
                  </div>

                  <label className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <input
                      type="checkbox"
                      checked={editIsTopCategory}
                      onChange={e => setEditIsTopCategory(e.target.checked)}
                      className="rounded border-input text-primary focus:ring-primary"
                    />
                    Mark as Top Category
                  </label>

                  <div className="flex gap-2 mt-2">
                    <Button type="button" variant="outline" onClick={cancelEdit} className="h-11 rounded-xl flex-1">
                      Cancel
                    </Button>
                    <Button type="submit" disabled={loading['update-category'] || !editName.trim()} className="h-11 rounded-xl flex-1">
                      {loading['update-category'] ? <Loader2 className="animate-spin size-4" /> : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </section>

          {/* List Section */}
          <section>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-semibold text-lg mb-4">All Categories</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map(category => (
                  <div key={category.id} className={`group relative flex flex-col rounded-2xl border ${editingCategory?.id === category.id ? 'border-primary ring-1 ring-primary' : 'border-border'} bg-card overflow-hidden transition-all hover:border-foreground/30`}>

                    <div
                      className="aspect-video bg-muted w-full relative cursor-pointer"
                      onClick={() => startEdit(category)}
                    >
                      {category.thumbnail_url ? (
                        <CldImage src={category.thumbnail_url} alt={category.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-muted/50">
                          <Grid3x3 className="size-6 mb-2 opacity-50" />
                          <span className="text-xs font-medium uppercase tracking-wider">No Image</span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-medium">
                        Edit Category
                      </div>
                    </div>

                    <div className="p-3 flex items-center justify-between">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-sm truncate">{category.name}</h3>
                          {category.is_top_category && <span className="px-1.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wide">Top</span>}
                          {category.seo_title && <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold tracking-wide">SEO</span>}
                        </div>
                        <p className="text-xs text-muted-foreground truncate font-mono mt-0.5">{category.slug}</p>
                        {category.seo_title && (
                          <p className="text-[11px] text-muted-foreground/80 truncate mt-1 italic">&ldquo;{category.seo_title}&rdquo;</p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeleteCategory(category)}
                        disabled={loading[category.id]}
                        aria-label={`Delete category ${category.name}`}
                        className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition disabled:opacity-50"
                      >
                        {loading[category.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                      </button>
                    </div>
                  </div>
                ))}
                {categories.length === 0 && <p className="text-sm text-muted-foreground py-4 col-span-full">No categories created yet.</p>}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
}
