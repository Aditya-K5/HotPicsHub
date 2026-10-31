'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, User, Trash2, Database, Crop, Sparkles } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import { offlineSaveModel } from '@/lib/offline/actions'
import { toast } from 'sonner'
import { ThumbnailCropModal } from '@/components/thumbnail-crop-modal'
// Slug generator
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export type ModelFormData = {
  id?: string
  name: string
  slug: string
  description: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url?: string | null
  thumbnail_public_id?: string | null
}

interface ModelFormProps {
  initial?: ModelFormData
  onClose: () => void
  onSaved: (model: ModelFormData & { id: string; thumbnail_url: string | null }) => void
}

export function ModelForm({ initial, onClose, onSaved }: ModelFormProps) {
  const isEdit = !!initial?.id
  const [name, setName] = useState(initial?.name || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [description, setDescription] = useState(initial?.description || DEFAULT_ABOUT_TEMPLATE)
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title || '')
  const [seoDescription, setSeoDescription] = useState(initial?.seo_description || '')
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initial?.thumbnail_url || null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)
  const [cropSource, setCropSource] = useState<File | string | null>(null)
  const [showCropModal, setShowCropModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [fetchingIafd, setFetchingIafd] = useState(false)
  const [error, setError] = useState('')
  const [slugEdited, setSlugEdited] = useState(isEdit)
  const nameRef = useRef<HTMLInputElement>(null)

  async function handleFetchFromIafd() {
    const q = name.trim()
    if (!q) {
      toast.error('Please enter a pornstar name first.')
      return
    }

    setFetchingIafd(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/models/iafd?query=${encodeURIComponent(q)}`)
      const json = await res.json()

      if (!res.ok || !json.success || !json.data) {
        toast.error(json.error || `No IAFD record found for "${q}".`)
        return
      }

      const bio = json.data
      setDescription(bio.formattedDescription)

      // Suggest canonical name if different
      if (bio.name && name.toLowerCase() !== bio.name.toLowerCase()) {
        setName(bio.name)
        if (!slugEdited) setSlug(generateSlug(bio.name))
      }

      // Prefill thumbnail preview if none exists
      if (!thumbnailPreview && !thumbnailFile && bio.headshotUrl) {
        setThumbnailPreview(bio.headshotUrl)
      }

      toast.success(`Loaded bio details for ${bio.name} from IAFD!`)
    } catch {
      toast.error('Network error while querying IAFD.')
    } finally {
      setFetchingIafd(false)
    }
  }

  // Auto-generate slug from name if not manually edited
  useEffect(() => {
    if (!slugEdited) {
      setSlug(generateSlug(name))
    }
  }, [name, slugEdited])

  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 50)
  }, [])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [saving, onClose])

  useEffect(() => {
    if (!thumbnailFile) return
    const url = URL.createObjectURL(thumbnailFile)
    setThumbnailPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [thumbnailFile])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return }
    if (file.size > 10 * 1024 * 1024) { setError('Max 10MB file size.'); return }
    setError('')
    // Launch crop & zoom editor directly on selected file
    setCropSource(file)
    setShowCropModal(true)
    e.target.value = ''
  }

  function handleCropComplete(croppedFile: File, previewUrl: string) {
    setThumbnailFile(croppedFile)
    setThumbnailPreview(previewUrl)
    setRemoveThumbnail(false)
    setShowCropModal(false)
    setCropSource(null)
    toast.success('Thumbnail cropped and framed!')
  }

  function handleOpenCrop() {
    if (thumbnailFile) {
      setCropSource(thumbnailFile)
      setShowCropModal(true)
    } else if (currentThumbnail) {
      setCropSource(currentThumbnail)
      setShowCropModal(true)
    }
  }

  function handleRemoveThumbnail() {
    setThumbnailFile(null)
    setThumbnailPreview(null)
    setRemoveThumbnail(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedSlug = slug.trim()
    if (!trimmedName) { setError('Name is required.'); return }
    if (!trimmedSlug) { setError('Slug is required.'); return }

    setSaving(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('name', trimmedName)
      formData.append('slug', trimmedSlug)
      formData.append('description', description.trim())
      formData.append('seo_title', seoTitle.trim())
      formData.append('seo_description', seoDescription.trim())
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile)
      if (removeThumbnail) formData.append('removeThumbnail', 'true')

      const res = await offlineSaveModel({
        id: isEdit ? initial!.id : undefined,
        name: trimmedName,
        slug: trimmedSlug,
        description: description.trim(),
        seo_title: seoTitle.trim(),
        seo_description: seoDescription.trim(),
        thumbnailFile,
        removeThumbnail,
      })

      if (res.error) {
        setError(res.error)
        setSaving(false)
        return
      }

      if (res.offline) {
        toast.info('Pornstar saved offline — will sync when online')
      }

      onSaved({
        ...res.model,
        thumbnail_url: res.model.thumbnail_url || null,
      })
    } catch {
      setError('Network error. Please try again.')
      setSaving(false)
    }
  }

  const currentThumbnail = !removeThumbnail ? (thumbnailPreview || initial?.thumbnail_url) : null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="model-form-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => !saving && onClose()}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-lg overflow-y-auto max-h-[90dvh] rounded-2xl border border-border bg-card p-5 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="model-form-title" className="text-lg font-semibold">
              {isEdit ? 'Edit Pornstar' : 'Create Pornstar'}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {isEdit ? 'Update pornstar information.' : 'Create a new pornstar for the gallery.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Pornstar Name</span>
              <button
                type="button"
                onClick={handleFetchFromIafd}
                disabled={fetchingIafd || !name.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-400 hover:bg-purple-500/20 transition disabled:opacity-40"
                title="Fetch bio, body measurements, birthday, aliases and stats from www.iafd.com"
              >
                {fetchingIafd ? (
                  <Loader2 className="size-3 animate-spin" />
                ) : (
                  <Database className="size-3 text-purple-400" />
                )}
                <span>Autofill from IAFD</span>
              </button>
            </div>
            <input
              ref={nameRef}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Angela White or Dylan Vox"
              required
              className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </label>

          {/* Slug */}
          <label className="flex flex-col gap-2 text-sm">
            <span>
              Slug{' '}
              <span className="text-muted-foreground font-normal">(URL-friendly identifier)</span>
            </span>
            <input
              value={slug}
              onChange={e => { setSlug(e.target.value); setSlugEdited(true) }}
              placeholder="gal-gadot"
              required
              className="h-11 rounded-xl border border-input bg-background px-3 font-mono text-xs outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </label>

          {/* Thumbnail */}
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span>
                Thumbnail{' '}
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <span className="text-[11px] text-pink-400 font-mono">
                3:4 Portrait &amp; 1:1 Square
              </span>
            </div>

            {currentThumbnail ? (
              <div className="flex items-start gap-4 p-3 rounded-xl border border-border/80 bg-muted/20">
                {/* 3:4 Portrait Preview Frame matching Directory Cards */}
                <div className="relative w-20 aspect-[3/4] rounded-xl overflow-hidden border border-border bg-muted shrink-0 shadow-sm group">
                  <img
                    src={currentThumbnail}
                    alt="Thumbnail preview"
                    className="size-full object-cover object-top"
                  />
                  <div className="absolute top-1 left-1 bg-black/75 px-1 py-0.5 rounded text-[8px] font-mono font-bold text-white">
                    3:4
                  </div>
                </div>

                <div className="flex flex-col gap-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleOpenCrop}
                      className="flex items-center gap-1.5 rounded-lg border border-pink-500/40 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 font-semibold px-2.5 py-1.5 text-xs transition shadow-sm"
                      title="Adjust framing, zoom in/out, or rotate"
                    >
                      <Crop className="size-3.5" />
                      Crop &amp; Zoom
                    </button>

                    <label className="cursor-pointer rounded-lg border border-input bg-background hover:bg-muted px-2.5 py-1.5 text-xs font-medium text-center transition">
                      <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                      Replace
                    </label>

                    <button
                      type="button"
                      onClick={handleRemoveThumbnail}
                      className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-destructive hover:bg-destructive/10 transition"
                      title="Remove thumbnail"
                    >
                      <Trash2 className="size-3" />
                      Remove
                    </button>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Framed for directory cards &amp; profile headshots. Click{' '}
                    <strong className="text-foreground">Crop &amp; Zoom</strong> to adjust framing anytime.
                  </p>
                </div>
              </div>
            ) : (
              <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4 transition hover:border-pink-500/40 hover:bg-pink-500/5">
                <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                <span className="grid size-14 place-items-center rounded-xl bg-background border border-border group-hover:border-pink-500/30 group-hover:bg-pink-500/10 transition shrink-0">
                  <UploadCloud className="size-6 text-muted-foreground group-hover:text-pink-500 transition" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold group-hover:text-pink-400 transition">
                      Upload thumbnail
                    </p>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-pink-500/10 text-pink-400 border border-pink-500/20">
                      <Crop className="size-2.5" /> Crop &amp; Zoom
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Click or drag photo • Opens interactive Crop &amp; Zoom editor (3:4 &amp; 1:1)
                  </p>
                </div>
              </label>
            )}
          </div>

          {/* Description */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span>
                Biography / Information / About{' '}
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFetchFromIafd}
                  disabled={fetchingIafd || !name.trim()}
                  className="inline-flex items-center gap-1 text-[11px] text-purple-400 hover:text-purple-300 font-medium transition disabled:opacity-40"
                >
                  <Database className="size-2.5" />
                  IAFD Bio
                </button>
                <span className="text-border">•</span>
                <button
                  type="button"
                  onClick={() => setDescription(DEFAULT_ABOUT_TEMPLATE)}
                  className="text-[11px] text-amber-500 hover:text-amber-400 font-medium transition"
                >
                  Insert Template
                </button>
              </div>
            </div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={`Aliases:\nGender: Female\nCountry of birth: United States\nEthnicity: White\nNationality: American\nBirthday: 2000-01-09\nHeight: 158 cm (5 feet 2 inches)\nWeight: 51 kg (112 lbs)\nHair color: Blonde\nTattoos: Yes\nBreast size: 34DD-24-34\nBreast type: Fake Tits`}
              rows={8}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[140px] font-mono text-xs sm:text-sm"
            />
            <p className="text-[11px] text-muted-foreground">
              Physical attributes (Height, Weight, Breast size, Birthday, Country of birth, Aliases, etc.) display in the verified &ldquo;About&rdquo; card and power Google SEO rich snippets.
            </p>
          </label>

          {/* Custom Unique SEO Title */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                Unique SEO Title
                <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold text-primary">SEO</span>
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <span className={`text-[11px] ${seoTitle.length > 65 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                {seoTitle.length}/60 chars
              </span>
            </div>
            <input
              value={seoTitle}
              onChange={e => setSeoTitle(e.target.value)}
              placeholder={`e.g. ${name || 'Model'} - Naked Photos & Hot XXX Galleries`}
              className="h-11 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
            <p className="text-[11px] text-muted-foreground">
              Overrides default browser title &amp; Google search headline. Leave empty to use auto-generated template.
            </p>
          </label>

          {/* Custom Unique SEO Meta Description */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium">
                Unique Meta Description
                <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold text-primary">SEO</span>
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <span className={`text-[11px] ${seoDescription.length > 160 ? 'text-amber-500 font-medium' : 'text-muted-foreground'}`}>
                {seoDescription.length}/160 chars
              </span>
            </div>
            <textarea
              value={seoDescription}
              onChange={e => setSeoDescription(e.target.value)}
              placeholder={`e.g. View high-resolution nude photos, leaked sex pics, and verified galleries of ${name || 'this model'} on HotPicsHub.`}
              rows={3}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[75px]"
            />
            <p className="text-[11px] text-muted-foreground">
              Shown in Google search result snippets &amp; social media share previews.
            </p>
          </label>

          {error && (
            <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex gap-2 justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-10 rounded-xl border border-input px-4 text-sm transition hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !name.trim() || !slug.trim()}
              className="flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:bg-primary/80 disabled:opacity-50"
            >
              {saving ? (
                <><Loader2 className="size-4 animate-spin" /> Saving...</>
              ) : isEdit ? (
                'Save changes'
              ) : (
                'Create Model'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Interactive Crop & Zoom Modal */}
      {showCropModal && cropSource && (
        <ThumbnailCropModal
          imageSource={cropSource}
          pornstarName={name.trim() || 'Pornstar'}
          initialAspect="3:4"
          onClose={() => {
            // If user cancels a fresh upload, keep the file if they had no thumbnail yet
            if (cropSource instanceof File && !thumbnailPreview && !initial?.thumbnail_url) {
              setThumbnailFile(cropSource)
              setRemoveThumbnail(false)
            }
            setShowCropModal(false)
            setCropSource(null)
          }}
          onCropComplete={handleCropComplete}
        />
      )}
    </div>
  )
}
