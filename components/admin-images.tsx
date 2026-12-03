'use client'

import { Upload, Images, Tags, Trash2, Eye, EyeOff, Loader2, Pencil, X, User, Video, Grid3x3, Search, ArrowUpDown, Filter, ExternalLink, ShieldCheck, ShieldAlert, Grid2X2, Square, Check, CheckSquare } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { Toaster, toast } from 'sonner'
import {
  offlineDeleteImage,
  offlineTogglePublishImage,
  offlineUpdateImageMetadata,
  offlineTakeDownImage,
  offlineRestoreImage,
} from '@/lib/offline/actions'
import { bulkDeleteImages, bulkUpdateImagesMetadata, mergeImagesIntoCarousel, type BulkUpdateImagesInput } from '@/lib/actions/image-actions'
import { cacheImages, getCachedImages, cacheCategories } from '@/lib/offline/cache-store'
import { EntitySyncBadge } from '@/components/offline-sync-indicator'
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

import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'

export function AdminImagesLibrary({ initialImages = [], categories = [] }: { initialImages: AdminImage[], categories?: Category[] }) {
  const [images, setImages] = useState<AdminImage[]>(initialImages)
  const [loading, setLoading] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (initialImages && initialImages.length > 0) {
      cacheImages(initialImages)
    } else {
      getCachedImages().then((cached) => {
        if (cached && cached.length > 0) {
          setImages(cached)
        }
      })
    }
    if (categories && categories.length > 0) {
      cacheCategories(categories)
    }
  }, [initialImages, categories])

  // Library toolbar: search, sorting, source, status, and person filters
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('newest')
  const [filterModel, setFilterModel] = useState('')
  const [filterCelebrity, setFilterCelebrity] = useState('')
  const [filterCreator, setFilterCreator] = useState('')
  const [filterSource, setFilterSource] = useState<'all' | 'community' | 'admin'>('all')
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'taken_down'>('all')
  const [filterSpecificUploaderId, setFilterSpecificUploaderId] = useState<string | null>(null)

  // Grid density state
  const [gridDensity, setGridDensity] = useState<'compact' | 'normal' | 'large'>('normal')

  useEffect(() => {
    try {
      const savedDensity = localStorage.getItem('hph_admin_images_grid_density')
      if (savedDensity === 'compact' || savedDensity === 'normal' || savedDensity === 'large') {
        setGridDensity(savedDensity)
      }
    } catch {}
  }, [])

  const handleGridDensityChange = (density: 'compact' | 'normal' | 'large') => {
    setGridDensity(density)
    try {
      localStorage.setItem('hph_admin_images_grid_density', density)
    } catch {}
  }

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

  // Bulk selection & bulk edit state
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set())
  const [selectionMode, setSelectionMode] = useState(false)
  const [lastClickedId, setLastClickedId] = useState<string | null>(null)
  const [bulkEditOpen, setBulkEditOpen] = useState(false)
  const [bulkSaving, setBulkSaving] = useState(false)

  const [bulkApplyTitle, setBulkApplyTitle] = useState(false)
  const [bulkTitle, setBulkTitle] = useState('')
  const [bulkApplyAltText, setBulkApplyAltText] = useState(false)
  const [bulkAltText, setBulkAltText] = useState('')
  const [bulkCategoryValue, setBulkCategoryValue] = useState<string>('__keep__')
  const [bulkModelAction, setBulkModelAction] = useState<'keep' | 'set' | 'clear'>('keep')
  const [bulkModel, setBulkModel] = useState<ModelOption | null>(null)
  const [bulkCelebrityAction, setBulkCelebrityAction] = useState<'keep' | 'set' | 'clear'>('keep')
  const [bulkCelebrity, setBulkCelebrity] = useState<CelebrityOption | null>(null)
  const [bulkCreatorAction, setBulkCreatorAction] = useState<'keep' | 'set' | 'clear'>('keep')
  const [bulkCreator, setBulkCreator] = useState<CreatorOption | null>(null)
  const [bulkStatusAction, setBulkStatusAction] = useState<'keep' | 'publish' | 'takedown'>('keep')
  const [bulkTagMode, setBulkTagMode] = useState<'keep' | 'add' | 'replace' | 'clear'>('keep')
  const [bulkTags, setBulkTags] = useState<Tag[]>([])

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


  // Lock page scroll while the edit or bulk edit modal is open
  useEffect(() => {
    if (!editing && !bulkEditOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (bulkEditOpen) closeBulkEdit()
        else closeEdit()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing, bulkEditOpen])

  function seedTagPool(): Tag[] {
    const pool = new Map<string, Tag>()
    for (const img of images) {
      for (const row of img.image_tags || []) {
        if (row.tag) pool.set(row.tag.id, row.tag)
      }
    }
    return Array.from(pool.values())
  }

  function toggleSelectImage(imageId: string, shiftKey = false) {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (shiftKey && lastClickedId) {
        const idxA = filteredImages.findIndex(img => img.id === lastClickedId)
        const idxB = filteredImages.findIndex(img => img.id === imageId)
        if (idxA !== -1 && idxB !== -1) {
          const [start, end] = idxA < idxB ? [idxA, idxB] : [idxB, idxA]
          for (let i = start; i <= end; i++) {
            next.add(filteredImages[i].id)
          }
          return next
        }
      }
      if (next.has(imageId)) next.delete(imageId)
      else next.add(imageId)
      return next
    })
    setLastClickedId(imageId)
  }

  function selectAllFiltered() {
    setSelectedIds(new Set(filteredImages.map(img => img.id)))
    setSelectionMode(true)
  }

  function clearSelection() {
    setSelectedIds(new Set())
    setSelectionMode(false)
    setLastClickedId(null)
  }

  function openBulkEdit() {
    if (selectedIds.size === 0) return
    setBulkApplyTitle(false)
    setBulkTitle('')
    setBulkApplyAltText(false)
    setBulkAltText('')
    setBulkCategoryValue('__keep__')
    setBulkModelAction('keep')
    setBulkModel(null)
    setBulkCelebrityAction('keep')
    setBulkCelebrity(null)
    setBulkCreatorAction('keep')
    setBulkCreator(null)
    setBulkStatusAction('keep')
    setBulkTagMode('keep')
    setBulkTags([])
    setAllTags(seedTagPool())
    setBulkEditOpen(true)
  }

  function closeBulkEdit() {
    if (bulkSaving) return
    setBulkEditOpen(false)
  }

  async function handleSaveBulkEdit() {
    if (bulkSaving || selectedIds.size === 0) return

    const ids = Array.from(selectedIds)
    const payload: BulkUpdateImagesInput = { imageIds: ids }
    let hasChanges = false

    if (bulkApplyTitle) {
      payload.title = bulkTitle
      hasChanges = true
    }
    if (bulkApplyAltText) {
      payload.altText = bulkAltText
      hasChanges = true
    }
    if (bulkCategoryValue === '__clear__') {
      payload.categoryId = null
      hasChanges = true
    } else if (bulkCategoryValue !== '__keep__') {
      payload.categoryId = bulkCategoryValue
      hasChanges = true
    }

    if (bulkModelAction === 'clear') {
      payload.modelId = null
      hasChanges = true
    } else if (bulkModelAction === 'set') {
      if (!bulkModel) {
        toast.error('Please pick a pornstar or switch Pornstar action to "Keep existing" / "Clear".')
        return
      }
      payload.modelId = bulkModel.id
      hasChanges = true
    }

    if (bulkCelebrityAction === 'clear') {
      payload.celebrityId = null
      hasChanges = true
    } else if (bulkCelebrityAction === 'set') {
      if (!bulkCelebrity) {
        toast.error('Please pick a celebrity or switch Celebrity action to "Keep existing" / "Clear".')
        return
      }
      payload.celebrityId = bulkCelebrity.id
      hasChanges = true
    }

    if (bulkCreatorAction === 'clear') {
      payload.creatorId = null
      hasChanges = true
    } else if (bulkCreatorAction === 'set') {
      if (!bulkCreator) {
        toast.error('Please pick a creator or switch Creator action to "Keep existing" / "Clear".')
        return
      }
      payload.creatorId = bulkCreator.id
      hasChanges = true
    }

    if (bulkStatusAction === 'publish') {
      payload.isPublished = true
      hasChanges = true
    } else if (bulkStatusAction === 'takedown') {
      payload.isPublished = false
      hasChanges = true
    }

    if (bulkTagMode !== 'keep') {
      if (bulkTagMode === 'add' && bulkTags.length === 0) {
        toast.error('Select at least one tag to add, or set Search Tags to "Keep existing".')
        return
      }
      payload.tagMode = bulkTagMode
      payload.tagIds = bulkTags.map(t => t.id)
      hasChanges = true
    }

    if (!hasChanges) {
      toast.error('Select at least one field to update across the chosen images.')
      return
    }

    setBulkSaving(true)
    const res = await bulkUpdateImagesMetadata(payload)
    setBulkSaving(false)

    if (res.error) {
      toast.error(res.error)
      return
    }

    const idSet = new Set(ids)
    const resolvedCategory =
      bulkCategoryValue === '__clear__'
        ? null
        : bulkCategoryValue !== '__keep__'
          ? categories.find(c => c.id === bulkCategoryValue) || null
          : undefined

    const resolvedTagsForState: Tag[] = res.tags ?? bulkTags

    setImages(current =>
      current.map(img => {
        if (!idSet.has(img.id)) return img

        let nextTags = img.image_tags
        if (bulkTagMode === 'clear') {
          nextTags = []
        } else if (bulkTagMode === 'replace') {
          nextTags = resolvedTagsForState.map(t => ({ tag: t }))
        } else if (bulkTagMode === 'add') {
          const map = new Map<string, Tag>()
          for (const row of img.image_tags || []) {
            if (row.tag) map.set(row.tag.id, row.tag)
          }
          for (const t of resolvedTagsForState) map.set(t.id, t)
          nextTags = Array.from(map.values()).map(t => ({ tag: t }))
        }

        return {
          ...img,
          ...(bulkApplyTitle ? { title: bulkTitle.trim() } : {}),
          ...(bulkApplyAltText ? { alt_text: bulkAltText.trim() || null } : {}),
          ...(resolvedCategory !== undefined
            ? { category_id: resolvedCategory?.id ?? null, category: resolvedCategory }
            : {}),
          ...(bulkModelAction === 'clear'
            ? { model_id: null, model: null }
            : bulkModelAction === 'set' && bulkModel
              ? {
                  model_id: bulkModel.id,
                  model: {
                    id: bulkModel.id,
                    name: bulkModel.name,
                    slug: bulkModel.slug,
                    thumbnail_url: bulkModel.thumbnail_url,
                  },
                }
              : {}),
          ...(bulkCelebrityAction === 'clear'
            ? { celebrity_id: null, celebrity: null }
            : bulkCelebrityAction === 'set' && bulkCelebrity
              ? {
                  celebrity_id: bulkCelebrity.id,
                  celebrity: {
                    id: bulkCelebrity.id,
                    name: bulkCelebrity.name,
                    slug: bulkCelebrity.slug,
                    thumbnail_url: bulkCelebrity.thumbnail_url,
                  },
                }
              : {}),
          ...(bulkCreatorAction === 'clear'
            ? { content_creator_id: null, creator: null }
            : bulkCreatorAction === 'set' && bulkCreator
              ? {
                  content_creator_id: bulkCreator.id,
                  creator: {
                    id: bulkCreator.id,
                    name: bulkCreator.name,
                    slug: bulkCreator.slug,
                    thumbnail_url: bulkCreator.thumbnail_url,
                  },
                }
              : {}),
          ...(bulkStatusAction === 'publish'
            ? { is_published: true }
            : bulkStatusAction === 'takedown'
              ? { is_published: false }
              : {}),
          image_tags: nextTags,
        }
      })
    )

    if (resolvedTagsForState.length > 0) {
      setAllTags(prev => {
        const pool = new Map(prev.map(t => [t.id, t]))
        for (const t of resolvedTagsForState) pool.set(t.id, t)
        return Array.from(pool.values())
      })
    }

    toast.success(`Updated ${ids.length} image${ids.length === 1 ? '' : 's'}!`)
    setBulkEditOpen(false)
    clearSelection()
  }

  async function handleQuickBulkStatus(publish: boolean) {
    if (bulkSaving || selectedIds.size === 0) return
    const ids = Array.from(selectedIds)
    setBulkSaving(true)
    const res = await bulkUpdateImagesMetadata({ imageIds: ids, isPublished: publish })
    setBulkSaving(false)
    if (res.error) {
      toast.error(res.error)
      return
    }
    const idSet = new Set(ids)
    setImages(current =>
      current.map(img => (idSet.has(img.id) ? { ...img, is_published: publish } : img))
    )
    toast.success(
      publish
        ? `Published ${ids.length} image${ids.length === 1 ? '' : 's'}`
        : `Took down ${ids.length} image${ids.length === 1 ? '' : 's'}`
    )
    clearSelection()
  }

  async function handleQuickBulkDelete() {
    if (bulkSaving || selectedIds.size === 0) return
    const ids = Array.from(selectedIds)
    if (!confirm(`Permanently delete ${ids.length} selected image${ids.length === 1 ? '' : 's'}? This cannot be undone.`)) {
      return
    }
    setBulkSaving(true)
    const res = await bulkDeleteImages(ids)
    setBulkSaving(false)
    if (res.error) {
      toast.error(res.error)
      return
    }
    const idSet = new Set(ids)
    setImages(current => current.filter(img => !idSet.has(img.id)))
    toast.success(`Deleted ${ids.length} image${ids.length === 1 ? '' : 's'}`)
    clearSelection()
  }

  async function handleMergeSelectedIntoCarousel() {
    if (bulkSaving || selectedIds.size < 2) return
    const ids = filteredImages.filter(img => selectedIds.has(img.id)).map(img => img.id)
    if (ids.length < 2) return
    if (!confirm(`Merge these ${ids.length} images into 1 carousel post?`)) return
    setBulkSaving(true)
    const res = await mergeImagesIntoCarousel({ imageIds: ids, coverImageId: ids[0] })
    setBulkSaving(false)
    if (res.error || !res.success) {
      toast.error(res.error || 'Failed to merge into carousel')
      return
    }
    const removedSet = new Set(res.removedIds || [])
    setImages(current => current.filter(img => !removedSet.has(img.id)))
    toast.success(`Merged into 1 carousel post (${res.slidesCount} slides)!`)
    clearSelection()
  }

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
    setAllTags(seedTagPool())
  }

  function closeEdit() {
    if (saving) return
    setEditing(null)
  }

  async function handleSaveEdit() {
    if (!editing || saving) return
    setSaving(true)
    const res = await offlineUpdateImageMetadata(editing.id, {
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
    if (res.offline) {
      toast.info(`“${displayTitle({ title: editTitle })}” saved offline — will sync when online`)
    } else {
      toast.success(`“${displayTitle({ title: editTitle })}” updated`)
    }
    setEditing(null)
  }

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleDelete(image: AdminImage) {
    if (!confirm(`Are you sure you want to delete “${displayTitle(image)}”?`)) return

    setBusy(image.id, true)
    const res = await offlineDeleteImage(image.id, image.cloudinary_public_id)
    if (res.error) {
      toast.error(res.error)
      setBusy(image.id, false)
    } else {
      setImages(current => current.filter(img => img.id !== image.id))
      if (res.offline) {
        toast.info(`“${displayTitle(image)}” deleted locally — will sync when online`)
      } else {
        toast.success(`“${displayTitle(image)}” deleted`)
      }
    }
  }

  async function handleTogglePublish(image: AdminImage) {
    setBusy(image.id, true)
    const res = await offlineTogglePublishImage(image.id, image.is_published)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: !image.is_published } : img))
      if (res.offline) {
        toast.info(image.is_published ? `“${displayTitle(image)}” unpublished locally` : `“${displayTitle(image)}” published locally`)
      } else {
        toast.success(image.is_published ? `“${displayTitle(image)}” unpublished` : `“${displayTitle(image)}” published`)
      }
    }
    setBusy(image.id, false)
  }

  async function handleTakeDown(image: AdminImage) {
    setBusy(image.id, true)
    const res = await offlineTakeDownImage(image.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: false } : img))
      if (res.offline) {
        toast.info(`“${displayTitle(image)}” taken down locally`)
      } else {
        toast.success(`“${displayTitle(image)}” taken down (unpublished)`)
      }
    }
    setBusy(image.id, false)
  }

  async function handleRestore(image: AdminImage) {
    setBusy(image.id, true)
    const res = await offlineRestoreImage(image.id)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: true } : img))
      if (res.offline) {
        toast.info(`“${displayTitle(image)}” restored locally`)
      } else {
        toast.success(`“${displayTitle(image)}” restored to live public view`)
      }
    }
    setBusy(image.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme="dark" />
    <AdminMobileNav active="/admin/images" />
    <div className="flex min-h-screen w-full">
      <AdminSidebar active="/admin/images" />
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        <div className="max-w-7xl w-full mx-auto">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Image Library &amp; Content Moderation</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Review published media, manage DMCA takedowns, inspect uploader attribution, and restore assets.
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

            {/* Grid Density & Bulk Select Controls */}
            <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
              <button
                type="button"
                onClick={() => {
                  if (selectionMode || selectedIds.size > 0) {
                    clearSelection()
                  } else {
                    setSelectionMode(true)
                  }
                }}
                className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                  selectionMode || selectedIds.size > 0
                    ? 'border-pink-500/60 bg-pink-600 text-white shadow-sm'
                    : 'border-input bg-background text-foreground hover:bg-muted'
                }`}
              >
                <CheckSquare className="size-3.5" />
                <span>
                  {selectedIds.size > 0
                    ? `Selected (${selectedIds.size})`
                    : selectionMode
                      ? 'Selecting (Done)'
                      : 'Bulk Select'}
                </span>
              </button>

              {(selectionMode || selectedIds.size > 0) && filteredImages.length > 0 && (
                <button
                  type="button"
                  onClick={selectAllFiltered}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground hover:bg-muted transition"
                >
                  Select All ({filteredImages.length})
                </button>
              )}

              <span className="text-xs text-muted-foreground hidden md:inline">Grid:</span>
              <div className="flex items-center bg-muted/60 p-1 rounded-xl border border-border/60">
                <button
                  type="button"
                  onClick={() => handleGridDensityChange('large')}
                  className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                    gridDensity === 'large'
                      ? 'bg-pink-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  title="Large Grid (3-4 cols)"
                >
                  <Square className="size-3.5" />
                  <span className="hidden sm:inline">Large</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGridDensityChange('normal')}
                  className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                    gridDensity === 'normal'
                      ? 'bg-pink-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  title="Normal Grid (4-5 cols)"
                >
                  <Grid2X2 className="size-3.5" />
                  <span className="hidden sm:inline">Normal</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGridDensityChange('compact')}
                  className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                    gridDensity === 'compact'
                      ? 'bg-pink-600 text-white shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  title="Compact Grid (5-7 cols)"
                >
                  <Grid3x3 className="size-3.5" />
                  <span className="hidden sm:inline">Compact</span>
                </button>
              </div>

              <span className="text-xs text-muted-foreground ml-1.5 hidden sm:inline">
                {filteredImages.length} of {images.length}
              </span>
            </div>
          </div>
        </div>

        {/* ================= VIEW: GRID VIEW ================= */}
        <div
          className={
            gridDensity === 'large'
              ? 'grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              : gridDensity === 'compact'
                ? 'grid gap-2.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7'
                : 'grid gap-3.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
          }
        >
          {filteredImages.map((image) => {
            const isSelected = selectedIds.has(image.id)
            return (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl border bg-card shadow-sm transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-pink-500 ring-2 ring-pink-500/70 shadow-lg'
                  : 'border-border hover:shadow-xl hover:border-pink-500/50'
              }`}
            >
              {/* Media Container */}
              <div
                className="aspect-[3/4] bg-muted relative overflow-hidden cursor-pointer"
                onClick={e => {
                  if (selectionMode || selectedIds.size > 0 || e.shiftKey || e.ctrlKey || e.metaKey) {
                    toggleSelectImage(image.id, e.shiftKey)
                  } else {
                    openEdit(image)
                  }
                }}
              >
                <CldImage
                  src={image.image_url}
                  alt={displayTitle(image)}
                  fill
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Gradient Overlay for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                {/* Top Badges + Selection Checkbox */}
                <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation()
                        toggleSelectImage(image.id, e.shiftKey)
                      }}
                      aria-label={isSelected ? `Deselect ${displayTitle(image)}` : `Select ${displayTitle(image)}`}
                      className={`grid size-6 place-items-center rounded-lg border transition ${
                        isSelected
                          ? 'border-pink-500 bg-pink-600 text-white shadow-sm opacity-100'
                          : selectionMode || selectedIds.size > 0
                            ? 'border-white/70 bg-black/60 text-white hover:bg-black/80 opacity-100'
                            : 'border-white/60 bg-black/50 text-white opacity-0 group-hover:opacity-100 hover:bg-black/80'
                      }`}
                    >
                      {isSelected && <Check className="size-3.5 stroke-[3]" />}
                    </button>
                    <span className="pointer-events-none flex items-center gap-1">
                      <EntitySyncBadge entityId={image.id} />
                      {image.alt_text && (
                        <span className="rounded bg-black/75 px-1 py-0.5 text-[9px] font-semibold text-white tracking-wider uppercase border border-white/20">
                          ALT
                        </span>
                      )}
                    </span>
                  </div>
                  <span className="pointer-events-none">
                    {image.is_published ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm border border-emerald-400/40">
                        <span className="size-1 rounded-full bg-white animate-pulse" /> LIVE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-600/90 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm border border-rose-400/40">
                        <span className="size-1 rounded-full bg-white" /> TAKEN DOWN
                      </span>
                    )}
                  </span>
                </div>

                {/* Bottom Text Label */}
                <div className="absolute bottom-2 left-2 right-2 z-10 pointer-events-none">
                  <p className="text-xs font-semibold text-white truncate drop-shadow-md">
                    {displayTitle(image)}
                  </p>
                  {(image.model?.name || image.creator?.name || image.celebrity?.name) && (
                    <p className="text-[10px] text-pink-300 font-medium truncate drop-shadow-sm">
                      {image.model?.name || image.creator?.name || image.celebrity?.name}
                    </p>
                  )}
                  {image.category && (
                    <p className="text-[9px] text-white/70 truncate drop-shadow-sm">
                      {image.category.name}
                    </p>
                  )}
                </div>
              </div>

              {/* Quick Action Footer */}
              <div className="p-2 border-t border-border/60 bg-muted/30 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  {image.is_published ? (
                    <button
                      type="button"
                      disabled={loading[image.id]}
                      onClick={() => handleTakeDown(image)}
                      className="p-1.5 rounded-lg border border-amber-500/30 text-amber-500 hover:bg-amber-500/10 text-xs transition disabled:opacity-50"
                      title="Take down image"
                    >
                      {loading[image.id] ? <Loader2 className="size-3 animate-spin" /> : <EyeOff className="size-3" />}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={loading[image.id]}
                      onClick={() => handleRestore(image)}
                      className="p-1.5 rounded-lg border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 text-xs transition disabled:opacity-50"
                      title="Restore image to live"
                    >
                      {loading[image.id] ? <Loader2 className="size-3 animate-spin" /> : <Eye className="size-3" />}
                    </button>
                  )}
                  <a
                    href={`/photo/${image.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition text-xs"
                    title="View on site"
                  >
                    <ExternalLink className="size-3" />
                  </a>
                </div>

                <div className="flex items-center gap-1">
                  {image.uploader && image.uploader.role !== 'admin' && (
                    <button
                      type="button"
                      onClick={() => setFilterSpecificUploaderId(image.uploader?.id || null)}
                      className="p-1.5 rounded-lg text-blue-400 hover:bg-blue-500/10 transition text-xs"
                      title={`Filter all images by ${image.uploader.name || image.uploader.email}`}
                    >
                      <User className="size-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={loading[image.id]}
                    onClick={() => openEdit(image)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition text-xs disabled:opacity-50"
                    title="Edit metadata"
                  >
                    <Pencil className="size-3" />
                  </button>
                  <button
                    type="button"
                    disabled={loading[image.id]}
                    onClick={() => handleDelete(image)}
                    className="p-1.5 rounded-lg text-destructive hover:bg-destructive/10 transition text-xs disabled:opacity-50"
                    title="Permanently delete image"
                  >
                    {loading[image.id] ? <Loader2 className="size-3 animate-spin" /> : <Trash2 className="size-3" />}
                  </button>
                </div>
              </div>
            </div>
          )})}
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
        </div>

        {/* Sticky Floating Bulk Action Bar */}
        {selectedIds.size > 0 && (
          <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-pink-500/40 bg-card/95 p-3 shadow-2xl backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-3 py-1.5 text-xs font-bold text-white">
                  {selectedIds.size} selected
                </span>
                {selectedIds.size < filteredImages.length && (
                  <button
                    type="button"
                    onClick={selectAllFiltered}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition"
                  >
                    Select all {filteredImages.length}
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearSelection}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition"
                >
                  Clear
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedIds.size >= 2 && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleMergeSelectedIntoCarousel}
                    disabled={bulkSaving}
                    className="h-9 rounded-xl border-primary/50 text-primary hover:bg-primary/10 text-xs font-semibold"
                  >
                    <Images className="size-3.5 mr-1.5" />
                    Make Carousel
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  onClick={openBulkEdit}
                  disabled={bulkSaving}
                  className="h-9 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold"
                >
                  <Pencil className="size-3.5 mr-1.5" />
                  Bulk Edit
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleQuickBulkStatus(true)}
                  disabled={bulkSaving}
                  className="h-9 rounded-xl border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 text-xs"
                >
                  <Eye className="size-3.5 mr-1.5" />
                  Publish
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleQuickBulkStatus(false)}
                  disabled={bulkSaving}
                  className="h-9 rounded-xl border-amber-500/40 text-amber-400 hover:bg-amber-500/10 text-xs"
                >
                  <EyeOff className="size-3.5 mr-1.5" />
                  Take Down
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleQuickBulkDelete}
                  disabled={bulkSaving}
                  className="h-9 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10 text-xs"
                >
                  {bulkSaving ? <Loader2 className="size-3.5 animate-spin mr-1.5" /> : <Trash2 className="size-3.5 mr-1.5" />}
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bulk Edit Modal */}
      {bulkEditOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
          onClick={closeBulkEdit}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Bulk edit ${selectedIds.size} images`}
            className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-border bg-card p-5 shadow-2xl sm:max-w-xl sm:rounded-2xl sm:p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-border/60 pb-4">
              <div>
                <h2 className="text-lg font-semibold">Bulk Edit {selectedIds.size} Image{selectedIds.size === 1 ? '' : 's'}</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Only fields you explicitly change will be updated; all other fields stay untouched.
                </p>
              </div>
              <button
                type="button"
                onClick={closeBulkEdit}
                aria-label="Close bulk edit dialog"
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted transition hover:bg-accent"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Bulk Title */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bulkApplyTitle}
                    onChange={e => setBulkApplyTitle(e.target.checked)}
                    className="rounded border-input text-pink-600 focus:ring-pink-500"
                  />
                  <span>Update Title</span>
                </label>
                {bulkApplyTitle && (
                  <input
                    value={bulkTitle}
                    onChange={e => setBulkTitle(e.target.value)}
                    placeholder="Set same title for all selected (leave empty to clear)"
                    className="mt-2.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                  />
                )}
              </div>

              {/* Bulk Alt Text */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5">
                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bulkApplyAltText}
                    onChange={e => setBulkApplyAltText(e.target.checked)}
                    className="rounded border-input text-pink-600 focus:ring-pink-500"
                  />
                  <span>Update Alt Text <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">SEO</span></span>
                </label>
                {bulkApplyAltText && (
                  <input
                    value={bulkAltText}
                    onChange={e => setBulkAltText(e.target.value)}
                    placeholder="Set alt text for all selected (leave empty to clear)"
                    className="mt-2.5 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                  />
                )}
              </div>

              {/* Category + Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Category</span>
                  <select
                    value={bulkCategoryValue}
                    onChange={e => setBulkCategoryValue(e.target.value)}
                    className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                  >
                    <option value="__keep__">— Keep existing —</option>
                    <option value="__clear__">Clear category (None)</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium">Visibility Status</span>
                  <select
                    value={bulkStatusAction}
                    onChange={e => setBulkStatusAction(e.target.value as any)}
                    className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                  >
                    <option value="keep">— Keep existing —</option>
                    <option value="publish">Publish (Live)</option>
                    <option value="takedown">Take Down (Hidden)</option>
                  </select>
                </label>
              </div>

              {/* Pornstar / Model */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">Pornstar</span>
                  <select
                    value={bulkModelAction}
                    onChange={e => setBulkModelAction(e.target.value as any)}
                    className="h-8 rounded-lg border border-input bg-background px-2 text-xs outline-none"
                  >
                    <option value="keep">Keep existing</option>
                    <option value="set">Set pornstar</option>
                    <option value="clear">Clear pornstar</option>
                  </select>
                </div>
                {bulkModelAction === 'set' && (
                  <ModelSelector
                    value={bulkModel}
                    onChange={setBulkModel}
                    placeholder="Select pornstar..."
                  />
                )}
              </div>

              {/* Celebrity */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">Celebrity</span>
                  <select
                    value={bulkCelebrityAction}
                    onChange={e => setBulkCelebrityAction(e.target.value as any)}
                    className="h-8 rounded-lg border border-input bg-background px-2 text-xs outline-none"
                  >
                    <option value="keep">Keep existing</option>
                    <option value="set">Set celebrity</option>
                    <option value="clear">Clear celebrity</option>
                  </select>
                </div>
                {bulkCelebrityAction === 'set' && (
                  <CelebritySelector
                    value={bulkCelebrity}
                    onChange={setBulkCelebrity}
                    placeholder="Select celebrity..."
                  />
                )}
              </div>

              {/* Creator */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">Creator</span>
                  <select
                    value={bulkCreatorAction}
                    onChange={e => setBulkCreatorAction(e.target.value as any)}
                    className="h-8 rounded-lg border border-input bg-background px-2 text-xs outline-none"
                  >
                    <option value="keep">Keep existing</option>
                    <option value="set">Set creator</option>
                    <option value="clear">Clear creator</option>
                  </select>
                </div>
                {bulkCreatorAction === 'set' && (
                  <CreatorSelector
                    value={bulkCreator}
                    onChange={setBulkCreator}
                    placeholder="Select creator..."
                  />
                )}
              </div>

              {/* Search Tags */}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-3.5 flex flex-col gap-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">Search Tags</span>
                  <select
                    value={bulkTagMode}
                    onChange={e => setBulkTagMode(e.target.value as any)}
                    className="h-8 rounded-lg border border-input bg-background px-2 text-xs outline-none"
                  >
                    <option value="keep">Keep existing</option>
                    <option value="add">Add tags to selected</option>
                    <option value="replace">Replace all tags</option>
                    <option value="clear">Clear all tags</option>
                  </select>
                </div>
                {(bulkTagMode === 'add' || bulkTagMode === 'replace') && (
                  <TagCombobox
                    allTags={allTags}
                    selected={bulkTags}
                    onChange={setBulkTags}
                    onTagCreated={tag =>
                      setAllTags(prev => (prev.some(t => t.id === tag.id) ? prev : [...prev, tag]))
                    }
                    placeholder="Select tags..."
                  />
                )}
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end pt-2 border-t border-border/60">
                <Button type="button" variant="outline" onClick={closeBulkEdit} disabled={bulkSaving} className="h-11 rounded-xl">
                  Cancel
                </Button>
                <Button type="button" onClick={handleSaveBulkEdit} disabled={bulkSaving} className="h-11 rounded-xl bg-pink-600 hover:bg-pink-700 text-white">
                  {bulkSaving ? (
                    <><Loader2 className="mr-2 size-4 animate-spin" /> Applying to {selectedIds.size}...</>
                  ) : (
                    `Apply to ${selectedIds.size} Image${selectedIds.size === 1 ? '' : 's'}`
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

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