'use client'

import { useState, useEffect, useRef } from 'react'
import { useOffline } from '@/components/providers/offline-provider'
import { ArrowLeft, ArrowRight, CheckCircle2, ImagePlus, Loader2, Plus, Star, UploadCloud, WifiOff, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { uploadImage } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import { optimizeImageFilesForUpload } from '@/lib/utils/image-optimize'

type Category = { id: string; name: string }
type Tag = TagItem

const MAX_FILE_SIZE_MB = 15
const MAX_CAROUSEL_PHOTOS = 20

export function CloudinaryUploader({ categories = [], allTags = [] }: { categories?: Category[], allTags?: Tag[] }) {
  const { isOnline } = useOffline()
  const [files, setFiles] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [title, setTitle] = useState('')
  const [altText, setAltText] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error'>('success')
  const [uploading, setUploading] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelOption | null>(null)
  const [selectedCelebrity, setSelectedCelebrity] = useState<CelebrityOption | null>(null)
  const [selectedCreator, setSelectedCreator] = useState<CreatorOption | null>(null)

  // Tag state (selection handled by the shared TagCombobox)
  const [tagPool, setTagPool] = useState<Tag[]>(allTags)
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])

  // Manage the object URL lifecycle to avoid memory leaks
  useEffect(() => {
    if (files.length === 0) {
      setPreviewUrls([])
      return
    }
    const urls = files.map((file) => URL.createObjectURL(file))
    setPreviewUrls(urls)
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [files])

  function appendFiles(incomingList: File[]) {
    if (incomingList.length === 0) return
    const valid: File[] = []
    for (const file of incomingList) {
      if (!file.type.startsWith('image/')) {
        setStatus('Only image files are allowed.')
        setStatusType('error')
        continue
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setStatus(`"${file.name}" exceeds ${MAX_FILE_SIZE_MB}MB limit.`)
        setStatusType('error')
        continue
      }
      valid.push(file)
    }
    if (valid.length === 0) return

    setStatus('')
    setFiles((prev) => {
      const seen = new Set(prev.map((f) => `${f.name}:${f.size}`))
      const merged = [...prev]
      for (const file of valid) {
        const key = `${file.name}:${file.size}`
        if (seen.has(key)) continue
        if (merged.length >= MAX_CAROUSEL_PHOTOS) {
          setStatus(`Maximum ${MAX_CAROUSEL_PHOTOS} photos allowed per carousel post.`)
          setStatusType('error')
          break
        }
        seen.add(key)
        merged.push(file)
      }
      return merged
    })
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    appendFiles(Array.from(event.target.files || []))
    event.target.value = ''
  }

  function removeFileAt(index: number) {
    setFiles((prev) => prev.filter((_, idx) => idx !== index))
  }

  function moveFile(fromIndex: number, toIndex: number) {
    setFiles((prev) => {
      if (toIndex < 0 || toIndex >= prev.length) return prev
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (files.length === 0) {
      setStatus('Choose at least one image first.')
      setStatusType('error')
      return
    }
    if (!categoryId) {
      setStatus('Please select a category.')
      setStatusType('error')
      return
    }

    setUploading(true)
    setStatus('')

    try {
      const optimizedFiles = await optimizeImageFilesForUpload(files)
      const form = new FormData()
      optimizedFiles.forEach((file) => {
        form.append('files', file)
      })
      form.append('title', title.trim())
      form.append('altText', altText.trim())
      form.append('categoryId', categoryId)
      form.append('isPublished', isPublished.toString())
      if (selectedModel) form.append('modelId', selectedModel.id)
      if (selectedCelebrity) form.append('celebrityId', selectedCelebrity.id)
      if (selectedCreator) form.append('creatorId', selectedCreator.id)

      selectedTags.forEach(tag => {
        form.append('tags', tag.id)
      })

      const result = await uploadImage(form)

      setUploading(false)
      if (result.error) {
        setStatus(result.error)
        setStatusType('error')
        return
      }

      setStatus(
        optimizedFiles.length > 1
          ? `Uploaded carousel with ${optimizedFiles.length} photos successfully.`
          : 'Uploaded successfully.'
      )
      setStatusType('success')
      setFiles([])
      setTitle('')
      setAltText('')
      setSelectedTags([])
      setSelectedModel(null)
      setSelectedCelebrity(null)
      setSelectedCreator(null)
      setCategoryId('')
    } catch (err: any) {
      setUploading(false)
      setStatus(err?.message || 'Upload failed')
      setStatusType('error')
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
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Single Photo Ingest</h1>
            <p className="mt-1 text-sm text-muted-foreground">Direct high-resolution media ingest to Cloudinary CDN with immediate categorization.</p>
          </div>
          <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-border bg-card p-6">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={handleFileChange}
              />

              {files.length === 0 ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      fileInputRef.current?.click()
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                    appendFiles(Array.from(e.dataTransfer.files || []))
                  }}
                  className={`group flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition ${
                    isDragging
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-muted/30 hover:border-foreground/40 hover:bg-muted/60'
                  }`}
                >
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-background">
                    <UploadCloud className="size-5" />
                  </span>
                  <p className="font-medium">Drop images here or click to select</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Select 1 photo or up to {MAX_CAROUSEL_PHOTOS} for a carousel · up to {MAX_FILE_SIZE_MB}MB each
                  </p>
                </div>
              ) : (
                <div
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    setIsDragging(false)
                    appendFiles(Array.from(e.dataTransfer.files || []))
                  }}
                  className={`rounded-2xl border p-4 transition ${
                    isDragging ? 'border-primary bg-primary/5' : 'border-border bg-muted/20'
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">{files.length}</span> / {MAX_CAROUSEL_PHOTOS} photo{files.length === 1 ? '' : 's'} selected · Slide 1 is cover
                    </div>
                    <div className="flex items-center gap-2">
                      {files.length < MAX_CAROUSEL_PHOTOS && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={uploading}
                          className="h-8 rounded-lg text-xs"
                        >
                          <Plus className="mr-1 size-3.5" /> Add More
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setFiles([])}
                        disabled={uploading}
                        className="h-8 rounded-lg text-xs text-muted-foreground"
                      >
                        Clear
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {files.map((file, idx) => (
                      <div
                        key={`${file.name}-${file.size}-${idx}`}
                        className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-black/40"
                      >
                        {previewUrls[idx] && (
                          <img
                            src={previewUrls[idx]}
                            alt={file.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                        <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent p-1.5">
                          <span className="rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {idx === 0 ? 'Cover' : `#${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFileAt(idx)}
                            disabled={uploading}
                            aria-label={`Remove ${file.name}`}
                            className="grid size-6 place-items-center rounded-full bg-black/70 text-white/90 hover:bg-red-600 transition"
                          >
                            <X className="size-3.5" />
                          </button>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="flex items-center gap-1">
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={() => moveFile(idx, idx - 1)}
                                disabled={uploading}
                                title="Move left"
                                className="grid size-6 place-items-center rounded bg-black/70 text-white hover:bg-black"
                              >
                                <ArrowLeft className="size-3" />
                              </button>
                            )}
                            {idx < files.length - 1 && (
                              <button
                                type="button"
                                onClick={() => moveFile(idx, idx + 1)}
                                disabled={uploading}
                                title="Move right"
                                className="grid size-6 place-items-center rounded bg-black/70 text-white hover:bg-black"
                              >
                                <ArrowRight className="size-3" />
                              </button>
                            )}
                          </div>
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => moveFile(idx, 0)}
                              disabled={uploading}
                              title="Set as Cover"
                              className="inline-flex h-6 items-center gap-1 rounded bg-black/70 px-1.5 text-[10px] font-medium text-white hover:bg-primary"
                            >
                              <Star className="size-2.5" /> Cover
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2 text-sm">
                  <span>Title <span className="text-muted-foreground font-normal">(Optional)</span></span>
                  <input value={title} onChange={(event) => setTitle(event.target.value)} className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10" placeholder="A quiet place" />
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
                    value={altText}
                    onChange={(event) => setAltText(event.target.value)}
                    className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 text-sm"
                    placeholder="e.g. Eva Elfie wearing black lingerie photoshoot"
                  />
                  <p className="text-xs text-muted-foreground">
                    Descriptive keywords for Google Image Search ranking and accessibility. Defaults to title &amp; model name if left blank.
                  </p>
                </label>


                <div className="space-y-5 rounded-2xl border border-border bg-muted/20 p-5">
                  <h2 className="font-semibold text-base">Add Metadata</h2>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Pornstar <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <ModelSelector
                      value={selectedModel}
                      onChange={setSelectedModel}
                      placeholder="Select pornstar"
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Celebrity <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <CelebritySelector
                      value={selectedCelebrity}
                      onChange={setSelectedCelebrity}
                      placeholder="Select celebrity"
                    />
                  </div>

                  <div className="flex flex-col gap-2 text-sm">
                    <span>Creator <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <CreatorSelector
                      value={selectedCreator}
                      onChange={setSelectedCreator}
                      placeholder="Select creator"
                    />
                  </div>

                  <label className="flex flex-col gap-2 text-sm">
                    <span>Category</span>
                    <select
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                      required
                    >
                      <option value="" disabled>Select category</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      {categories.length === 0 && <option value="" disabled>No categories yet — create one under “Categories & tags”</option>}
                    </select>
                  </label>

                  <div className="flex flex-col gap-2 text-sm">
                    <span id="upload-tags-label">Search Tags <span className="text-muted-foreground font-normal">(Private — used only for search, never shown to visitors)</span></span>
                    <TagCombobox
                      allTags={tagPool}
                      selected={selectedTags}
                      onChange={setSelectedTags}
                      onTagCreated={(tag) => {
                        if (!tagPool.some(t => t.id === tag.id)) {
                          setTagPool(prev => [...prev, tag])
                        }
                      }}
                      inputId="upload-tags-input"
                      placeholder="Add search tag..."
                    />
                  </div>

                </div>

                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="rounded border-input text-primary focus:ring-primary"
                  />
                  Publish immediately
                </label>

                {status && (
                  <p role="status" className={`flex items-center gap-2 rounded-xl p-3 text-sm ${statusType === 'success' ? 'bg-green-500/10 text-green-600 dark:text-green-400' : 'bg-destructive/10 text-destructive'}`}>
                    {statusType === 'success' ? <CheckCircle2 className="size-4" /> : null}
                    {status}
                  </p>
                )}

                <Button type="submit" disabled={uploading || files.length === 0 || !isOnline} className="h-11 rounded-xl">
                  {uploading ? (
                    <><Loader2 className="mr-2 size-4 animate-spin" /> Optimizing &amp; Uploading...</>
                  ) : (
                    <><ImagePlus className="mr-2 size-4" /> {files.length > 1 ? `Upload ${files.length} Photos Carousel` : 'Upload Image'}</>
                  )}
                </Button>
              </div>
            </div>
          </form>
          </div>
        </main>
      </div>
    </div>
  )
}