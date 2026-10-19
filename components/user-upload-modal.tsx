'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Upload, X, CheckCircle2, AlertCircle, Loader2, Image as ImageIcon, Sparkles } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'

import { toast } from 'sonner'

export type UploadCategory = {
  id: string
  name: string
  slug?: string
}

interface UserUploadModalProps {
  categories: UploadCategory[]
  open?: boolean
  onClose?: () => void
  isStandalone?: boolean
}

const MAX_SIZE_MB = 15
const MAX_BYTES = MAX_SIZE_MB * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']

export function UserUploadForm({
  categories,
  onClose,
  isStandalone = false,
}: UserUploadModalProps) {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')

  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [uploadedImage, setUploadedImage] = useState<{ id: string; image_url: string; title: string } | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((selectedFile: File) => {
    setError(null)

    if (!ACCEPTED_TYPES.includes(selectedFile.type)) {
      setError('Please select a JPG, PNG, WEBP, or GIF image.')
      return
    }

    if (selectedFile.size > MAX_BYTES) {
      setError(`File is too large. Maximum size is ${MAX_SIZE_MB}MB.`)
      return
    }

    setFile(selectedFile)
    const objectUrl = URL.createObjectURL(selectedFile)
    setPreviewUrl(objectUrl)

    // Suggest title from filename
    const cleanName = selectedFile.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim()
    setTitle(cleanName)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setIsDragging(false)
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0])
      }
    },
    [handleFileSelect]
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
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl(null)
    setTitle('')
    setCategoryId('')
    setDescription('')
    setProgress(0)
    setError(null)
    setUploadedImage(null)
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      setError('Please select an image.')
      return
    }

    setUploading(true)
    setProgress(5)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)
    formData.append('title', title.trim())
    if (categoryId) formData.append('categoryId', categoryId)
    if (description) formData.append('description', description.trim())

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
              setUploadedImage(data.image)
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
          <div className="size-16 rounded-full bg-emerald-500/10 text-emerald-400 grid place-items-center mb-4 border border-emerald-500/20">
            <CheckCircle2 className="size-8" />
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-2">Upload Complete!</h2>
          <p className="text-xs text-muted-foreground max-w-sm mb-6">
            Your image is now live in the gallery and added to your profile.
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
              className="flex-1 min-w-[140px] h-10 rounded-xl"
              onClick={resetForm}
            >
              Upload Another
            </Button>
            <Link
              href={`/photo/${uploadedImage.id}`}
              className={buttonVariants({
                variant: 'default',
                className: 'flex-1 min-w-[140px] h-10 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center',
              })}
            >
              View Photo
            </Link>
            <Link
              href="/profile"
              className={buttonVariants({
                variant: 'secondary',
                className: 'w-full h-10 rounded-xl font-semibold flex items-center justify-center',
              })}
            >
              Go to My Profile
            </Link>
          </div>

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

          {/* Drag & Drop Upload Box */}
          {!previewUrl ? (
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
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileSelect(e.target.files[0])
                  }
                }}
              />
              <div className="size-14 rounded-2xl bg-primary/10 text-primary grid place-items-center mb-3.5 border border-primary/20">
                <Upload className="size-6" />
              </div>
              <p className="text-sm font-semibold text-foreground mb-1">
                Choose an image or drag & drop here
              </p>
              <p className="text-xs text-muted-foreground">
                JPG, PNG, WEBP, GIF up to {MAX_SIZE_MB}MB
              </p>
            </div>
          ) : (
            /* Selected File Preview */
            <div className="relative rounded-2xl overflow-hidden border border-border bg-black/60 p-3 flex flex-col sm:flex-row items-center gap-4">
              <div className="relative size-32 shrink-0 rounded-xl overflow-hidden bg-muted border border-border">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 w-full">
                <p className="text-sm font-semibold text-foreground truncate">{file?.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {file ? (file.size / (1024 * 1024)).toFixed(2) + ' MB' : ''}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (previewUrl) URL.revokeObjectURL(previewUrl)
                    setFile(null)
                    setPreviewUrl(null)
                  }}
                  className="mt-3 text-xs text-destructive hover:underline font-medium inline-flex items-center gap-1"
                >
                  <X className="size-3" /> Change image
                </button>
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

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Description <span className="font-normal text-muted-foreground/60">(Optional)</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="Add any extra details or tags..."
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-none"
              />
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
              disabled={!file || uploading}
              className="h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-6 min-w-[120px]"
            >
              {uploading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="size-4 mr-1.5" />
                  Upload Image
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
  open,
  onClose,
}: {
  categories: UploadCategory[]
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

        <UserUploadForm categories={categories} onClose={onClose} />
      </div>
    </div>
  )
}
