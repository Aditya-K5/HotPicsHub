'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Upload, X, CheckCircle2, AlertCircle, Loader2, Image as ImageIcon, Plus, Pencil, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { UserEditImageModal, type EditableImage } from '@/components/user-edit-image-modal'
import { optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'

export type UploadCategory = {
  id: string
  name: string
  slug?: string
}

export type UploadTag = {
  id: string
  name: string
  slug: string
}

export type SelectedTag = {
  id: string
  name: string
  slug: string
  isNew?: boolean
}

interface UserUploadModalProps {
  categories: UploadCategory[]
  initialTags?: UploadTag[]
  open?: boolean
  onClose?: () => void
  isStandalone?: boolean
}

const MAX_SIZE_MB = 15
const MAX_BYTES = MAX_SIZE_MB * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']

export function UserUploadForm({
  categories,
  initialTags = [],
  onClose,
  isStandalone = false,
}: UserUploadModalProps) {
  const router = useRouter()
  const [selectedPhotos, setSelectedPhotos] = useState<Array<{ file: File; previewUrl: string }>>([])
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')

  // Tags state (redefined from description)
  const [tags, setTags] = useState<SelectedTag[]>([])
  const [tagInput, setTagInput] = useState('')
  const [existingTags, setExistingTags] = useState<UploadTag[]>(initialTags)
  const [suggestions, setSuggestions] = useState<UploadTag[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const tagDropdownRef = useRef<HTMLDivElement>(null)

  // Fetch tags if not passed initially
  useEffect(() => {
    if (initialTags && initialTags.length > 0) {
      setExistingTags(initialTags)
      return
    }
    async function loadTags() {
      try {
        const supabase = createClient()
        const { data } = await supabase.from('tags').select('id, name, slug').order('name')
        if (data) setExistingTags(data)
      } catch {}
    }
    loadTags()
  }, [initialTags])

  // Click outside to close tag suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (tagDropdownRef.current && !tagDropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Tag addition logic: handles Enter, comma, or Add button tap on desktop & mobile
  const addTag = useCallback((tagNameOrSlug?: string) => {
    const raw = (tagNameOrSlug ?? tagInput).trim()
    if (!raw) return

    // Normalize: remove leading '#' and collapse whitespace
    const clean = raw.replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, ' ')
    if (!clean) return

    const slug = clean.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    if (!slug) return

    // Prevent duplicates in current selection
    if (tags.some((t) => t.slug === slug || t.name.toLowerCase() === clean)) {
      setTagInput('')
      setShowSuggestions(false)
      return
    }

    // Match against known tags
    const matched = existingTags.find(
      (t) => t.slug === slug || t.name.toLowerCase() === clean
    )

    const newTag: SelectedTag = {
      id: matched ? matched.id : `new-${slug}`,
      name: matched ? matched.name : clean,
      slug,
      isNew: !matched,
    }

    setTags((prev) => [...prev, newTag])
    setTagInput('')
    setSuggestions([])
    setShowSuggestions(false)
  }, [tagInput, tags, existingTags])

  const removeTag = useCallback((slugToRemove: string) => {
    setTags((prev) => prev.filter((t) => t.slug !== slugToRemove))
  }, [])

  const handleTagInputChange = (val: string) => {
    // If user enters comma, add as tag immediately
    if (val.includes(',')) {
      const parts = val.split(',')
      for (const part of parts) {
        if (part.trim()) addTag(part)
      }
      return
    }

    setTagInput(val)
    const q = val.trim().toLowerCase().replace(/^#+/, '')
    if (!q) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    const matches = existingTags
      .filter((t) => (t.name.toLowerCase().includes(q) || t.slug.includes(q)) && !tags.some((st) => st.slug === t.slug))
      .slice(0, 6)

    setSuggestions(matches)
    setShowSuggestions(true)
  }

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.keyCode === 13 || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      removeTag(tags[tags.length - 1].slug)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [uploadedImage, setUploadedImage] = useState<EditableImage | null>(null)
  const [isEditingUploaded, setIsEditingUploaded] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFilesSelect = useCallback((incoming: FileList | File[]) => {
    setError(null)
    const list = Array.from(incoming)
    const valid: Array<{ file: File; previewUrl: string }> = []

    for (const selectedFile of list) {
      if (!ACCEPTED_TYPES.includes(selectedFile.type)) {
        setError('Please select JPG, PNG, WEBP, or GIF images only.')
        continue
      }
      if (selectedFile.size > MAX_BYTES) {
        setError(`"${selectedFile.name}" is too large. Maximum size is ${MAX_SIZE_MB}MB.`)
        continue
      }
      valid.push({ file: selectedFile, previewUrl: URL.createObjectURL(selectedFile) })
    }

    if (valid.length === 0) return

    setSelectedPhotos((prev) => {
      const combined = [...prev, ...valid].slice(0, 20)
      if (!title && combined[0]?.file.name) {
        const cleanName = combined[0].file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
        setTitle(cleanName)
      }
      return combined
    })
  }, [title])

  const removePhotoAt = (idx: number) => {
    setSelectedPhotos((prev) => {
      const target = prev[idx]
      if (target) URL.revokeObjectURL(target.previewUrl)
      return prev.filter((_, i) => i !== idx)
    })
  }

  const movePhoto = (idx: number, dir: -1 | 1) => {
    setSelectedPhotos((prev) => {
      const nextIdx = idx + dir
      if (nextIdx < 0 || nextIdx >= prev.length) return prev
      const copy = [...prev]
      const [item] = copy.splice(idx, 1)
      copy.splice(nextIdx, 0, item)
      return copy
    })
  }

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFilesSelect(e.dataTransfer.files)
      }
    },
    [handleFilesSelect]
  )

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const resetForm = () => {
    selectedPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl))
    setSelectedPhotos([])
    setTitle('')
    setCategoryId('')
    setTags([])
    setTagInput('')
    setSuggestions([])
    setShowSuggestions(false)
    setProgress(0)
    setError(null)
    setUploadedImage(null)
    setIsEditingUploaded(false)
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedPhotos.length === 0) {
      setError('Please select at least one image.')
      return
    }

    setUploading(true)
    setProgress(5)
    setError(null)

    const optimizedFiles = await optimizeImageFilesForUpload(selectedPhotos.map((p) => p.file))
    const formData = new FormData()
    optimizedFiles.forEach((f) => formData.append('files', f))
    formData.append('title', title.trim())
    if (categoryId) formData.append('categoryId', categoryId)

    // Append tags (new or existing)
    tags.forEach((tag) => {
      formData.append('tags', tag.name)
    })

    try {
      const xhr = new XMLHttpRequest()
      xhr.open('POST', '/api/upload')

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 90)
          setProgress(Math.max(percent, 10))
        }
      }

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText)
            if (data.success && data.image) {
              setProgress(100)
              const selectedCat = categories.find((c) => c.id === (data.image.category_id || categoryId)) || null
              const uploadedItem: EditableImage = {
                id: data.image.id,
                title: data.image.title || title || 'Untitled',
                image_url: data.image.image_url,
                category_id: data.image.category_id || categoryId || null,
                category: selectedCat ? { id: selectedCat.id, name: selectedCat.name, slug: selectedCat.slug } : null,
                tags: tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
              }
              setUploadedImage(uploadedItem)
              toast.success('Image uploaded successfully!')
              router.refresh()
            } else {
              setError(data.error || 'Upload failed')
            }
          } catch {
            setError('Invalid server response')
          }
        } else {
          try {
            const data = JSON.parse(xhr.responseText)
            setError(data.error || `Upload failed (${xhr.status})`)
          } catch {
            setError(`Upload failed (${xhr.status})`)
          }
        }
        setUploading(false)
      }

      xhr.onerror = () => {
        setError('Network error during upload. Please check connection.')
        setUploading(false)
      }

      xhr.send(formData)
    } catch (err: any) {
      setError(err?.message || 'Failed to start upload')
      setUploading(false)
    }
  }

  return (
    <div className={`w-full ${isStandalone ? 'max-w-2xl mx-auto' : ''}`}>
      {/* Success View */}
      {uploadedImage ? (
        <div className="flex flex-col items-center justify-center p-8 text-center bg-card rounded-2xl border border-border">
          <div className="size-16 rounded-full bg-emerald-500/10 text-emerald-500 grid place-items-center mb-4 border border-emerald-500/20 shadow-sm">
            <CheckCircle2 className="size-8 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-2">Shared with the Community!</h2>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-semibold mb-3">
            <span>🎉 +25 Reputation Points earned towards your Contributor Rank</span>
          </div>
          <p className="text-xs text-muted-foreground max-w-sm mb-6">
            Your photo is now live in the community gallery, attributed to your profile, and open for members to like and comment!
          </p>

          <div className="relative size-44 rounded-xl overflow-hidden border border-border mb-6 shadow-md bg-black">
            <img
              src={uploadedImage.image_url}
              alt={uploadedImage.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md">
            <Button
              variant="outline"
              className="flex-1 min-w-[130px] h-10 rounded-xl"
              onClick={resetForm}
            >
              Upload Another
            </Button>
            <Button
              variant="secondary"
              className="flex-1 min-w-[130px] h-10 rounded-xl font-semibold flex items-center justify-center gap-1.5 shadow-sm border border-border"
              onClick={() => setIsEditingUploaded(true)}
            >
              <Pencil className="size-3.5 text-primary" />
              <span>Edit Photo</span>
            </Button>
            <Link
              href={`/photo/${uploadedImage.id}`}
              className={buttonVariants({
                variant: 'default',
                className: 'flex-1 min-w-[130px] h-10 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center',
              })}
            >
              View Photo
            </Link>
            <Link
              href="/profile"
              className={buttonVariants({
                variant: 'ghost',
                className: 'w-full h-9 rounded-xl text-xs font-semibold flex items-center justify-center text-muted-foreground hover:text-foreground',
              })}
            >
              Go to My Profile →
            </Link>
          </div>

          {/* Edit Modal after Upload */}
          <UserEditImageModal
            open={isEditingUploaded}
            image={uploadedImage}
            categories={categories}
            initialTags={existingTags}
            onClose={() => setIsEditingUploaded(false)}
            onSuccess={(updated) => {
              setUploadedImage(updated)
            }}
          />
        </div>
      ) : (
        /* Form View */
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs">
              <AlertCircle className="size-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Drag & Drop Multi-Photo Upload Box */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={ACCEPTED_TYPES.join(',')}
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleFilesSelect(e.target.files)
                e.target.value = ''
              }
            }}
          />

          {selectedPhotos.length === 0 ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 ${
                isDragging
                  ? 'border-primary bg-primary/5 scale-[1.01]'
                  : 'border-border/80 bg-muted/20 hover:bg-muted/40 hover:border-foreground/20'
              }`}
            >
              <div className="size-14 rounded-2xl bg-primary/10 text-primary grid place-items-center mb-3.5 border border-primary/20">
                <Upload className="size-6" />
              </div>
              <p className="text-sm font-semibold text-foreground mb-1">
                Choose images or drag &amp; drop here
              </p>
              <p className="text-xs text-muted-foreground">
                Select 1 or up to 20 photos for a carousel post &middot; JPG, PNG, WEBP, GIF (max {MAX_SIZE_MB}MB each)
              </p>
            </div>
          ) : (
            /* Selected Multi-Photo Carousel Preview Grid */
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className="rounded-2xl border border-border bg-muted/20 p-3.5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">
                  {selectedPhotos.length} {selectedPhotos.length === 1 ? 'photo' : 'photos (carousel)'} selected
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-semibold hover:bg-muted cursor-pointer"
                  >
                    <Plus className="size-3.5" /> Add More
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      selectedPhotos.forEach((p) => URL.revokeObjectURL(p.previewUrl))
                      setSelectedPhotos([])
                    }}
                    className="text-xs text-destructive hover:underline font-medium cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {selectedPhotos.map((item, idx) => (
                  <div
                    key={item.previewUrl}
                    className="group relative aspect-square rounded-xl overflow-hidden bg-black border border-border"
                  >
                    <img
                      src={item.previewUrl}
                      alt={`Upload preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute left-1.5 top-1.5 rounded bg-primary px-1.5 py-0.5 text-[9px] font-bold text-primary-foreground">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removePhotoAt(idx)}
                      aria-label="Remove photo"
                      className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-black/80 text-white hover:bg-destructive cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                    {selectedPhotos.length > 1 && (
                      <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => movePhoto(idx, -1)}
                          aria-label="Move left"
                          className="grid size-6 place-items-center rounded-full bg-black/80 text-white disabled:opacity-30 cursor-pointer"
                        >
                          <ChevronLeft className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === selectedPhotos.length - 1}
                          onClick={() => movePhoto(idx, 1)}
                          aria-label="Move right"
                          className="grid size-6 place-items-center rounded-full bg-black/80 text-white disabled:opacity-30 cursor-pointer"
                        >
                          <ChevronRight className="size-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metadata Fields */}
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Title <span className="font-normal text-muted-foreground/60">(Optional)</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your photo a title..."
                className="h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Category <span className="font-normal text-muted-foreground/60">(Optional)</span>
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm font-medium outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
              >
                <option value="">Select a category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags Input (redefined from Description) */}
            <div ref={tagDropdownRef}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tags <span className="font-normal text-muted-foreground/60">(Optional)</span>
                </label>
                <span className="text-[11px] text-muted-foreground/70 hidden sm:inline">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono border border-border">Enter</kbd> to add tag
                </span>
              </div>

              {/* Tag Chips */}
              {tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                  {tags.map((tag) => (
                    <span
                      key={tag.slug}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-muted/60 pl-2.5 pr-1.5 py-1 text-xs font-medium text-foreground transition-all"
                    >
                      <span className="text-primary font-bold text-[11px]">#</span>
                      <span className="truncate max-w-[150px]">{tag.name}</span>
                      {tag.isNew && (
                        <span className="rounded px-1 py-0.2 bg-amber-500/15 text-amber-400 text-[9px] font-black uppercase tracking-wider border border-amber-500/30">
                          new
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => removeTag(tag.slug)}
                        className="size-4 rounded-full grid place-items-center text-muted-foreground hover:bg-muted hover:text-foreground transition ml-0.5"
                        title={`Remove tag ${tag.name}`}
                        aria-label={`Remove tag ${tag.name}`}
                      >
                        <X className="size-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Tag Input */}
              <div className="relative">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => handleTagInputChange(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    onFocus={() => {
                      if (tagInput.trim()) setShowSuggestions(true)
                    }}
                    placeholder={
                      tags.length === 0
                        ? "Type a tag and press Enter (e.g. blonde, bikini)..."
                        : "Type another tag and press Enter..."
                    }
                    className="h-10 w-full rounded-xl border border-input bg-background pl-3.5 pr-20 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
                    autoComplete="off"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="done"
                  />
                  <button
                    type="button"
                    onClick={() => addTag()}
                    disabled={!tagInput.trim()}
                    className="absolute right-1.5 h-7 px-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold transition disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1"
                    title="Add tag"
                  >
                    <Plus className="size-3" /> Add
                  </button>
                </div>

                {/* Autocomplete Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 z-20 max-h-48 overflow-y-auto rounded-xl border border-border bg-popover p-1 shadow-lg">
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => addTag(item.name)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition text-left"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="text-primary font-bold">#</span>
                          <span>{item.name}</span>
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                          Existing
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-[11px] text-muted-foreground mt-1.5">
                Existing tags will be matched automatically; new tags will be created upon upload.
              </p>
            </div>
          </div>

          {/* Progress bar when uploading */}
          {uploading && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Loader2 className="size-3.5 animate-spin" /> Uploading to gallery...
                </span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {onClose && (
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={uploading}
                className="h-10 rounded-xl"
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              disabled={selectedPhotos.length === 0 || uploading}
              className="h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-6 min-w-[140px]"
            >
              {uploading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="size-4 mr-1.5" />
                  {selectedPhotos.length > 1
                    ? `Upload ${selectedPhotos.length} Photos`
                    : 'Upload Image'}
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

export function UserUploadModal({
  categories,
  initialTags,
  open,
  onClose,
}: {
  categories: UploadCategory[]
  initialTags?: UploadTag[]
  open: boolean
  onClose: () => void
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 text-primary grid place-items-center">
              <Upload className="size-4" />
            </div>
            <div>
              <h2 id="upload-modal-title" className="text-base font-bold tracking-tight">
                Upload Image
              </h2>
              <p className="text-xs text-muted-foreground">
                Share high-resolution adult photos with the community.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition"
            aria-label="Close upload modal"
          >
            <X className="size-4" />
          </button>
        </div>

        <UserUploadForm categories={categories} initialTags={initialTags} onClose={onClose} />
      </div>
    </div>
  )
}
