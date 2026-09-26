'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, User, Trash2 } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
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
      const formData = new FormData()
      formData.append('name', trimmedName)
      formData.append('slug', trimmedSlug)
      formData.append('description', description.trim())
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile)
      if (removeThumbnail) formData.append('removeThumbnail', 'true')

      let res: Response
      if (isEdit) {
        res = await fetch(`/api/admin/models/${initial!.id}`, {
          method: 'PUT',
          body: formData,
        })
      } else {
        res = await fetch('/api/admin/models', {
          method: 'POST',
          body: formData,
        })
      }

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Failed to save pornstar.')
        setSaving(false)
        return
      }

      onSaved({
        ...data.model,
        thumbnail_url: data.model.thumbnail_url || null,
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
            <span>Pornstar Name</span>
            <input
              ref={nameRef}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Angela White"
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
            <span>
              Thumbnail{' '}
              <span className="text-muted-foreground font-normal">(Optional)</span>
            </span>

            {currentThumbnail ? (
              <div className="flex items-center gap-4">
                <img
                  src={currentThumbnail}
                  alt="Thumbnail preview"
                  className="size-20 rounded-xl object-cover border border-border shrink-0"
                />
                <div className="flex flex-col gap-2">
                  <label className="cursor-pointer rounded-lg border border-input bg-background px-3 py-2 text-xs text-center hover:bg-muted transition">
                    <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                    Replace thumbnail
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveThumbnail}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-destructive hover:bg-destructive/10 transition"
                  >
                    <Trash2 className="size-3" />
                    Remove thumbnail
                  </button>
                </div>
              </div>
            ) : (
              <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4 transition hover:border-foreground/30 hover:bg-muted/60">
                <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                <span className="grid size-14 place-items-center rounded-xl bg-background shrink-0">
                  <UploadCloud className="size-6 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-sm font-medium">Upload thumbnail</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Square image recommended, max 10MB</p>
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
              <button
                type="button"
                onClick={() => setDescription(DEFAULT_ABOUT_TEMPLATE)}
                className="text-[11px] text-amber-500 hover:text-amber-400 font-medium transition"
              >
                Insert Template
              </button>
            </div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={`Height: \nWeight: \nFigure Measurements:     (breast-waist-hips)\n\nAbout biography...`}
              rows={6}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[130px] font-mono text-xs sm:text-sm"
            />
            <p className="text-[11px] text-muted-foreground">
              Stats (Height, Weight, Figure Measurements) and biography text will show in the scrollable &ldquo;About&rdquo; card on the profile page and power Google SEO rich snippets.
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
    </div>
  )
}
