'use client'

import { useState, useEffect, useRef } from 'react'
import { X, UploadCloud, Loader2, User, Crop } from 'lucide-react'
import { DEFAULT_ABOUT_TEMPLATE } from '@/lib/constants/admin-templates'
import type { ModelOption } from '@/components/model-selector'
import { ThumbnailCropModal } from '@/components/thumbnail-crop-modal'

interface AddModelModalProps {
  onClose: () => void
  onCreated: (model: ModelOption) => void
}

export function AddModelModal({ onClose, onCreated }: AddModelModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState(DEFAULT_ABOUT_TEMPLATE)
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null)
  const [cropSource, setCropSource] = useState<File | string | null>(null)
  const [showCropModal, setShowCropModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  // Focus name on open
  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 50)
  }, [])

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // Escape key closes
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [saving, onClose])

  // Preview URL lifecycle
  useEffect(() => {
    if (!thumbnailFile) { setThumbnailPreview(null); return }
    const url = URL.createObjectURL(thumbnailFile)
    setThumbnailPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [thumbnailFile])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File too large. Max 10MB.')
      return
    }
    setError('')
    setCropSource(file)
    setShowCropModal(true)
    e.target.value = ''
  }

  function handleCropComplete(croppedFile: File, previewUrl: string) {
    setThumbnailFile(croppedFile)
    setThumbnailPreview(previewUrl)
    setShowCropModal(false)
    setCropSource(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) { setError('Pornstar name is required.'); return }

    setSaving(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('name', trimmedName)
      formData.append('description', description.trim())
      if (thumbnailFile) formData.append('thumbnail', thumbnailFile)

      const res = await fetch('/api/admin/models', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to create pornstar.')
        setSaving(false)
        return
      }

      onCreated({
        id: data.model.id,
        name: data.model.name,
        slug: data.model.slug,
        thumbnail_url: data.model.thumbnail_url,
      })
    } catch {
      setError('Network error. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-model-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => !saving && onClose()}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="add-model-title" className="text-lg font-semibold">Add New Pornstar</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">Create a new pornstar for the gallery.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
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
              placeholder="Enter pornstar name"
              required
              className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 transition"
            />
          </label>

          {/* Thumbnail */}
          <div className="flex flex-col gap-2 text-sm">
            <span>
              Thumbnail{' '}
              <span className="text-muted-foreground font-normal">(Optional)</span>
            </span>

            {thumbnailPreview ? (
              <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/30 p-3">
                <img
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  className="size-16 rounded-lg object-cover shrink-0 border border-border"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {thumbnailFile ? thumbnailFile.name : 'Thumbnail'}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (thumbnailFile) {
                          setCropSource(thumbnailFile)
                          setShowCropModal(true)
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted transition"
                    >
                      <Crop className="size-3.5" /> Crop & Zoom
                    </button>
                    <label className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted transition cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      Replace
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setThumbnailFile(null)
                        setThumbnailPreview(null)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/10 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <label className="group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-border bg-muted/30 p-4 transition hover:border-foreground/30 hover:bg-muted/60">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <span className="grid size-16 place-items-center rounded-lg bg-background shrink-0">
                  <User className="size-7 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-sm font-medium">Upload thumbnail</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Interactive crop & zoom enabled (max 10MB)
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
              placeholder={`Height: \nWeight: \nFigure Measurements:     (breast-waist-hips)\n\nAbout / bio text...`}
              rows={5}
              className="rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-y min-h-[120px] font-mono text-xs sm:text-sm"
            />
          </label>

          {/* Error */}
          {error && (
            <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}

          {/* Actions */}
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
              disabled={saving || !name.trim()}
              className="flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:bg-primary/80 disabled:opacity-50"
            >
              {saving ? (
                <><Loader2 className="size-4 animate-spin" /> Creating...</>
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
            if (cropSource instanceof File && !thumbnailPreview) {
              setThumbnailFile(cropSource)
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
