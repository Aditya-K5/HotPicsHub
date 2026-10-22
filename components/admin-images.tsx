'use client'

import { Upload, Images, Tags, Layers, Trash2, Eye, EyeOff, Loader2, Pencil, X, User, Sparkles, Video, Grid3x3, Search, ArrowUpDown, Filter, ExternalLink, ShieldCheck, ShieldAlert } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { Toaster, toast } from 'sonner'
import { deleteImage, togglePublishImage, updateImageMetadata, takeDownImage, restoreImage } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { Button } from '@/components/ui/button'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { CldImage } from '@/components/ui/cld-image'

type Category = { id: string; name: string }
type Tag = TagItem

type ImageTagRow = { tag: Tag | null }

export type UploaderProfile = {
  id: string
  email: string
  name: string | null
  role: string
  avatar_url?: string | null
}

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
  uploader?: UploaderProfile | null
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

  // Library toolbar: search, sorting, source, status, and person filters
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [filterModel, setFilterModel] = useState('')
  const [filterCelebrity, setFilterCelebrity] = useState('')
  const [filterCreator, setFilterCreator] = useState('')
  const [filterSource, setFilterSource] = useState<'all' | 'community' | 'admin'>('all')
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'taken_down'>('all')
  const [filterSpecificUploaderId, setFilterSpecificUploaderId] = useState<string | null>(null)

  // Edit modal state
  const [editing, setEditing] = useState<AdminImage | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editAltText, setEditAltText] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editCategoryId, setEditCategoryId] = useState('')
  const [editModel, setEditModel] = useState<ModelOption | null>(null)
  const [editCelebrity, setEditCelebrity] = useState<CelebrityOption | null>(null)
  const [editCreator, setEditCreator] = useState<CreatorOption | null>(null)
  const [editTags, setEditTags] = useState<Tag[]>([])
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [saving, setSaving] = useState(false)

  // Quick stats
  const stats = useMemo(() => {
    const total = images.length
    const live = images.filter(i => i.is_published).length
    const takenDown = images.filter(i => !i.is_published).length
    const community = images.filter(i => i.uploader && i.uploader.role !== 'admin').length
    return { total, live, takenDown, community }
  }, [images])

  // Filter options come from the already-loaded library, so we only list people
  // who actually have images and avoid extra queries.
  const modelOptions = useMemo(() => uniquePeople(images.map(img => img.model)), [images])
  const celebrityOptions = useMemo(() => uniquePeople(images.map(img => img.celebrity)), [images])
  const creatorOptions = useMemo(() => uniquePeople(images.map(img => img.creator)), [images])

  const filteredImages = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    const matchesName = (value: string | null | undefined) => (value || '').toLowerCase().includes(q)

    const result = images.filter(image => {
      // Source filter
      if (filterSource === 'community') {
        const isCommunity = Boolean(image.uploader && image.uploader.role !== 'admin')
        if (!isCommunity) return false
      } else if (filterSource === 'admin') {
        const isAdmin = !image.uploader || image.uploader.role === 'admin'
        if (!isAdmin) return false
      }

      // Status filter
      if (filterStatus === 'published' && !image.is_published) return false
      if (filterStatus === 'taken_down' && image.is_published) return false

      // Specific uploader filter
      if (filterSpecificUploaderId && image.uploader?.id !== filterSpecificUploaderId && image.creator_id !== filterSpecificUploaderId) {
        return false
      }

      // Match on the embedded relation id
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
        matchesName(image.uploader?.name) ||
        matchesName(image.uploader?.email) ||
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
  }, [images, searchQuery, sortBy, filterModel, filterCelebrity, filterCreator, filterSource, filterStatus, filterSpecificUploaderId])

  const hasActiveFilters = Boolean(
    searchQuery ||
    filterModel ||
    filterCelebrity ||
    filterCreator ||
    filterSource !== 'all' ||
    filterStatus !== 'all' ||
    filterSpecificUploaderId
  )

  function resetFilters() {
    setSearchQuery('')
    setFilterModel('')
    setFilterCelebrity('')
    setFilterCreator('')
    setFilterSource('all')
    setFilterStatus('all')
    setFilterSpecificUploaderId(null)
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
    setEditDescription(image.description || '')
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
      description: editDescription,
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
            description: editDescription.trim() || null,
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

  async function handleTakeDown(image: AdminImage) {
    setBusy(image.id, true)
    const res = await takeDownImage(image.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: false } : img))
      toast.success(`“${displayTitle(image)}” taken down (unpublished)`)
    }
    setBusy(image.id, false)
  }

  async function handleRestore(image: AdminImage) {
    setBusy(image.id, true)
    const res = await restoreImage(image.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: true } : img))
      toast.success(`“${displayTitle(image)}” restored to live public view`)
    }
    setBusy(image.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme="dark" />
    <AdminMobileNav active="/admin/images" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/images" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Image library & moderation</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Review and moderate community uploads, take down offending content, or restore images.
            </p>
          </div>
          <a
            href="/upload"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition underline underline-offset-4"
          >
            Open user upload portal <ExternalLink className="size-3" />
          </a>
        </div>

        {/* Quick moderation stat badges */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => { setFilterSource('all'); setFilterStatus('all'); setFilterSpecificUploaderId(null) }}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              filterSource === 'all' && filterStatus === 'all' && !filterSpecificUploaderId
                ? 'border-primary/50 bg-primary/5 ring-2 ring-primary/20'
                : 'border-border bg-card hover:bg-muted/50'
            }`}
          >
            <span className="text-xs text-muted-foreground">Total Photos</span>
            <span className="mt-1 text-2xl font-bold">{stats.total}</span>
          </button>

          <button
            type="button"
            onClick={() => { setFilterStatus(filterStatus === 'published' ? 'all' : 'published') }}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              filterStatus === 'published'
                ? 'border-emerald-500/50 bg-emerald-500/10 ring-2 ring-emerald-500/20'
                : 'border-border bg-card hover:bg-muted/50'
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-500" /> Live Public
            </span>
            <span className="mt-1 text-2xl font-bold text-emerald-400">{stats.live}</span>
          </button>

          <button
            type="button"
            onClick={() => { setFilterStatus(filterStatus === 'taken_down' ? 'all' : 'taken_down') }}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              filterStatus === 'taken_down'
                ? 'border-rose-500/50 bg-rose-500/10 ring-2 ring-rose-500/20'
                : 'border-border bg-card hover:bg-muted/50'
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs text-rose-400">
              <span className="size-2 rounded-full bg-rose-500" /> Taken Down
            </span>
            <span className="mt-1 text-2xl font-bold text-rose-400">{stats.takenDown}</span>
          </button>

          <button
            type="button"
            onClick={() => { setFilterSource(filterSource === 'community' ? 'all' : 'community') }}
            className={`flex flex-col items-start rounded-xl border p-3 text-left transition ${
              filterSource === 'community'
                ? 'border-blue-500/50 bg-blue-500/10 ring-2 ring-blue-500/20'
                : 'border-border bg-card hover:bg-muted/50'
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs text-blue-400">
              <User className="size-3" /> Community Uploads
            </span>
            <span className="mt-1 text-2xl font-bold text-blue-400">{stats.community}</span>
          </button>
        </div>

        {/* Search, sort & moderation filters */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-sm sm:flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by model, creator, uploader or title..."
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

            {/* Source filter */}
            <select
              value={filterSource}
              onChange={e => setFilterSource(e.target.value as any)}
              aria-label="Filter by upload source"
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer font-medium"
            >
              <option value="all">All Upload Sources</option>
              <option value="community">Community User Uploads</option>
              <option value="admin">Admin Staff Direct</option>
            </select>

            {/* Status filter */}
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as any)}
              aria-label="Filter by publication status"
              className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer font-medium"
            >
              <option value="all">All Statuses</option>
              <option value="published">Live Only</option>
              <option value="taken_down">Taken Down Only</option>
            </select>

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

            {filterSpecificUploaderId && (
              <span className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-blue-500/10 px-3 text-xs font-medium text-blue-400 border border-blue-500/30">
                Filtered User: {images.find(img => img.uploader?.id === filterSpecificUploaderId || img.creator_id === filterSpecificUploaderId)?.uploader?.name || 'Selected User'}
                <button
                  type="button"
                  onClick={() => setFilterSpecificUploaderId(null)}
                  className="hover:text-white"
                  title="Remove user filter"
                >
                  <X className="size-3.5" />
                </button>
              </span>
            )}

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
            <div key={image.id} className="overflow-hidden rounded-xl border border-border bg-card flex flex-col justify-between">
              <div>
                <div className="aspect-square bg-muted relative">
                  <CldImage src={image.image_url} alt={displayTitle(image)} fill className="h-full w-full object-cover" />
                  
                  {/* Top badges */}
                  <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between pointer-events-none">
                    <div>
                      {image.alt_text && (
                        <span className="rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white tracking-wider uppercase border border-white/20">
                          ALT
                        </span>
                      )}
                    </div>
                    {image.is_published ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold text-white shadow-sm border border-emerald-400/40">
                        <span className="size-1.5 rounded-full bg-white animate-pulse" /> LIVE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-600/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-bold text-white shadow-sm border border-rose-400/40">
                        <span className="size-1.5 rounded-full bg-white" /> TAKEN DOWN
                      </span>
                    )}
                  </div>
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

                  {/* Uploader identification pill */}
                  {image.uploader && image.uploader.role !== 'admin' ? (
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-blue-500/10 px-2.5 py-1.5 border border-blue-500/20 text-xs">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400">User:</span>
                        <a
                          href={`/user/${image.uploader.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate font-semibold text-foreground hover:text-blue-400 hover:underline flex items-center gap-1"
                          title={`View ${image.uploader.name || image.uploader.email}'s public profile`}
                        >
                          {image.uploader.name || image.uploader.email.split('@')[0]}
                          <ExternalLink className="size-3 shrink-0 text-muted-foreground" />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFilterSpecificUploaderId(image.uploader?.id || null)}
                        className="shrink-0 text-[10px] text-blue-400 hover:text-blue-300 underline ml-2 cursor-pointer"
                        title="Filter images uploaded by this user"
                      >
                        All from user
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-muted/60 px-2.5 py-1 text-xs text-muted-foreground">
                      <span className="text-[11px]">Staff / Direct Upload</span>
                      <span className="text-[10px] uppercase font-bold text-purple-400">Admin</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Moderation Controls Footer */}
              <div className="p-4 pt-0">
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <div className="flex items-center gap-1.5">
                    {image.is_published ? (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={loading[image.id]}
                        onClick={() => handleTakeDown(image)}
                        className="h-8 gap-1.5 border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-400 text-xs font-semibold px-2.5"
                        title="Take down this image immediately from public gallery"
                      >
                        {loading[image.id] ? <Loader2 className="size-3.5 animate-spin" /> : <EyeOff className="size-3.5" />}
                        Take Down
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={loading[image.id]}
                        onClick={() => handleRestore(image)}
                        className="h-8 gap-1.5 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-400 text-xs font-semibold px-2.5"
                        title="Restore this image to live public gallery"
                      >
                        {loading[image.id] ? <Loader2 className="size-3.5 animate-spin" /> : <Eye className="size-3.5" />}
                        Restore
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      disabled={loading[image.id]}
                      onClick={() => openEdit(image)}
                      aria-label={`Edit ${displayTitle(image)}`}
                      className="grid size-8 place-items-center rounded-lg bg-muted text-foreground transition hover:bg-accent disabled:opacity-50"
                      title="Edit metadata"
                    >
                      <Pencil className="size-3.5" />
                    </button>

                    <button
                      disabled={loading[image.id]}
                      onClick={() => handleDelete(image)}
                      aria-label={`Delete ${displayTitle(image)}`}
                      className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                      title="Permanently delete image"
                    >
                      {loading[image.id] ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />}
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
                <span>Description <span className="text-muted-foreground font-normal">(Optional)</span></span>
                <textarea
                  value={editDescription}
                  onChange={e => setEditDescription(e.target.value)}
                  rows={2}
                  className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 resize-y min-h-[65px]"
                  placeholder="Detailed photo description or context..."
                />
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