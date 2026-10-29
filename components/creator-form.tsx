'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, Video, Trash2 } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import { offlineSaveCreator } from '@/lib/offline/actions'
import { toast } from 'sonner'

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export type CreatorFormData = {
  id?: string
  name: string
  slug: string
  description: string
  seo_title?: string | null
  seo_description?: string | null
  thumbnail_url?: string | null
  thumbnail_public_id?: string | null
}

interface CreatorFormProps {
  initial?: CreatorFormData
  onClose: () => void
  onSaved: (creator: CreatorFormData & { id: string; thumbnail_url: string | null }) => void
}

export function CreatorForm({ initial, onClose, onSaved }: CreatorFormProps) {
  const isEdit = !!initial?.id
  const [name, setName] = useState(initial?.name || '')
  const [slug, setSlug] = useState(initial?.slug || '')
  const [description, setDescription] = useState(initial?.description || DEFAULT_ABOUT_TEMPLATE)
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title || '')
  const [seoDescription, setSeoDescription] = useState(initial?.seo_description || '')
  const [isChannel, setIsChannel] = useState(
    (initial?.seo_description || '').toLowerCase().includes('[channel]') ||
    (initial?.description || '').toLowerCase().includes('official channel')
  )
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initial?.thumbnail_url || null)
  const [removeThumbnail, setRemoveThumbnail] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [slugEdited, setSlugEdited] = useState(isEdit)
  const nameRef = useRef<HTMLInputElement>(null)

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
    setThumbnailFile(file)
    setRemoveThumbnail(false)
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
      let finalSeoDesc = seoDescription.trim()
      if (isChannel && !finalSeoDesc.toLowerCase().includes('[channel]')) {
        finalSeoDesc = `[channel] ${finalSeoDesc}`.trim()
      } else if (!isChannel && finalSeoDesc.toLowerCase().includes('[channel]')) {
        finalSeoDesc = finalSeoDesc.replace(/\[channel\]\s*/gi, '').trim()
      }

      const formData = new FormData()
      formData.append('name', trimmedName)
      formData.append('slug', trimmedSlug)
      formData.append('description', description.trim())
      formData.append('seo_title', seoTitle.trim())
      formData.append('seo_description', finalSeoDesc)
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile)
      if (removeThumbnail) formData.append('removeThumbnail', 'true')

      const res = await offlineSaveCreator({
        id: isEdit ? initial!.id : undefined,
        name: trimmedName,
        slug: trimmedSlug,
        description: description.trim(),
        seo_title: seoTitle.trim(),
        seo_description: finalSeoDesc,
        thumbnailFile,
        removeThumbnail,
      })

      if (res.error) {
        setError(res.error)
        setSaving(false)
        return
      }

      if (res.offline) {
        toast.info('Creator saved offline — will sync when online')
      }

      onSaved({
        ...res.creator,
        thumbnail_url: res.creator.thumbnail_url || null,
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
      aria-labelledby="creator-form-title"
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
            <h2 id="creator-form-title" className="text-lg font-semibold">
              {isEdit ? 'Edit Creator' : 'Create Creator'}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {isEdit ? 'Update creator profile.' : 'Create a new creator profile for the gallery.'}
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
            <span>Creator Name</span>
            <input
              ref={nameRef}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Amouranth"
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
              onChange={e => {
                setSlugEdited(true)
                setSlug(e.target.value)
              }}
              placeholder="e.g. amouranth"
              required
              className="h-11 rounded-xl border border-input bg-background px-3 font-mono text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </label>

          {/* Thumbnail */}
          <div className="flex flex-col gap-2 text-sm">
            <span>
              Thumbnail Photo{' '}
              <span className="text-muted-foreground font-normal">(Square recommended)</span>
            </span>

            {currentThumbnail ? (
              <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/20 p-3">
                <img
                  src={currentThumbnail}
                  alt="Creator thumbnail"
                  className="size-16 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">
                    {thumbnailFile ? thumbnailFile.name : 'Current thumbnail'}
                  </p>
                  <label className="mt-1 inline-block cursor-pointer text-xs text-primary hover:underline">
                    Change photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveThumbnail}
                  aria-label="Remove thumbnail"
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ) : (
              <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-6 text-center transition hover:border-foreground/30 hover:bg-muted/40">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <span className="grid size-10 place-items-center rounded-xl bg-background shadow-xs">
                  <UploadCloud className="size-5 text-muted-foreground" />
                </span>
                <p className="mt-2 text-sm font-medium">Upload thumbnail photo</p>
                <p className="mt-0.5 text-xs text-muted-foreground">PNG, JPG, WEBP up to 10MB</p>
              </label>
            )}
          </div>

          {/* Bio / Description */}
          <label className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span>
                Biography / Information / About{' '}
                <span className="text-muted-foreground font-normal">(Optional)</span>
              </span>
              <button
                type="button"
                onClick={() => setDescription(DEFAULT_ABOUT_TEMPLATE)}
                className="text-[11px] text-pink-400 hover:text-pink-300 font-medium transition"
              >
                Insert Template
              </button>
            </div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={`Height: \nWeight: \nFigure Measurements:     (breast-waist-hips)\n\nBiography, platforms, tags, etc.`}
              rows={5}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[110px] font-mono text-xs sm:text-sm"
            />
            <p className="text-[11px] text-muted-foreground">
              Stats (Height, Weight, Figure Measurements) and biography text will show in the scrollable &ldquo;About&rdquo; card on the creator profile page.
            </p>
          </label>

          {/* Channel vs Creator Toggle */}
          <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
            <label className="flex items-start gap-3 cursor-pointer text-sm font-medium text-foreground select-none">
              <input
                type="checkbox"
                checked={isChannel}
                onChange={(e) => setIsChannel(e.target.checked)}
                className="mt-0.5 rounded border-input text-purple-600 focus:ring-purple-500 size-4 cursor-pointer"
              />
              <div>
                <span className="font-semibold text-foreground">Mark as Studio Channel</span>
                <p className="text-xs text-muted-foreground mt-0.5 font-normal">
                  Check this if this entry represents an adult production studio (e.g. Brazzers, Met-Art, BangBros) rather than an individual influencer. It will appear on <code>/channels</code> and enable featured porn star filtering.
                </p>
              </div>
            </label>
          </div>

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
              placeholder={`e.g. ${name || 'Creator'} - Leaked Photos & Sex Galleries`}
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
              placeholder={`e.g. View all high-resolution nude photos, leaked sex pics, and verified galleries of ${name || 'this creator'} on HotPicsHub.`}
              rows={3}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[75px]"
            />
            <p className="text-[11px] text-muted-foreground">
              Shown in Google search result snippets &amp; social media share previews.
            </p>
          </label>

          {/* Error message */}
          {error && (
            <p className="rounded-xl bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          {/* Submit */}
          <div className="mt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="h-11 rounded-xl border border-input px-5 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:bg-primary/80 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : isEdit ? (
                'Save Changes'
              ) : (
                'Create Creator'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
