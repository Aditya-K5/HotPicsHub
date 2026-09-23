'use client'

import { useState, useEffect } from 'react'
import { CheckCircle2, ImagePlus, Layers, Loader2, UploadCloud, Upload, Images, Tags, User, Sparkles, Video, Grid3x3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { uploadImage } from '@/lib/actions/image-actions'
import { TagCombobox, type TagItem } from '@/components/tag-combobox'
import { ModelSelector, type ModelOption } from '@/components/model-selector'
import { CelebritySelector, type CelebrityOption } from '@/components/celebrity-selector'
import { CreatorSelector, type CreatorOption } from '@/components/creator-selector'

type Category = { id: string; name: string }
type Tag = TagItem

const MAX_FILE_SIZE_MB = 15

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
          <img src="/gh-logo.svg" alt="HotPicsHub logo" className="size-8 rounded-lg object-cover" />HotPicsHub Studio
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
  const [altText, setAltText] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [isPublished, setIsPublished] = useState(true)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error'>('success')
  const [uploading, setUploading] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelOption | null>(null)
  const [selectedCelebrity, setSelectedCelebrity] = useState<CelebrityOption | null>(null)
  const [selectedCreator, setSelectedCreator] = useState<CreatorOption | null>(null)
  const { resolvedTheme } = useTheme()

  // Tag state (selection handled by the shared TagCombobox)
  const [tagPool, setTagPool] = useState<Tag[]>(allTags)
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])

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
    // Title is optional — no validation on empty title.

    setUploading(true)
    setStatus('')

    const form = new FormData()
    form.append('file', files[0])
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

    setStatus('Uploaded successfully.')
    setStatusType('success')
    setFiles([])
    setTitle('')
    setAltText('')
    setSelectedTags([])
    setSelectedModel(null)
    setSelectedCelebrity(null)
    setSelectedCreator(null)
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

                <Button type="submit" disabled={uploading} className="h-11 rounded-xl">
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