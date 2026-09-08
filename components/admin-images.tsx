'use client'

import { Sparkles, Upload, Images, Tags, Trash2, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { Toaster, toast } from 'sonner'
import { useTheme } from 'next-themes'
import { deleteImage, togglePublishImage } from '@/lib/actions/image-actions'

const adminNav = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/upload', label: 'Upload images', icon: Upload },
  { href: '/admin/images', label: 'Image library', icon: Images },
  { href: '/admin/tags', label: 'Categories & tags', icon: Tags },
]

function AdminSidebar({ active }: { active: string }) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-border p-6 md:block">
      <a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
        <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
      </a>
      <nav className="mt-12 flex flex-col gap-2 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} className={`rounded-xl px-3 py-2.5 transition ${active === link.href ? 'bg-muted' : 'text-muted-foreground hover:bg-muted'}`} href={link.href}>
            {link.icon && <link.icon className="mr-2 inline size-4" />}{link.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function AdminMobileNav({ active }: { active: string }) {
  return (
    <div className="border-b border-border md:hidden">
      <div className="flex items-center p-4">
        <a href="/" className="flex items-center gap-2 text-sm font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio
        </a>
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
        {adminNav.map((link) => (
          <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${active === link.href ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>
        ))}
      </nav>
    </div>
  )
}

export function AdminImagesLibrary({ initialImages = [] }: { initialImages: any[] }) {
  const [images, setImages] = useState(initialImages)
  const [loading, setLoading] = useState<Record<string, boolean>>({})
  const { resolvedTheme } = useTheme()

  function setBusy(id: string, busy: boolean) {
    setLoading(prev => ({ ...prev, [id]: busy }))
  }

  async function handleDelete(image: any) {
    if (!confirm(`Are you sure you want to delete “${image.title}”?`)) return

    setBusy(image.id, true)
    const res = await deleteImage(image.id, image.cloudinary_public_id)
    if (res.error) {
      toast.error(res.error)
      setBusy(image.id, false)
    } else {
      setImages(current => current.filter(img => img.id !== image.id))
      toast.success(`“${image.title}” deleted`)
    }
  }

  async function handleTogglePublish(image: any) {
    setBusy(image.id, true)
    const res = await togglePublishImage(image.id, image.is_published)
    if (res.error) {
      toast.error(res.error)
    } else {
      setImages(current => current.map(img => img.id === image.id ? { ...img, is_published: !image.is_published } : img))
      toast.success(image.is_published ? `“${image.title}” unpublished` : `“${image.title}” published`)
    }
    setBusy(image.id, false)
  }

  return <div className="min-h-screen bg-background text-foreground">
    <Toaster theme={(resolvedTheme as any) || 'system'} />
    <AdminMobileNav active="/admin/images" />
    <div className="mx-auto flex max-w-7xl">
      <AdminSidebar active="/admin/images" />
      <main className="min-w-0 flex-1 p-5 md:p-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Image library</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage your uploaded images.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map(image => (
            <div key={image.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="aspect-square bg-muted">
                <img src={image.image_url} alt={image.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold truncate">{image.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground truncate">{image.description || 'No description'}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">
                    {image.is_published ? <span className="text-green-500">Published</span> : 'Draft'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      disabled={loading[image.id]}
                      onClick={() => handleTogglePublish(image)}
                      aria-label={image.is_published ? `Unpublish ${image.title}` : `Publish ${image.title}`}
                      className="grid size-8 place-items-center rounded-lg bg-muted transition hover:bg-accent disabled:opacity-50"
                      title={image.is_published ? 'Unpublish' : 'Publish'}
                    >
                      {loading[image.id] ? <Loader2 className="size-4 animate-spin" /> : image.is_published ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                    <button
                      disabled={loading[image.id]}
                      onClick={() => handleDelete(image)}
                      aria-label={`Delete ${image.title}`}
                      className="grid size-8 place-items-center rounded-lg bg-destructive/10 text-destructive transition hover:bg-destructive/20 disabled:opacity-50"
                      title="Delete image"
                    >
                      {loading[image.id] ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {images.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No images found. <a href="/admin/upload" className="underline">Upload one now</a>.
            </div>
          )}
        </div>
      </main>
    </div>
  </div>
}