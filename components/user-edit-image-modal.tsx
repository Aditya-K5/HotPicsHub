'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { X, Loader2, Sparkles, Plus, Image as ImageIcon, Check, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { updateUserImage, type UserUploadItem } from '@/lib/actions/profile-actions'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

export type EditableImage = {
  id: string
  title: string
  description?: string | null
  image_url: string
  category_id?: string | null
  category?: { id: string; name: string; slug?: string } | null
  tags?: Array<{ id: string; name: string; slug: string }>
}

export type CategoryOption = {
  id: string
  name: string
  slug?: string
}

export type TagOption = {
  id: string
  name: string
  slug: string
}

export type TagChip = {
  id: string
  name: string
  slug: string
  isNew?: boolean
}

interface UserEditImageModalProps {
  image: EditableImage | null
  categories?: CategoryOption[]
  initialTags?: TagOption[]
  open: boolean
  onClose: () => void
  onSuccess?: (updated: EditableImage) => void
}

export function UserEditImageModal({
  image,
  categories = [],
  initialTags = [],
  open,
  onClose,
  onSuccess,
}: UserEditImageModalProps) {
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState<TagChip[]>([])
  const [tagInput, setTagInput] = useState('')
  const [existingTags, setExistingTags] = useState<TagOption[]>(initialTags)
  const [suggestions, setSuggestions] = useState<TagOption[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const tagDropdownRef = useRef<HTMLDivElement>(null)

  // Initialize or reset form when image prop changes
  useEffect(() => {
    if (!image) return

    setTitle(image.title === 'Untitled' ? '' : image.title || '')
    setCategoryId(image.category_id || image.category?.id || '')
    setDescription(image.description || '')

    const initialTagChips: TagChip[] = (image.tags || []).map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
    }))
    setTags(initialTagChips)
    setTagInput('')
    setError(null)
  }, [image])

  // Lazy-load existing tags if not provided
  useEffect(() => {
    if (initialTags.length > 0) {
      setExistingTags(initialTags)
      return
    }
    if (!open) return

    async function loadTags() {
      try {
        const supabase = createClient()
        const { data } = await supabase.from('tags').select('id, name, slug').order('name')
        if (data) setExistingTags(data)
      } catch {}
    }
    loadTags()
  }, [initialTags, open])

  // Close tag suggestions on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (tagDropdownRef.current && !tagDropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle ESC key to close modal
  useEffect(() => {
    if (!open) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !showSuggestions) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, showSuggestions, onClose])

  const addTag = useCallback((tagNameOrSlug?: string) => {
    const raw = (tagNameOrSlug ?? tagInput).trim()
    if (!raw) return

    const clean = raw.replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, ' ')
    if (!clean) return

    const slug = clean.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    if (!slug) return

    if (tags.some((t) => t.slug === slug || t.name.toLowerCase() === clean)) {
      setTagInput('')
      setShowSuggestions(false)
      return
    }

    const matched = existingTags.find(
      (t) => t.slug === slug || t.name.toLowerCase() === clean
    )

    const newTag: TagChip = {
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!image) return

    setSaving(true)
    setError(null)

    try {
      const res = await updateUserImage(image.id, {
        title: title.trim() || 'Untitled',
        description: description.trim() || null,
        categoryId: categoryId || null,
        tags: tags.map((t) => t.name),
      })

      if (res.error) {
        setError(res.error)
        toast.error(res.error)
        setSaving(false)
        return
      }

      toast.success('Photo details updated successfully!')

      const updatedCategory = categories.find((c) => c.id === categoryId) || null

      const updatedImage: EditableImage = {
        ...image,
        title: title.trim() || 'Untitled',
        description: description.trim() || null,
        category_id: categoryId || null,
        category: updatedCategory ? { id: updatedCategory.id, name: updatedCategory.name, slug: updatedCategory.slug } : null,
        tags: tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
      }

      onSuccess?.(updatedImage)
      router.refresh()
      onClose()
    } catch (err: any) {
      setError(err?.message || 'Failed to update photo')
      toast.error('An error occurred while saving')
    } finally {
      setSaving(false)
    }
  }

  if (!open || !image) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose()
      }}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl border border-border bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-photo-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-3.5 bg-muted/30 shrink-0">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary/10 text-primary grid place-items-center">
              <Pencil className="size-4" />
            </div>
            <div>
              <h2 id="edit-photo-modal-title" className="text-sm sm:text-base font-bold text-foreground">
                Edit Photo Details
              </h2>
              <p className="text-[11px] text-muted-foreground">
                Update the title, category, tags, or description
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition disabled:opacity-50"
            aria-label="Close edit modal"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
          {error && (
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium">
              {error}
            </div>
          )}

          {/* Photo Thumbnail Preview */}
          <div className="flex items-center gap-3.5 p-2.5 rounded-xl bg-muted/40 border border-border/60">
            <div className="relative size-16 shrink-0 rounded-lg overflow-hidden bg-black border border-border">
              <img
                src={image.image_url}
                alt={image.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-foreground truncate">
                {title || image.title || 'Untitled Photo'}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Photo ID: <span className="font-mono">{image.id.slice(0, 8)}</span>
              </p>
            </div>
          </div>

          {/* Title Field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a descriptive title for your photo..."
              className="h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
              maxLength={120}
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="h-10 w-full rounded-xl border border-input bg-background px-3.5 text-sm font-medium outline-none focus:ring-4 focus:ring-ring/10 transition cursor-pointer"
            >
              <option value="">Uncategorized (No category)</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Interactive Tags Section */}
          <div ref={tagDropdownRef}>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Tags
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
                      ? 'Type a tag and press Enter (e.g. bikini, solo)...'
                      : 'Type another tag and press Enter...'
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background pl-3.5 pr-20 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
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
                <div className="absolute top-full left-0 right-0 mt-1.5 z-20 max-h-44 overflow-y-auto rounded-xl border border-border bg-popover p-1 shadow-lg">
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
          </div>

          {/* Description Textarea */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Description <span className="font-normal text-muted-foreground/60">(Optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Add details, caption, or context about this photo..."
              className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:ring-4 focus:ring-ring/10 transition resize-none"
              maxLength={500}
            />
          </div>

          {/* Modal Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving}
              className="h-10 rounded-xl px-5"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="h-10 rounded-xl bg-primary text-primary-foreground font-semibold px-6 min-w-[130px]"
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" /> Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
