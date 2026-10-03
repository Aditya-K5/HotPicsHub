'use client'

import { Upload, Images, Tags, Layers, Trash2, Eye, EyeOff, Loader2, Pencil, X, User, Sparkles, Video, Grid3x3, Search, ArrowUpDown, Filter } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { Toaster, toast } from 'sonner'
import { deleteImage, togglePublishImage, updateImageMetadata } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { Button } from '@/components/ui/button'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { CldImage } from '@/components/ui/cld-image'

type Category = { id: string; name: string }
type Tag = TagItem

type ImageTagRow = { tag: Tag | null }

type AdminImage = {
  id: string
  title: string | null
  alt_text?: string | null
  description: string | null
  image_url: string
  cloudinary_public_id: string
  category_id: string | null
  category: Category | null
  model_id?: string | null
  model?: { id: string; name: string; slug: string; thumbnail_url: string | null } | null
  celebrity_id?: string | null
  celebrity?: { id: string; name: string; slug: string; thumbnail_url: string | null } | null
  /** Uploader's profile id (images.creator_id → profiles). NOT the content creator. */
  creator_id?: string | null
  /** Content-creator link (images.content_creator_id → creators). */
  content_creator_id?: string | null
  creator?: { id: string; name: string; slug: string; thumbnail_url: string | null } | null
  image_tags: ImageTagRow[] | null
  is_published: boolean
  created_at?: string
}

type SortOption = 'newest' | 'oldest' | 'model-asc' | 'model-desc'

type PersonRef = { id: string; name: string; slug: string; thumbnail_url: string | null }

/** Collapse models / celebrities / creators into unique filter options sorted by name. */
function uniquePeople(people: (PersonRef | null | undefined)[]): PersonRef[] {
  const byId = new Map<string, PersonRef>()
  for (const person of people) {
    if (person) byId.set(person.id, person)
  }
  return Array.from(byId.values()).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
  )
}

/** Comparator for the "model name" sorts — images without a model sink to the bottom. */
function byModelName(a: AdminImage, b: AdminImage): number {
  const aName = a.model?.name
  const bName = b.model?.name
  if (!aName && !bName) return 0
  if (!aName) return 1
  if (!bName) return -1
  return aName.localeCompare(bName, undefined, { sensitivity: 'base' })
}

/** Display-only label for untitled images (stored value stays empty). */
function displayTitle(image: Pick<AdminImage, 'title'>): string {
  return image.title?.trim() || 'Untitled'
}

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/bulk-upload', label: 'Bulk upload', icon: Layers },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/categories', label: 'Categories', icon: Grid3x3 },
  { href: '/admin/tags', label: 'Search Tags', icon: Tags },
  { href: '/admin/pornstars', label: 'Pornstars', icon: User },
  { href: '/admin/celebrities', label: 'Celebrities', icon: Sparkles },
  { href: '/admin/creators', label: 'Creators', icon: Video },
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

export function AdminImagesLibrary({ initialImages = [], categories = [] }: { initialImages: AdminImage[], categories?: Category[] }) {
  const [images, setImages] = useState<AdminImage[]>(initialImages)
  const [loading, setLoading] = useState<Record<string, boolean>>({})

  // Library toolbar: search, sorting and person filters
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [filterModel, setFilterModel] = useState('')
  const [filterCelebrity, setFilterCelebrity] = useState('')
  const [filterCreator, setFilterCreator] = useState('')

  // Edit modal state
  const [editing, setEditing] = useState<AdminImage | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editAltText, setEditAltText] = useState('')
  const [editCategoryId, setEditCategoryId] = useState('')
  const [editModel, setEditModel] = useState<ModelOption | null>(null)
  const [editCelebrity, setEditCelebrity] = useState<CelebrityOption | null>(null)
  const [editCreator, setEditCreator] = useState<CreatorOption | null>(null)
  const [editTags, setEditTags] = useState<Tag[]>([])
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [saving, setSaving] = useState(false)

  // Filter options come from the already-loaded library, so we only list people
  // who actually have images and avoid extra queries.
  const modelOptions = useMemo(() => uniquePeople(images.map(img => img.model)), [images])
  const celebrityOptions = useMemo(() => uniquePeople(images.map(img => img.celebrity)), [images])
  const creatorOptions = useMemo(() => uniquePeople(images.map(img => img.creator)), [images])

  const filteredImages = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    const matchesName = (value: string | null | undefined) => (value || '').toLowerCase().includes(q)

    const result = images.filter(image => {
      // Match on the embedded relation id — the same source the dropdowns are
      // built from. NOTE: images.creator_id is the *uploader's profile id*, so
      // the content creator lives in the embedded `creator` / content_creator_id.
      if (filterModel && (image.model?.id ?? image.model_id) !== filterModel) return false
      if (filterCelebrity && (image.celebrity?.id ?? image.celebrity_id) !== filterCelebrity) return false
      if (filterCreator && (image.creator?.id ?? image.content_creator_id) !== filterCreator) return false
      if (!q) return true
      return (
        matchesName(image.title) ||
        matchesName(image.alt_text) ||
        matchesName(image.model?.name) ||
        matchesName(image.celebrity?.name) ||
        matchesName(image.creator?.name) ||
        (image.image_tags || []).some(row => matchesName(row.tag?.name))
      )
    })

    const uploadedAt = (image: AdminImage) => (image.created_at ? new Date(image.created_at).getTime() : 0)

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'oldest': {
          const diff = uploadedAt(a) - uploadedAt(b)
          return diff !== 0 ? diff : a.id.localeCompare(b.id)
        }
        case 'model-asc':
          return byModelName(a, b)
        case 'model-desc':
          return byModelName(b, a)
        case 'newest':
        default: {
          const diff = uploadedAt(b) - uploadedAt(a)
          return diff !== 0 ? diff : b.id.localeCompare(a.id)
        }
      }
    })
  }, [images, searchQuery, sortBy, filterModel, filterCelebrity, filterCreator])

  const hasActiveFilters = Boolean(searchQuery || filterModel || filterCelebrity || filterCreator)

  function resetFilters() {
    setSearchQuery('')
    setFilterModel('')
    setFilterCelebrity('')
    setFilterCreator('')
    setSortBy('newest')
  }

  // Lock page scroll while the edit modal is open
  useEffect(() => {
    if (!editing) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeEdit()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing])

  function openEdit(image: AdminImage) {
    setEditing(image)
    setEditTitle(image.title || '')
    setEditAltText(image.alt_text || '')
    setEditCategoryId(image.category_id || '')
    setEditModel(image.model ? {
      id: image.model.id,
      name: image.model.name,
      slug: image.model.slug,
      thumbnail_url: image.model.thumbnail_url,
    } : null)
    setEditCelebrity(image.celebrity ? {
      id: image.celebrity.id,
      name: image.celebrity.name,
      slug: image.celebrity.slug,
      thumbnail_url: image.celebrity.thumbnail_url,
    } : null)
    setEditCreator(image.creator ? {
      id: image.creator.id,
      name: image.creator.name,
      slug: image.creator.slug,
      thumbnail_url: image.creator.thumbnail_url,
    } : null)
    setEditTags((image.image_tags || []).map(row => row.tag).filter((t): t is Tag => Boolean(t)))
    // Seed the tag pool with every tag already known across the library
    const pool = new Map<string, Tag>()
    for (const img of images) {
      for (const row of img.image_tags || []) {
        if (row.tag) pool.set(row.tag.id, row.tag)
      }
    }
    setAllTags(Array.from(pool.values()))
  }

  function closeEdit() {
    if (saving) return
    setEditing(null)
  }

  async function handleSaveEdit() {
    if (!editing || saving) return
    setSaving(true)
    const res = await updateImageMetadata(editing.id, {
      title: editTitle,
      altText: editAltText,
      categoryId: editCategoryId || null,
      modelId: editModel?.id || null,
      celebrityId: editCelebrity?.id || null,
      creatorId: editCreator?.id || null,
      tagIds: editTags.map(t => t.id),
    })
    setSaving(false)
    if (res.error) {
      toast.error(res.error)
      return
    }
    // Update the card immediately — no browser refresh needed
    const newCategory = categories.find(c => c.id === editCategoryId) || null
    const serverTags: Tag[] = res.tags ?? editTags
    setImages(current =>
      current.map(img =>
        img.id === editing.id
          ? {
            ...img,
            title: editTitle.trim(),
            alt_text: editAltText.trim() || null,
            category_id: editCategoryId || null,
            category: newCategory,
            model_id: editModel?.id || null,
            model: editModel ? { id: editModel.id, name: editModel.name, slug: editModel.slug, thumbnail_url: editModel.thumbnail_url } : null,
            celebrity_id: editCelebrity?.id || null,
            celebrity: editCelebrity ? { id: editCelebrity.id, name: editCelebrity.name, slug: editCelebrity.slug, thumbnail_url: editCelebrity.thumbnail_url } : null,
            content_creator_id: editCreator?.id || null,
            creator: editCreator ? { id: editCreator.id, name: editCreator.name, slug: editCreator.slug, thumbnail_url: editCreator.thumbnail_url } : null,
            image_tags: editTags.map(t => ({ tag: t })),
          }
          : img
      )
    )
    // Grow the shared tag pool with any tags created during editing
    setAllTags(prev => {
      const pool = new Map(prev.map(t => [t.id, t]))
      for (const t of serverTags) pool.set(t.id, t)
      return Array.from(pool.values())
    })
    toast.success(`“${displayTitle({ title: editTitle })}” updated`)
    setEditing(null)
  }

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleDelete(image: AdminImage) {
    if (!confirm(`Are you sure you want to delete “${displayTitle(image)}”?`)) return

    setBusy(image.id, true)
    const res = await deleteImage(image.id, image.cloudinary_public_id)
    if (res.error) {
      toast.error(res.error)
      setBusy(image.id, false)
    } else {
      setImages(current => current.filter(img => img.id !== image.id))
      toast.success(`“${displayTitle(image)}” deleted`)
    }
  }

  async function handleTogglePublish(image: AdminImage) {
    setBusy(image.id, true)
    const res = await togglePublishImage(image.id, image.is_published)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: !image.is_published } : img))
      toast.success(image.is_published ? `“${displayTitle(image)}” unpublished` : `“${displayTitle(image)}” published`)
    }
    setBusy(image.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme="dark" />
    <AdminMobileNav active="/admin/images" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/images" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Image library</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage your uploaded images.</p>
        </div>

        {/* Search, sort & person filters */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-sm sm:flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by model, celebrity, creator or title..."
                aria-label="Search images"
                className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
              />
            </div>

            <div className="flex items-center gap-2 sm:ml-auto">
              <ArrowUpDown className="size-4 shrink-0 text-muted-foreground" />
              <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as SortOption)}
                aria-label="Sort images"
                className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
              >
                <option value="newest">Newest upload</option>
                <option value="oldest">Oldest upload</option>
                <option value="model-asc">Model name (A → Z)</option>
                <option value="model-desc">Model name (Z → A)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Filter className="size-3.5" /> Filter:
            </span>

            <select
              value={filterModel}
              onChange={e => setFilterModel(e.target.value)}
              aria-label="Filter by pornstar"
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
            >
              <option value="">All pornstars</option>
              {modelOptions.map(person => (
                <option key={person.id} value={person.id}>{person.name}</option>
              ))}
            </select>

            <select
              value={filterCelebrity}
              onChange={e => setFilterCelebrity(e.target.value)}
              aria-label="Filter by celebrity"
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
            >
              <option value="">All celebrities</option>
              {celebrityOptions.map(person => (
                <option key={person.id} value={person.id}>{person.name}</option>
              ))}
            </select>

            <select
              value={filterCreator}
              onChange={e => setFilterCreator(e.target.value)}
              aria-label="Filter by creator"
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
            >
              <option value="">All creators</option>
              {creatorOptions.map(person => (
                <option key={person.id} value={person.id}>{person.name}</option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-input px-3 text-sm text-muted-foreground transition hover:bg-muted"
              >
                <X className="size-3.5" /> Clear
              </button>
            )}

            <span className="text-xs text-muted-foreground sm:ml-auto">
              Showing {filteredImages.length} of {images.length} image{images.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map(image => (
            <div key={image.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-square bg-muted relative">
                <CldImage src={image.image_url} alt={displayTitle(image)} fill className="h-full w-full object-cover" />
                {image.alt_text && (
                  <span className="absolute top-2 left-2 z-10 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white tracking-wider uppercase border border-white/20">
                    ALT
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold truncate">{displayTitle(image)}</h3>
                {image.alt_text ? (
                  <p className="mt-1 text-xs text-muted-foreground truncate" title={image.alt_text}>
                    <span className="text-primary font-medium">Alt:</span> {image.alt_text}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-muted-foreground truncate">{image.description?.trim() || 'No description'}</p>
                )}
                {image.category && (
                  <p className="mt-1 text-xs text-muted-foreground truncate">Category: {image.category.name}</p>
                )}
                {image.model && (
                  <p className="mt-0.5 text-xs text-muted-foreground truncate">Pornstar: {image.model.name}</p>
                )}
                {image.celebrity && (
                  <p className="mt-0.5 text-xs text-muted-foreground truncate">Celebrity: {image.celebrity.name}</p>
                )}
                {image.creator && (
                  <p className="mt-0.5 text-xs text-muted-foreground truncate">Creator: {image.creator.name}</p>
                )}
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">
                    {image.is_published ? <span className="text-green-500">Published</span> : 'Draft'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={loading[image.id]}
                      onClick={() => openEdit(image)}
                      aria-label={`Edit ${displayTitle(image)}`}
                      className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                      title="Edit image"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      disabled={loading[image.id]}
                      onClick={() => handleTogglePublish(image)}
                      aria-label={image.is_published ? `Unpublish ${displayTitle(image)}` : `Publish ${displayTitle(image)}`}
                      className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                      title={image.is_published ? 'Unpublish' : 'Publish'}
                    >
                      {loading[image.id] ? <Loader2 className="size-4 animate-spin" /> : image.is_published ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                    <button
                      disabled={loading[image.id]}
                      onClick={() => handleDelete(image)}
                      aria-label={`Delete ${displayTitle(image)}`}
                      className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                      title="Delete image"
                    >
                      {loading[image.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredImages.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              {hasActiveFilters ? (
                <>
                  No images match your filters.{' '}
                  <button type="button" onClick={resetFilters} className="underline">
                    Clear filters
                  </button>
                  .
                </>
              ) : (
                <>
                  No images found. <a href="/admin/upload" className="underline">Upload one now</a>.
                </>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Edit image modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
          onClick={closeEdit}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Edit image ${displayTitle(editing)}`}
            className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-border bg-card p-5 shadow-lg sm:max-w-lg sm:rounded-2xl sm:p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Edit image</h2>
                <p className="mt-1 text-sm text-muted-foreground">Update the metadata for this image.</p>
              </div>
              <button
                type="button"
                onClick={closeEdit}
                aria-label="Close edit image dialog"
                title="Close"
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted transition hover:bg-accent"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div className="overflow-hidden rounded-xl border border-border bg-muted relative h-48">
                <CldImage src={editing.image_url} alt={displayTitle(editing)} fill className="object-contain" />
              </div>

              <label className="flex flex-col gap-2 text-sm">
                <span>Title <span className="text-muted-foreground font-normal">(Optional)</span></span>
                <input
                  autoFocus
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                  placeholder="A quiet place"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium">
                    Alt Text
                    <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-primary">SEO</span>
                    <span className="text-muted-foreground font-normal">(Optional)</span>
                  </span>
                </div>
                <input
                  value={editAltText}
                  onChange={e => setEditAltText(e.target.value)}
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                  placeholder="e.g. Eva Elfie wearing black lingerie photoshoot"
                />
                <p className="text-xs text-muted-foreground">
                  Descriptive keywords for Google Image Search ranking and accessibility.
                </p>
              </label>

              <label className="flex flex-col gap-2 text-sm">
                <span>Category</span>
                <select
                  value={editCategoryId}
                  onChange={e => setEditCategoryId(e.target.value)}
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                >
                  <option value="">No category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>

              <div className="flex flex-col gap-2 text-sm">
                <span>Pornstar <span className="text-muted-foreground font-normal">(Optional)</span></span>
                <ModelSelector
                  value={editModel}
                  onChange={setEditModel}
                  placeholder="No pornstar"
                />
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <span>Celebrity <span className="text-muted-foreground font-normal">(Optional)</span></span>
                <CelebritySelector
                  value={editCelebrity}
                  onChange={setEditCelebrity}
                  placeholder="No celebrity"
                />
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <span>Creator <span className="text-muted-foreground font-normal">(Optional)</span></span>
                <CreatorSelector
                  value={editCreator}
                  onChange={setEditCreator}
                  placeholder="No creator"
                />
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <span>Search Tags <span className="text-muted-foreground font-normal">(Private — used only for search, never shown to visitors)</span></span>
                <TagCombobox
                  allTags={allTags}
                  selected={editTags}
                  onChange={setEditTags}
                  onTagCreated={tag =>
                    setAllTags(prev => (prev.some(t => t.id === tag.id) ? prev : [...prev, tag]))
                  }
                  placeholder="Add search tag..."
                />
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={closeEdit} disabled={saving} className="h-11 rounded-xl">
                  Cancel
                </Button>
                <Button type="button" onClick={handleSaveEdit} disabled={saving} className="h-11 rounded-xl">
                  {saving ? (
                    <><Loader2 className="mr-2 size-4 animate-spin" /> Saving...</>
                  ) : (
                    'Save changes'
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
}