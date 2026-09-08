'use client'

import { useState, useMemo, useEffect } from 'react'
import { CheckCircle2, ImagePlus, Loader2, UploadCloud, X, Plus, Sparkles, Upload, Images, Tags } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { uploadImage } from '@/lib/actions/image-actions'
import { createTag } from '@/lib/actions/taxonomy-actions'

type Category = { id: string; name: string }
type Tag = { id: string; name: string }

const MAX_FILE_SIZE_MB = 15

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/tags', label: 'Categories & tags', icon: Tags },
]

function AdminSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} className={`rounded-xl px-3 py-2.5 transition ${link.href === '/admin/upload' ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'}`} href={link.href}>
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
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${link.href === '/admin/upload' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>
        ))}
      </nav>
    </div>
  )
}

export function CloudinaryUploader({ categories = [], allTags = [] }: { categories?: Category[], allTags?: Tag[] }) {
  const [files, setFiles] = useState<File[]>([])
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error'>('success')
  const [uploading, setUploading] = useState(false)
  const { resolvedTheme } = useTheme()

  // Tag state
  const [availableTags, setAvailableTags] = useState<Tag[]>(allTags)
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([])
  const [tagSearch, setTagSearch] = useState('')
  const [showTagDropdown, setShowTagDropdown] = useState(false)
  const [creatingTag, setCreatingTag] = useState(false)

  // Manage the object URL lifecycle to avoid memory leaks
  useEffect(() => {
    if (!files[0]) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(files[0])
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [files])

  // Filter tags based on search
  const filteredTags = useMemo(() => {
    if (!tagSearch.trim()) return availableTags.filter(t => !selectedTagIds.includes(t.id))
    const lowerSearch = tagSearch.toLowerCase().trim()
    return availableTags.filter(t =>
      t.name.toLowerCase().includes(lowerSearch) && !selectedTagIds.includes(t.id)
    )
  }, [tagSearch, availableTags, selectedTagIds])

  const exactMatch = availableTags.find(t => t.name.toLowerCase() === tagSearch.toLowerCase().trim())

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setStatus('Only image files are allowed.')
      setStatusType('error')
      event.target.value = ''
      return
    }
    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setStatus(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`)
      setStatusType('error')
      event.target.value = ''
      return
    }
    setStatus('')
    setFiles([file])
  }

  async function handleCreateTag() {
    if (!tagSearch.trim() || creatingTag) return
    setCreatingTag(true)
    const res = await createTag(tagSearch)
    setCreatingTag(false)
    if (res.error || !res.tag) {
      toast.error(res.error || 'Failed to create tag')
      return
    }
    // Add to available if not already there (backend dedupes by slug)
    if (!availableTags.find(t => t.id === res.tag.id)) {
      setAvailableTags(prev => [...prev, res.tag])
    }
    setSelectedTagIds(prev => [...prev, res.tag.id])
    setTagSearch('')
    setShowTagDropdown(false)
  }

  function selectTag(id: string) {
    if (!selectedTagIds.includes(id)) {
      setSelectedTagIds(prev => [...prev, id])
    }
    setTagSearch('')
  }

  function removeTag(id: string) {
    setSelectedTagIds(prev => prev.filter(tId => tId !== id))
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!files[0]) {
      setStatus('Choose an image first.')
      setStatusType('error')
      return
    }
    if (!categoryId) {
      setStatus('Please select a category.')
      setStatusType('error')
      return
    }
    if (!title.trim()) {
      setStatus('Please add a title.')
      setStatusType('error')
      return
    }

    setUploading(true)
    setStatus('')

    const form = new FormData()
    form.append('file', files[0])
    form.append('title', title.trim())
    form.append('description', description)
    form.append('categoryId', categoryId)
    form.append('isPublished', isPublished.toString())

    selectedTagIds.forEach(tagId => {
      form.append('tags', tagId)
    })

    const result = await uploadImage(form)

    setUploading(false)
    if (result.error) {
      setStatus(result.error)
      setStatusType('error')
      return
    }

    setStatus('Uploaded successfully.')
    setStatusType('success')
    setFiles([])
    setTitle('')
    setDescription('')
    setSelectedTagIds([])
    setCategoryId('')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster theme={(resolvedTheme as any) || 'system'} />
      <AdminMobileNav />
      <div className="mx-auto flex max-w-7xl">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold tracking-tight">Upload a new image</h1>
            <p className="mt-2 text-sm text-muted-foreground">Cloudinary delivery — images appear in the gallery once published.</p>
          </div>
          <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-3xl border border-border bg-card p-6">
              <label className="group flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center transition hover:border-foreground/40 hover:bg-muted/60">
                <input type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                {previewUrl ? (
                  <>
                    <img src={previewUrl} alt="Selected upload preview" className="mb-4 max-h-44 max-w-full rounded-xl object-contain" />
                    <p className="max-w-full truncate text-sm font-medium">{files[0]?.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Click to replace</p>
                  </>
                ) : (
                  <>
                    <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-background">
                      <UploadCloud className="size-5" />
                    </span>
                    <p className="font-medium">Drop an image here</p>
                    <p className="mt-1 text-sm text-muted-foreground">or click to browse, up to {MAX_FILE_SIZE_MB}MB</p>
                  </>
                )}
              </label>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex flex-col gap-6">
                <label className="flex flex-col gap-2 text-sm">
                  <span>Title</span>
                  <input required value={title} onChange={(event) => setTitle(event.target.value)} className="h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10" placeholder="A quiet place" />
                </label>

                <div className="space-y-5 rounded-2xl border border-border bg-muted/20 p-5">
                  <h2 className="font-semibold text-base">Add Metadata</h2>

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
                    <span>Tags</span>
                    <div className="relative">
                      <input
                        value={tagSearch}
                        onChange={e => { setTagSearch(e.target.value); setShowTagDropdown(true); }}
                        onFocus={() => setShowTagDropdown(true)}
                        onBlur={() => setTimeout(() => setShowTagDropdown(false), 200)}
                        className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10"
                        placeholder="Search or add tags..."
                      />
                      {showTagDropdown && (tagSearch || filteredTags.length > 0) && (
                        <div className="absolute top-full left-0 z-10 mt-1 w-full overflow-hidden rounded-xl border border-border bg-popover shadow-md">
                          <div className="max-h-60 overflow-y-auto p-1">
                            {filteredTags.map(tag => (
                              <button
                                key={tag.id}
                                type="button"
                                onClick={() => selectTag(tag.id)}
                                className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                              >
                                {tag.name}
                              </button>
                            ))}
                            {tagSearch.trim() && !exactMatch && (
                              <button
                                type="button"
                                onClick={handleCreateTag}
                                disabled={creatingTag}
                                className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-primary hover:bg-primary/10 flex items-center gap-2"
                              >
                                {creatingTag ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
                                Create '{tagSearch.trim()}'
                              </button>
                            )}
                            {filteredTags.length === 0 && (!tagSearch.trim() || exactMatch) && (
                              <div className="px-3 py-2 text-sm text-muted-foreground">No matching tags found.</div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Selected Tags Chips */}
                    {selectedTagIds.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedTagIds.map(id => {
                          const tag = availableTags.find(t => t.id === id)
                          if (!tag) return null
                          return (
                            <span key={id} className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 pl-3 pr-1 py-1 text-xs font-medium text-primary">
                              {tag.name}
                              <button
                                type="button"
                                onClick={() => removeTag(id)}
                                aria-label={`Remove tag ${tag.name}`}
                                className="grid size-4 place-items-center rounded-full hover:bg-primary/20"
                              >
                                <X className="size-3" />
                              </button>
                            </span>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  <label className="flex flex-col gap-2 text-sm">
                    <span>Description / Details <span className="text-muted-foreground font-normal">(Optional)</span></span>
                    <textarea
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      className="min-h-24 rounded-xl border border-input bg-background p-3 outline-none focus:ring-4 focus:ring-ring/10"
                      placeholder="Add additional details about this image..."
                    />
                  </label>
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

                <Button type="submit" disabled={uploading || creatingTag} className="h-11 rounded-xl">
                  {uploading ? (
                    <><Loader2 className="mr-2 size-4 animate-spin" /> Uploading to Cloudinary...</>
                  ) : (
                    <><ImagePlus className="mr-2 size-4" /> Upload Image</>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  )
}