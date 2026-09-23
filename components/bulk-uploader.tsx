'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  FolderOpen,
  Images,
  Layers,
  Loader2,
  Pencil,
  RotateCcw,

  Tags,
  Trash2,
  Upload,
  UploadCloud,
  X,
  XCircle,
  User,
  Sparkles,
  Video,
  Grid3x3,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'

type Category = { id: string; name: string }
type Tag = TagItem

type QueueStatus = 'ready' | 'uploading' | 'processing' | 'uploaded' | 'failed'

type QueueItem = {
  id: string
  file: File
  name: string
  size: number
  thumbUrl: string
  status: QueueStatus
  progress: number // 0–100
  error?: string
  titleOverride: string
  altTextOverride: string
  tags: Tag[]
  categoryId: string
  model: ModelOption | null
  celebrity: CelebrityOption | null
  creator: CreatorOption | null
}

const MAX_FILE_SIZE_MB = 15
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'])
const MAX_CONCURRENT_UPLOADS = 3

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

function AdminSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} className={`rounded-xl px-3 py-2.5 transition ${link.href === '/admin/bulk-upload' ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'}`} href={link.href}>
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
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${link.href === '/admin/bulk-upload' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>
        ))}
      </nav>
    </div>
  )
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Client-side validation — mirrors the server-side checks in /api/admin/upload. */
function validateFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.has(file.type)) return `Unsupported file type (${file.type || 'unknown'})`
  if (file.size > MAX_FILE_SIZE_BYTES) return `File too large (max ${MAX_FILE_SIZE_MB} MB)`
  if (file.size === 0) return 'File is empty'
  return null
}

/**
 * Generate a small JPEG thumbnail via canvas so 100+ queued images don't
 * hold hundreds of megabytes of object URLs in memory. Returns '' when the
 * browser cannot decode the file (a placeholder icon is rendered instead).
 */
async function makeThumbnail(file: File): Promise<string> {
  try {
    if (typeof createImageBitmap === 'undefined') return ''
    const bitmap = await createImageBitmap(file)
    const max = 320
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (!context) {
      bitmap.close()
      return ''
    }
    context.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()
    return await new Promise<string>(resolve =>
      canvas.toBlob(blob => resolve(blob ? URL.createObjectURL(blob) : ''), 'image/jpeg', 0.75)
    )
  } catch {
    return ''
  }
}

type FileSystemEntryLike = {
  isFile: boolean
  isDirectory: boolean
  file: (success: (file: File) => void, failure?: (error: Error) => void) => void
  createReader: () => {
    readEntries: (success: (entries: FileSystemEntryLike[]) => void, failure?: (error: Error) => void) => void
  }
}

/**
 * Collect files from a drop event, recursing into dropped folders when the
 * browser supports the file-system entries API. Falls back to plain
 * dataTransfer.files otherwise.
 */
async function filesFromDataTransfer(dataTransfer: DataTransfer): Promise<File[]> {
  const out: File[] = []
  const entries: FileSystemEntryLike[] = []
  if (dataTransfer.items) {
    for (const item of Array.from(dataTransfer.items)) {
      const entry = (item as any).webkitGetAsEntry?.() as FileSystemEntryLike | null
      if (entry) entries.push(entry)
    }
  }

  const readEntry = async (entry: FileSystemEntryLike): Promise<void> => {
    if (entry.isFile) {
      const file = await new Promise<File | null>(resolve => entry.file(f => resolve(f), () => resolve(null)))
      if (file) out.push(file)
    } else if (entry.isDirectory) {
      const reader = entry.createReader()
      // readEntries returns at most ~100 entries per call — keep reading until an empty batch
      let batch: FileSystemEntryLike[] = []
      do {
        batch = await new Promise<FileSystemEntryLike[]>(resolve => reader.readEntries(e => resolve(e), () => resolve([])))
        for (const child of batch) await readEntry(child)
      } while (batch.length > 0)
    }
  }

  if (entries.length > 0) {
    for (const entry of entries) await readEntry(entry)
    if (out.length > 0) return out
  }
  return Array.from(dataTransfer.files || [])
}

export function BulkUploader({ categories = [], allTags = [] }: { categories?: Category[]; allTags?: Tag[] }) {
  const { resolvedTheme } = useTheme()

  // ── Queue state ─────────────────────────────────────────────────────────
  // itemsRef mirrors state so the async upload workers always read fresh data
  // without stale closures. All mutations go through commit()/patchItem().
  const [items, setItemsState] = useState<QueueItem[]>([])
  const itemsRef = useRef<QueueItem[]>([])
  const commit = (next: QueueItem[]) => {
    itemsRef.current = next
    setItemsState(next)
  }
  const patchItem = (id: string, patch: Partial<QueueItem>) => {
    commit(itemsRef.current.map(item => (item.id === id ? { ...item, ...patch } : item)))
  }

  // ── Bulk metadata ("apply to all") ──────────────────────────────────────
  const [titlePrefix, setTitlePrefix] = useState('')
  const [bulkAltText, setBulkAltText] = useState('')
  const [bulkTags, setBulkTags] = useState<Tag[]>([])
  const [bulkCategoryId, setBulkCategoryId] = useState('')
  const [bulkModel, setBulkModel] = useState<ModelOption | null>(null)
  const [bulkCelebrity, setBulkCelebrity] = useState<CelebrityOption | null>(null)
  const [bulkCreator, setBulkCreator] = useState<CreatorOption | null>(null)
  const [applyTitle, setApplyTitle] = useState(true)
  const [applyAltText, setApplyAltText] = useState(true)
  const [applyTags, setApplyTags] = useState(true)
  const [isPublished, setIsPublished] = useState(true)

  // Tag pool shared by the bulk field and the per-item edit modal
  const [tagPool, setTagPool] = useState<Tag[]>(allTags)
  const addTagToPool = (tag: Tag) =>
    setTagPool(prev => (prev.some(t => t.id === tag.id) ? prev : [...prev, tag]))

  // ── Upload engine state ─────────────────────────────────────────────────
  const [isRunning, setIsRunning] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const cancelRef = useRef(false)
  const xhrRef = useRef(new Map<string, XMLHttpRequest>())
  const fileInputRef = useRef<HTMLInputElement>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)

  // Latest bulk-metadata values for the async workers (avoids stale closures)
  const metaRef = useRef({ titlePrefix, bulkAltText, bulkTags, bulkCategoryId, bulkModel, bulkCelebrity, bulkCreator, applyTitle, applyAltText, applyTags, isPublished })
  useEffect(() => {
    metaRef.current = { titlePrefix, bulkAltText, bulkTags, bulkCategoryId, bulkModel, bulkCelebrity, bulkCreator, applyTitle, applyAltText, applyTags, isPublished }
  })

  // ── Derived stats ────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const uploaded = items.filter(i => i.status === 'uploaded').length
    const failed = items.filter(i => i.status === 'failed').length
    const ready = items.filter(i => i.status === 'ready').length
    const active = items.length - uploaded - failed - ready
    const overallProgress = items.length === 0
      ? 0
      : Math.round(items.reduce((sum, i) => sum + (i.status === 'uploaded' ? 100 : i.progress), 0) / items.length)
    return { uploaded, failed, ready, active, overallProgress }
  }, [items])

  // Enable the webkitdirectory attribute (non-standard, so set via DOM)
  useEffect(() => {
    folderInputRef.current?.setAttribute('webkitdirectory', '')
    folderInputRef.current?.setAttribute('directory', '')
  }, [])

  // Lock page scroll while the per-item edit modal is open
  const editing = editingId ? items.find(i => i.id === editingId) ?? null : null
  useEffect(() => {
    if (!editing) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEditingId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [editing])

  // Revoke object URLs on unmount to avoid leaks
  useEffect(() => () => {
    for (const item of itemsRef.current) if (item.thumbUrl) URL.revokeObjectURL(item.thumbUrl)
  }, [])

  // ── Adding files ────────────────────────────────────────────────────────
  const addFiles = (fileList: File[]) => {
    if (fileList.length === 0 || isRunning) return

    const existingNames = new Set(itemsRef.current.map(i => i.name.toLowerCase()))
    const accepted: QueueItem[] = []
    let duplicates = 0

    for (const file of fileList) {
      if (!file.name) continue
      if (existingNames.has(file.name.toLowerCase())) {
        duplicates += 1
        continue
      }
      existingNames.add(file.name.toLowerCase())
      const error = validateFile(file)
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}-${accepted.length}`,
        file,
        name: file.name,
        size: file.size,
        thumbUrl: '',
        status: error ? 'failed' : 'ready',
        progress: 0,
        error: error ?? undefined,
        titleOverride: '',
        altTextOverride: '',
        tags: [],
        categoryId: '',
        model: null,
        celebrity: null,
        creator: null,
      })
    }

    if (accepted.length === 0) {
      toast.warning(duplicates > 0 ? 'All selected files are already in the queue' : 'No valid image files were selected')
      return
    }

    commit([...itemsRef.current, ...accepted])
    setShowSummary(false)

    // Generate thumbnails asynchronously — the queue stays responsive
    for (const item of accepted) {
      makeThumbnail(item.file)
        .then(thumbUrl => {
          if (thumbUrl) patchItem(item.id, { thumbUrl })
        })
        .catch(() => { })
    }

    const invalidCount = accepted.filter(i => i.error).length
    if (duplicates > 0) toast.warning(`${duplicates} duplicate file${duplicates === 1 ? '' : 's'} skipped`)
    if (invalidCount > 0) toast.error(`${invalidCount} file${invalidCount === 1 ? '' : 's'} failed validation — see the queue for details`)
  }

  const removeItem = (id: string) => {
    if (isRunning) return
    const item = itemsRef.current.find(i => i.id === id)
    if (!item) return
    if (item.thumbUrl) URL.revokeObjectURL(item.thumbUrl)
    commit(itemsRef.current.filter(i => i.id !== id))
    if (editingId === id) setEditingId(null)
  }

  const clearAll = () => {
    if (isRunning) return
    for (const item of itemsRef.current) if (item.thumbUrl) URL.revokeObjectURL(item.thumbUrl)
    commit([])
    setShowSummary(false)
  }

  // ── Upload engine ───────────────────────────────────────────────────────
  const uploadOne = (id: string): Promise<void> =>
    new Promise(resolve => {
      const item = itemsRef.current.find(i => i.id === id)
      if (!item) {
        resolve()
        return
      }
      const meta = metaRef.current

      // Effective metadata: bulk "apply to all" fields combined with per-item overrides
      const baseName = item.file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
      const title = (meta.applyTitle ? meta.titlePrefix : item.titleOverride).replace(/\s+/g, ' ').trim()
      const altText = (meta.applyAltText ? meta.bulkAltText : item.altTextOverride).replace(/\s+/g, ' ').trim()
      const categoryId = item.categoryId || meta.bulkCategoryId
      const modelId = item.model?.id || meta.bulkModel?.id || ''
      const celebrityId = item.celebrity?.id || meta.bulkCelebrity?.id || ''
      const creatorId = item.creator?.id || meta.bulkCreator?.id || ''

      // Tags: bulk tags (when "apply to all") merged with per-item tags —
      // union by id, so an admin can still add content-specific tags per image
      const tagMap = new Map<string, Tag>()
      if (meta.applyTags) meta.bulkTags.forEach(t => tagMap.set(t.id, t))
      item.tags.forEach(t => tagMap.set(t.id, t))

      const form = new FormData()
      form.append('file', item.file)
      form.append('title', title)
      form.append('altText', altText)
      form.append('categoryId', categoryId)
      form.append('modelId', modelId)
      form.append('celebrityId', celebrityId)
      form.append('creatorId', creatorId)
      form.append('isPublished', String(meta.isPublished))
      tagMap.forEach(t => form.append('tags', t.id))

      patchItem(id, { status: 'uploading', progress: 0, error: undefined })

      const xhr = new XMLHttpRequest()
      xhrRef.current.set(id, xhr)
      let lastPaint = 0

      const finish = (patch: Partial<QueueItem>) => {
        xhrRef.current.delete(id)
        patchItem(id, patch)
        resolve()
      }

      // Throttle per-file progress paints so a large batch never floods
      // React with re-renders (keeps the UI smooth at 100+ files)
      xhr.upload.onprogress = event => {
        if (!event.lengthComputable) return
        const progress = Math.min(99, Math.round((event.loaded / event.total) * 100))
        const now = Date.now()
        if (now - lastPaint >= 120) {
          lastPaint = now
          patchItem(id, { progress })
        }
      }
      // All bytes are on the wire — the server is now writing storage + DB rows
      xhr.upload.onload = () => patchItem(id, { progress: 100, status: 'processing' })

      xhr.onload = () => {
        try {
          const res = JSON.parse(xhr.responseText)
          if (xhr.status >= 200 && xhr.status < 300 && res.success) {
            finish({ status: 'uploaded', progress: 100, error: undefined })
          } else {
            finish({ status: 'failed', error: res.error || `Upload failed (HTTP ${xhr.status})` })
          }
        } catch {
          finish({ status: 'failed', error: 'Unexpected server response' })
        }
      }
      xhr.onerror = () => finish({ status: 'failed', error: 'Network error — check your connection and retry' })
      xhr.onabort = () => finish({ status: 'failed', error: 'Upload cancelled' })
      xhr.ontimeout = () => finish({ status: 'failed', error: 'Upload timed out' })

      xhr.open('POST', '/api/admin/upload')
      xhr.send(form)
    })

  const startUpload = async () => {
    if (isRunning) return

    // 1. Validate everything that is queued and ready
    const targets = itemsRef.current.filter(i => i.status === 'ready')
    if (targets.length === 0) {
      toast.error('No images are ready to upload')
      return
    }
    const queue: string[] = []
    for (const item of targets) {
      const error = validateFile(item.file)
      if (error) {
        patchItem(item.id, { status: 'failed', error })
      } else {
        queue.push(item.id)
      }
    }
    if (queue.length === 0) {
      toast.error('All queued files failed validation')
      return
    }

    // 2. Run the upload queue with limited concurrency — one failing file
    //    never stops the rest of the batch
    cancelRef.current = false
    setShowSummary(false)
    setIsRunning(true)
    const pending = [...queue]
    const worker = async () => {
      while (pending.length > 0 && !cancelRef.current) {
        const id = pending.shift()!
        await uploadOne(id)
      }
    }
    await Promise.all(Array.from({ length: Math.min(MAX_CONCURRENT_UPLOADS, queue.length) }, worker))
    setIsRunning(false)
    setShowSummary(true)

    const uploaded = itemsRef.current.filter(i => i.status === 'uploaded').length
    const failed = itemsRef.current.filter(i => i.status === 'failed').length
    if (failed > 0) toast.warning(`Batch finished — ${uploaded} uploaded, ${failed} failed`)
    else toast.success(`Batch complete — ${uploaded} image${uploaded === 1 ? '' : 's'} uploaded`)
  }

  const cancelUpload = () => {
    cancelRef.current = true
    for (const xhr of xhrRef.current.values()) xhr.abort()
  }

  const retryFailed = () => {
    if (isRunning) return
    if (!itemsRef.current.some(i => i.status === 'failed')) return
    commit(itemsRef.current.map(i => (i.status === 'failed' ? { ...i, status: 'ready', progress: 0, error: undefined } : i)))
    setShowSummary(false)
    // Reset to "ready" first, then re-run the queue on the next frame
    requestAnimationFrame(() => startUpload())
  }

  const uploadMore = () => {
    if (isRunning) return
    // Drop the successfully uploaded images; reset failures so they can be
    // retried (or removed individually)
    commit(
      itemsRef.current
        .filter(i => i.status !== 'uploaded')
        .map(i => (i.status === 'failed' ? { ...i, status: 'ready', progress: 0, error: undefined } : i))
    )
    setShowSummary(false)
  }

  // ── Status badge ─────────────────────────────────────────────────────────
  const statusBadge = (item: QueueItem) => {
    switch (item.status) {
      case 'ready':
        return <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">Ready</span>
      case 'uploading':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            <Loader2 className="size-3 animate-spin" /> Uploading {item.progress}%
          </span>
        )
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
            <Loader2 className="size-3 animate-spin" /> Processing
          </span>
        )
      case 'uploaded':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-600 dark:text-green-400">
            <CheckCircle2 className="size-3" /> Uploaded ✓
          </span>
        )
      case 'failed':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive">
            <AlertTriangle className="size-3" /> Failed ⚠
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme={(resolvedTheme as any) || 'system'} />
      <AdminMobileNav />
      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Bulk upload</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Upload many images at once — drag &amp; drop a folder, apply shared metadata, and track every file&apos;s progress.
            </p>
          </div>

          {/* Drag & drop zone */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Drop images here or click to browse"
            onClick={() => !isRunning && fileInputRef.current?.click()}
            onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') fileInputRef.current?.click() }}
            onDragOver={event => { event.preventDefault(); if (!isRunning) setIsDragging(true) }}
            onDragLeave={event => { event.preventDefault(); setIsDragging(false) }}
            onDrop={async event => {
              event.preventDefault()
              setIsDragging(false)
              if (isRunning) return
              const files = await filesFromDataTransfer(event.dataTransfer)
              addFiles(files)
            }}
            className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-10 text-center transition md:p-14 ${isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-muted/40'
              } ${isRunning ? 'pointer-events-none opacity-60' : ''}`}
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              <UploadCloud className="size-7" />
            </span>
            <div>
              <p className="font-medium">Drag &amp; drop images or a whole folder here</p>
              <p className="mt-1 text-sm text-muted-foreground">
                JPEG, PNG, WebP, GIF or AVIF · up to {MAX_FILE_SIZE_MB} MB each
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3" onClick={event => event.stopPropagation()}>
              <Button type="button" className="rounded-xl" onClick={() => fileInputRef.current?.click()} disabled={isRunning}>
                <UploadCloud className="mr-2 size-4" /> Select Images
              </Button>
              <Button type="button" variant="outline" className="rounded-xl" onClick={() => folderInputRef.current?.click()} disabled={isRunning}>
                <FolderOpen className="mr-2 size-4" /> Select Folder
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              multiple
              hidden
              onChange={event => {
                addFiles(Array.from(event.target.files || []))
                event.target.value = ''
              }}
            />
            <input
              ref={folderInputRef}
              type="file"
              multiple
              hidden
              onChange={event => {
                addFiles(Array.from(event.target.files || []))
                event.target.value = ''
              }}
            />
          </div>

          {/* Bulk metadata — optionally applied to every queued image */}
          {items.length > 0 && (
            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">Bulk metadata</h2>
                <p className="text-xs text-muted-foreground">Applied to all {items.length} queued image{items.length === 1 ? '' : 's'}</p>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  <span>Title prefix</span>
                  <input
                    type="text"
                    value={titlePrefix}
                    onChange={event => setTitlePrefix(event.target.value)}
                    placeholder="e.g. Anime Wallpaper"
                    disabled={!applyTitle}
                    className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-50"
                  />
                  <span className="text-xs text-muted-foreground">Each image becomes this prefix.</span>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-medium">
                      Alt Text
                      <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-primary">SEO</span>
                      <span className="text-muted-foreground font-normal">(Optional)</span>
                    </span>
                    <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        checked={applyAltText}
                        onChange={e => setApplyAltText(e.target.checked)}
                        className="rounded border-input text-primary focus:ring-primary size-3.5"
                      />
                      Apply to all
                    </label>
                  </div>
                  <input
                    type="text"
                    value={bulkAltText}
                    onChange={event => setBulkAltText(event.target.value)}
                    placeholder="e.g. Eva Elfie photoshoot"
                    disabled={!applyAltText}
                    className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-50 text-sm"
                  />
                  <span className="text-xs text-muted-foreground">SEO alt description applied to all queued images.</span>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span>Category</span>
                  <select
                    value={bulkCategoryId}
                    onChange={event => setBulkCategoryId(event.target.value)}
                    className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                  >
                    <option value="">No category</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </label>

                <div className="flex flex-col gap-2 text-sm">
                  <span>Pornstar <span className="text-muted-foreground font-normal">(Optional)</span></span>
                  <ModelSelector
                    value={bulkModel}
                    onChange={setBulkModel}
                    placeholder="Select pornstar"
                  />
                </div>

                <div className="flex flex-col gap-2 text-sm">
                  <span>Celebrity <span className="text-muted-foreground font-normal">(Optional)</span></span>
                  <CelebritySelector
                    value={bulkCelebrity}
                    onChange={setBulkCelebrity}
                    placeholder="Select celebrity"
                  />
                </div>

                <div className="flex flex-col gap-2 text-sm">
                  <span>Creator <span className="text-muted-foreground font-normal">(Optional)</span></span>
                  <CreatorSelector
                    value={bulkCreator}
                    onChange={setBulkCreator}
                    placeholder="Select creator"
                  />
                </div>

                <div className="flex flex-col gap-2 text-sm md:col-span-2">
                  <span>Search Tags <span className="text-muted-foreground font-normal">(Private — used only for search, never shown to visitors)</span></span>
                  <TagCombobox
                    allTags={tagPool}
                    selected={bulkTags}
                    onChange={setBulkTags}
                    onTagCreated={addTagToPool}
                    inputId="bulk-tags-input"
                    placeholder="Add search tag..."
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyTitle}
                    onChange={event => setApplyTitle(event.target.checked)}
                    className="rounded border-input text-primary focus:ring-primary"
                  />
                  Apply title prefix to all
                </label>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyTags}
                    onChange={event => setApplyTags(event.target.checked)}
                    className="rounded border-input text-primary focus:ring-primary"
                  />
                  Apply tags to all
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer md:ml-auto">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={event => setIsPublished(event.target.checked)}
                    className="rounded border-input text-primary focus:ring-primary"
                  />
                  Publish immediately
                </label>
              </div>
            </div>
          )}

          {/* Upload queue */}
          {items.length > 0 && (
            <div className="mt-8 rounded-2xl border border-border bg-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
                <h2 className="text-lg font-semibold">
                  Queue <span className="text-sm font-normal text-muted-foreground">({items.length} image{items.length === 1 ? '' : 's'})</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {stats.failed > 0 && !isRunning && (
                    <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={retryFailed}>
                      <RotateCcw className="mr-2 size-4" /> Retry Failed ({stats.failed})
                    </Button>
                  )}
                  <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={clearAll} disabled={isRunning}>
                    <Trash2 className="mr-2 size-4" /> Clear All
                  </Button>
                </div>
              </div>

              <ul className="divide-y divide-border">
                {items.map(item => (
                  <li key={item.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/30">
                    <div className="size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                      {item.thumbUrl ? (
                        <img src={item.thumbUrl} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span className="grid h-full w-full place-items-center text-muted-foreground">
                          <Images className="size-5" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <p className="truncate font-medium" title={item.name}>{item.name}</p>
                        <span className="shrink-0 text-xs text-muted-foreground">{formatBytes(item.size)}</span>
                        {statusBadge(item)}
                      </div>

                      {(item.status === 'uploading' || item.status === 'processing') && (
                        <div className="mt-2 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-[width] duration-200"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      )}

                      {item.status === 'failed' && item.error && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-destructive">
                          <XCircle className="size-3.5 shrink-0" /> {item.error}
                        </p>
                      )}

                      {item.status === 'ready' && (item.tags.length > 0 || item.titleOverride || item.categoryId) && (
                        <p className="mt-1 text-xs text-muted-foreground">Custom metadata set — edit to review</p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {item.status === 'failed' && !isRunning && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="rounded-xl text-destructive hover:text-destructive"
                          onClick={() => { patchItem(item.id, { status: 'ready', progress: 0, error: undefined }) }}
                        >
                          <RotateCcw className="size-4" />
                          <span className="sr-only">Retry {item.name}</span>
                        </Button>
                      )}
                      <Button type="button" variant="ghost" size="sm" className="rounded-xl" onClick={() => setEditingId(item.id)} disabled={isRunning}>
                        <Pencil className="size-4" />
                        <span className="sr-only">Edit {item.name}</span>
                      </Button>
                      <Button type="button" variant="ghost" size="sm" className="rounded-xl" onClick={() => removeItem(item.id)} disabled={isRunning}>
                        <X className="size-4" />
                        <span className="sr-only">Remove {item.name}</span>
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action bar: overall progress + start/cancel */}
          {items.length > 0 && (
            <div className="sticky bottom-4 mt-6 rounded-2xl border border-border bg-card/95 p-4 shadow-lg backdrop-blur">
              <div className="flex flex-wrap items-center gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {stats.ready} ready · {stats.active} in progress · {stats.uploaded} uploaded
                      {stats.failed > 0 ? ` · ${stats.failed} failed` : ''}
                    </span>
                    <span>{stats.overallProgress}% overall</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-300"
                      style={{ width: `${stats.overallProgress}%` }}
                    />
                  </div>
                </div>
                {isRunning ? (
                  <Button type="button" variant="outline" className="rounded-xl" onClick={cancelUpload}>
                    <X className="mr-2 size-4" /> Cancel
                  </Button>
                ) : (
                  <Button type="button" className="rounded-xl" onClick={startUpload} disabled={stats.ready === 0}>
                    {stats.ready === 0 ? (
                      'All images processed'
                    ) : (
                      <><UploadCloud className="mr-2 size-4" /> Start Upload ({stats.ready})</>
                    )}
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Empty state */}
          {items.length === 0 && (
            <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              No images queued yet — select or drop some above to get started.
            </div>
          )}

          {/* Upload summary */}
          {showSummary && !isRunning && items.length > 0 && (
            <div className="mt-6 rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold">Bulk Upload Complete</h2>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-green-600 dark:text-green-400">
                  <CheckCircle2 className="size-4" /> {stats.uploaded} uploaded
                </span>
                {stats.failed > 0 && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-destructive">
                    <XCircle className="size-4" /> {stats.failed} failed
                  </span>
                )}
                <span className="text-muted-foreground">Total: {items.length}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {stats.failed > 0 && (
                  <Button type="button" className="rounded-xl" onClick={retryFailed}>
                    <RotateCcw className="mr-2 size-4" /> Retry Failed ({stats.failed})
                  </Button>
                )}
                <a
                  href="/admin/images"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 text-sm font-medium transition hover:bg-muted"
                >
                  <Images className="size-4" /> View Uploaded Images
                </a>
                <Button type="button" variant="outline" className="rounded-xl" onClick={uploadMore}>
                  <UploadCloud className="mr-2 size-4" /> Upload More
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Per-image edit modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setEditingId(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={event => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Edit metadata for ${editing.name}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="size-14 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                  {editing.thumbUrl ? (
                    <img src={editing.thumbUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-muted-foreground">
                      <Images className="size-5" />
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium" title={editing.name}>{editing.name}</p>
                  <p className="text-xs text-muted-foreground">{formatBytes(editing.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingId(null)}
                aria-label="Close"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-sm">
                <span>Title <span className="font-normal text-muted-foreground">(used only when “Apply title prefix to all” is off)</span></span>
                <input
                  type="text"
                  value={editing.titleOverride}
                  onChange={event => patchItem(editing.id, { titleOverride: event.target.value })}
                  placeholder="Custom title for this image"
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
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
                  type="text"
                  value={editing.altTextOverride}
                  onChange={event => patchItem(editing.id, { altTextOverride: event.target.value })}
                  placeholder="Custom alt text for Google Image SEO"
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                />
                <span className="text-xs text-muted-foreground">Overrides the bulk Alt Text for this specific photo.</span>
              </label>

              <div className="flex flex-col gap-2 text-sm">
                <span>Search Tags <span className="font-normal text-muted-foreground">(Private — internal search metadata only, never shown publicly)</span></span>
                <TagCombobox
                  allTags={tagPool}
                  selected={editing.tags}
                  onChange={tags => patchItem(editing.id, { tags })}
                  onTagCreated={addTagToPool}
                  inputId="edit-item-tags-input"
                  placeholder="Add search tag... (Enter to add)"
                />
              </div>

              <label className="flex flex-col gap-2 text-sm">
                <span>Category <span className="font-normal text-muted-foreground">(Optional — overrides the bulk category)</span></span>
                <select
                  value={editing.categoryId}
                  onChange={event => patchItem(editing.id, { categoryId: event.target.value })}
                  className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                >
                  <option value="">Use bulk category</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </label>

              <div className="flex flex-col gap-2 text-sm">
                <span>Pornstar <span className="font-normal text-muted-foreground">(Optional — overrides the bulk pornstar)</span></span>
                <ModelSelector
                  value={editing.model}
                  onChange={model => patchItem(editing.id, { model })}
                  placeholder="Use bulk pornstar"
                />
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <span>Celebrity <span className="font-normal text-muted-foreground">(Optional — overrides the bulk celebrity)</span></span>
                <CelebritySelector
                  value={editing.celebrity}
                  onChange={celebrity => patchItem(editing.id, { celebrity })}
                  placeholder="Use bulk celebrity"
                />
              </div>

              <div className="flex flex-col gap-2 text-sm">
                <span>Creator <span className="font-normal text-muted-foreground">(Optional — overrides the bulk creator)</span></span>
                <CreatorSelector
                  value={editing.creator}
                  onChange={creator => patchItem(editing.id, { creator })}
                  placeholder="Use bulk creator"
                />
              </div>

              <Button type="button" className="mt-1 rounded-xl" onClick={() => setEditingId(null)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
