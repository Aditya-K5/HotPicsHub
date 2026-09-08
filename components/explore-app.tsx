'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { Search, Heart, Moon, Sun, X, Download, Share2, ChevronDown, Menu, Sparkles, Upload, Images, Tags, BarChart3, Copy, Check, ImageOff } from 'lucide-react'
import { UserIcon } from '@/components/user-icon'
import { Toaster, toast } from 'sonner'

import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'

export type GalleryImage = { id: string; title: string; category: string; tags: string[]; src: string; ratio: string; description: string }

export function ExploreApp({
  initialImages = [],
  initialCategories = [],
  initialTags = [],
  initialFavorites = [],
  isLoggedIn = false,
  isAdmin = false
}: {
  initialImages?: GalleryImage[];
  initialCategories?: Array<{ id: string; name: string }>;
  initialTags?: Array<{ id: string; name: string }>;
  initialFavorites?: string[];
  isLoggedIn?: boolean;
  isAdmin?: boolean;
}) {
  const [query, setQuery] = useState('')
  const [input, setInput] = useState(query)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [category, setCategory] = useState('')
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const [showFavorites, setShowFavorites] = useState(false)
  const [viewer, setViewer] = useState<GalleryImage | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [tagsOpen, setTagsOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const searchBoxRef = useRef<HTMLFormElement>(null)
  const [kbdHint, setKbdHint] = useState('⌘K')
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)

  // ⌘K / Ctrl+K focuses the search field
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select()
      }
    }
    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  // Show the platform-correct shortcut hint (⌘K on Apple, Ctrl K elsewhere)
  useEffect(() => {
    setKbdHint(/mac|iphone|ipad|ipod/i.test(navigator.userAgent) ? '⌘K' : 'Ctrl K')
  }, [])

  // Close taxonomy dropdowns when clicking outside of them
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setCategoryOpen(false)
        setTagsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Image viewer: close on Escape + lock body scroll while open
  useEffect(() => {
    if (!viewer) return
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (shareOpen) {
          setShareOpen(false)
        } else {
          closeViewer()
        }
      }
    }
    document.addEventListener('keydown', handleKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [viewer, shareOpen])

  // Close the search suggestion box when clicking outside of it
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
        setActiveIdx(-1)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Live search suggestions from image titles, categories, and tags
  const suggestions = useMemo(() => {
    const term = input.trim().toLowerCase()
    if (!term) return [] as Array<{ label: string; type: 'image' | 'category' | 'tag'; image?: GalleryImage }>
    const results: Array<{ label: string; type: 'image' | 'category' | 'tag'; image?: GalleryImage }> = []
    const seen = new Set<string>()
    const push = (label: string, type: 'image' | 'category' | 'tag', image?: GalleryImage) => {
      const key = `${type}:${label}`
      if (seen.has(key)) return
      seen.add(key)
      results.push({ label, type, image })
    }
    initialImages.forEach((img) => {
      if (img.title.toLowerCase().includes(term)) push(img.title, 'image', img)
    })
    initialCategories.forEach((c) => {
      if (c.name.toLowerCase().includes(term)) push(c.name, 'category')
    })
    initialTags.forEach((t) => {
      if (t.name.toLowerCase().includes(term)) push(t.name, 'tag')
    })
    return results.slice(0, 8)
  }, [input, initialImages, initialCategories, initialTags])

  function selectSuggestion(s: { label: string; type: 'image' | 'category' | 'tag'; image?: GalleryImage }) {
    setSearchOpen(false)
    setActiveIdx(-1)
    setInput(s.label)
    setQuery(s.label)
    if (s.type === 'image' && s.image) {
      handleOpenImage(s.image)
    }
  }

  function handleSearchKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      if (searchOpen) {
        event.preventDefault()
        setSearchOpen(false)
        setActiveIdx(-1)
      }
      return
    }
    if (!searchOpen || suggestions.length === 0) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIdx((i) => (i + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1))
    } else if (event.key === 'Enter' && activeIdx >= 0 && activeIdx < suggestions.length) {
      event.preventDefault()
      selectSuggestion(suggestions[activeIdx])
    }
  }

  const visibleImages = useMemo(() => initialImages.filter((image) => (!category || image.category === category) && (!selectedTags.length || selectedTags.some((tag) => image.tags.includes(tag))) && (!query || `${image.title} ${image.category} ${image.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())) && (!showFavorites || favorites.includes(image.id))), [initialImages, category, selectedTags, query, showFavorites, favorites])
  const displayed = visibleImages
  const hasActiveFilters = !!(query || category || selectedTags.length > 0 || showFavorites)

  function submitSearch(event: React.FormEvent) { event.preventDefault(); setQuery(input.trim()) }

  function clearAllFilters() {
    setQuery('')
    setInput('')
    setCategory('')
    setSelectedTags([])
    setShowFavorites(false)
  }

  async function handleOpenImage(image: GalleryImage) {
    if (viewerCloseTimer.current) {
      clearTimeout(viewerCloseTimer.current)
      viewerCloseTimer.current = null
    }
    setViewerClosing(false)
    setViewer(image)
    setShareOpen(false)
    setCopied(false)
    await incrementViewCount(image.id)
  }

  async function handleToggleFavorite(id: string) {
    if (!isLoggedIn) {
      toast('Register to add in your favourites', {
        action: {
          label: 'Register',
          onClick: () => { window.location.href = '/register' }
        }
      })
      return
    }

    // Optimistic UI
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    const res = await toggleFavorite(id)
    if (res.error) {
      // Revert if error
      setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
      toast.error(res.error)
    }
  }

  async function handleDownload(image: GalleryImage) {
    try {
      const response = await fetch(image.src)
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      const extension = blob.type.split('/')[1]?.replace('jpeg', 'jpg') || 'jpg'
      link.download = `${image.title || 'image'}.${extension}`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch {
      // Fallback: open the original in a new tab so the user can save it manually
      window.open(image.src, '_blank')
    }
  }

  function copyLink(image: GalleryImage) {
    navigator.clipboard?.writeText(image.src)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
      .catch(() => toast.error('Could not copy the link'))
  }

  function toggleTag(tag: string) { setSelectedTags((current) => current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]) }

  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewer(null)
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  return <div className="min-h-screen bg-canvas text-foreground">
    <Toaster theme={(resolvedTheme as any) || 'system'} />
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-[1500px] items-center gap-3 px-4 md:gap-8 md:px-8">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Gooner Hub home"><span className="hidden text-lg font-semibold tracking-tight uppercase sm:inline" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}>Gooner Hub</span></a>
        <form ref={searchBoxRef} onSubmit={submitSearch} className="relative mx-auto flex w-full max-w-xl items-center"><Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" /><input ref={searchRef} aria-label="Search images" autoComplete="off" value={input} onChange={(e) => { setInput(e.target.value); setSearchOpen(true); setActiveIdx(-1) }} onKeyDown={handleSearchKeyDown} placeholder="Search images..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-10 pr-16 text-sm outline-none transition placeholder:text-muted-foreground/70 hover:border-foreground/15 focus:border-foreground/25 focus:bg-background focus:ring-4 focus:ring-ring/10" /><kbd className="pointer-events-none absolute right-3 hidden select-none items-center gap-0.5 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">{kbdHint}</kbd>{searchOpen && suggestions.length > 0 && (<div role="listbox" aria-label="Search suggestions" className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-lg"><div className="max-h-72 overflow-y-auto">{suggestions.map((s, i) => { const active = i === activeIdx; return (<button key={`${s.type}:${s.label}`} type="button" role="option" aria-selected={active} onClick={() => selectSuggestion(s)} onMouseEnter={() => setActiveIdx(i)} className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition ${active ? 'bg-muted' : 'hover:bg-muted'}`}>{s.type === 'image' ? <Images className="size-4 shrink-0 text-muted-foreground" /> : <Tags className="size-4 shrink-0 text-muted-foreground" />}<span className="flex min-w-0 flex-1 flex-col"><span className="truncate font-medium">{s.label}</span><span className="text-xs text-muted-foreground">{s.type === 'image' ? (s.image?.category || 'Image') : s.type === 'category' ? 'Category' : 'Tag'}</span></span>{s.type === 'image' && <Search className="size-3.5 shrink-0 text-muted-foreground" />}</button>) })}</div></div>)}</form>
        <div className="flex shrink-0 items-center gap-2"><button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground" aria-label="Toggle theme">{mounted ? (resolvedTheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />) : <span className="size-4" />}</button>
          {isLoggedIn ? (
            <>
              <button onClick={() => setShowFavorites(!showFavorites)} className={`grid size-10 place-items-center rounded-full transition hover:bg-muted ${showFavorites ? 'text-destructive bg-muted' : 'text-muted-foreground hover:text-foreground'}`} aria-label="Toggle favorites view"><Heart className={`size-4 ${showFavorites ? 'fill-current' : ''}`} /></button>
              {isAdmin && <a href="/admin" className="hidden rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline">Admin</a>}
              <UserIcon />
            </>
          ) : (
            <>
              <a href="/login" className="hidden rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline">Log in</a>
              <a href="/register" className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 md:inline">Register</a>
            </>
          )}
          <button onClick={() => setMobileMenu(!mobileMenu)} className="grid size-10 place-items-center rounded-full border border-border md:hidden" aria-label="Open menu">{mobileMenu ? <X className="size-4" /> : <Menu className="size-4" />}</button></div>
      </div>
      {mobileMenu && <div className="border-t border-border px-4 py-4 md:hidden"><div className="flex flex-col gap-2">
        {isLoggedIn ? (
          <>
            {isAdmin && <a href="/admin" className="w-full rounded-full border border-border py-2 text-center text-sm">Admin Dashboard</a>}
          </>
        ) : (
          <div className="flex gap-2"><a href="/login" className="flex-1 rounded-full border border-border py-2 text-center text-sm">Log in</a><a href="/register" className="flex-1 rounded-full bg-primary py-2 text-center text-sm text-primary-foreground">Register</a></div>
        )}
      </div></div>}
    </header>
    <nav className="sticky top-18 z-30 border-b border-border bg-background/95 backdrop-blur-xl"><div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 md:px-8"><div ref={navRef} className="flex items-center gap-2"><div className="relative"><button aria-expanded={categoryOpen} onClick={() => { setCategoryOpen(!categoryOpen); setTagsOpen(false) }} className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition duration-150 ${categoryOpen ? 'border-foreground/25 bg-muted' : 'border-border bg-background hover:border-foreground/20 hover:bg-muted'}`}>Categories<ChevronDown className={`size-3.5 transition-transform duration-200 ${categoryOpen ? 'rotate-180' : ''}`} /></button>{categoryOpen && <div className="absolute left-0 top-12 z-50 grid w-[290px] grid-cols-2 gap-1 rounded-xl border border-border bg-popover p-2 shadow-lg">{initialCategories.map((item) => <button key={item.id} onClick={() => { setCategory(item.name); setCategoryOpen(false) }} className={`rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-muted ${item.name === category ? 'bg-muted font-medium' : ''}`}>{item.name}</button>)}{initialCategories.length === 0 && <p className="col-span-2 px-3 py-2 text-sm text-muted-foreground">No categories yet.</p>}</div>}</div><div className="relative"><button aria-expanded={tagsOpen} onClick={() => { setTagsOpen(!tagsOpen); setCategoryOpen(false) }} className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition duration-150 ${tagsOpen ? 'border-foreground/25 bg-muted' : 'border-border bg-background hover:border-foreground/20 hover:bg-muted'}`}>Tags{selectedTags.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-foreground text-[11px] text-background">{selectedTags.length}</span>}<ChevronDown className={`size-3.5 transition-transform duration-200 ${tagsOpen ? 'rotate-180' : ''}`} /></button>{tagsOpen && <div className="absolute left-0 top-12 z-50 w-[310px] rounded-xl border border-border bg-popover p-4 shadow-lg"><p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">Filter by tags</p><div className="flex flex-wrap gap-2">{initialTags.map((tag) => <button key={tag.id} onClick={() => toggleTag(tag.name)} className={`rounded-full border px-3 py-1.5 text-xs transition ${selectedTags.includes(tag.name) ? 'border-foreground bg-foreground text-background' : 'border-border hover:bg-muted'}`}>{tag.name}</button>)}{initialTags.length === 0 && <p className="text-sm text-muted-foreground">No tags yet.</p>}</div><div className="mt-4 flex justify-between border-t border-border pt-3"><button onClick={() => setSelectedTags([])} className="text-xs text-muted-foreground hover:text-foreground">Clear</button><button onClick={() => setTagsOpen(false)} className="rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground">Apply filters</button></div></div>}</div></div><div className="hidden text-xs text-muted-foreground md:block">Goon twin Goon 😈</div></div></nav>
    <main className="mx-auto max-w-[1500px] px-4 pb-16 pt-6 md:px-8 md:pt-8"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{query ? 'Search results for' : 'Your visual library'}</p><h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{showFavorites ? 'Your Favorites' : query ? `“${query}”` : category || 'Explore images'}</h1></div>{!hasActiveFilters && <p className="text-sm text-muted-foreground">{displayed.length} {displayed.length === 1 ? 'image' : 'images'}</p>}{hasActiveFilters && <div className="flex flex-wrap justify-end gap-2">{query && <button onClick={() => { setQuery(''); setInput('') }} className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs">“{query}”<X className="size-3" /></button>}{showFavorites && <button onClick={() => setShowFavorites(false)} className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs">Favorites<X className="size-3" /></button>}{category && <button onClick={() => setCategory('')} className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs">{category}<X className="size-3" /></button>}{selectedTags.map((tag) => <button key={tag} onClick={() => toggleTag(tag)} className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs">{tag}<X className="size-3" /></button>)}</div>}</div>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">{displayed.map((image) => <article key={image.id} className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 transition-colors duration-200 hover:border-foreground/15 md:mb-5"><button onClick={() => handleOpenImage(image)} aria-label={`View ${image.title}`} className="block w-full p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"><img src={image.src} alt={image.title} loading="lazy" className="w-full h-auto object-contain transition duration-200 ease-out group-hover:scale-[1.02]" /></button><button onClick={(event) => { event.stopPropagation(); handleToggleFavorite(image.id) }} aria-label={favorites.includes(image.id) ? 'Remove from favorites' : 'Add to favorites'} className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/85 backdrop-blur transition duration-200 focus-visible:opacity-100 ${favorites.includes(image.id) ? 'text-destructive opacity-100' : 'text-foreground opacity-100 hover:text-destructive md:opacity-60 md:group-hover:opacity-100'}`}><Heart className={`size-4 ${favorites.includes(image.id) ? 'fill-current' : ''}`} /></button></article>)}</div>
      {displayed.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-background py-16 text-center md:py-20">
          <span className="grid size-12 place-items-center rounded-lg bg-muted"><ImageOff className="size-5 text-muted-foreground" /></span>
          <div>
            <p className="font-medium">{showFavorites && favorites.length === 0 ? 'No favorites yet' : 'No images found'}</p>
            <p className="mt-1 text-sm text-muted-foreground">{hasActiveFilters ? 'Try adjusting your search or filters.' : 'Check back soon for new inspiration.'}</p>
          </div>
          {hasActiveFilters && <button onClick={clearAllFilters} className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:opacity-90">Clear all filters</button>}
        </div>
      )}
    </main>
    {viewer && <div role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(event) => { if (event.target === event.currentTarget) closeViewer() }} className={`fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-sm md:p-8 dark:bg-black/80 dark:backdrop-blur-md ${viewerClosing ? 'animate-out fade-out-0 duration-200 ease-in' : 'animate-in fade-in-0 duration-200 ease-out'}`}><button onClick={() => setViewer(null)} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background/15 text-background transition hover:bg-background/25 dark:border dark:border-white/12 dark:bg-white/10 dark:text-white dark:hover:bg-white/20" aria-label="Close viewer"><X className="size-5" /></button><div className={`flex max-h-full w-full max-w-5xl flex-col items-center gap-5 ${viewerClosing ? 'animate-out zoom-out-95 duration-200 ease-in' : 'animate-in zoom-in-95 duration-200 ease-out'}`}><img src={viewer.src} alt={viewer.title} className="max-h-[68vh] w-auto max-w-full rounded-[16px] object-contain shadow-2xl" /><div className="w-full max-w-2xl rounded-2xl border border-transparent bg-background p-4 dark:border-white/10 dark:shadow-[0_24px_80px_rgba(0,0,0,0.55)] md:p-5"><div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold">{viewer.title}</h2><p className="mt-1 text-sm text-muted-foreground">{viewer.description}</p><div className="mt-3 flex flex-wrap gap-1.5"><span className="rounded-full bg-muted px-2.5 py-1 text-xs">{viewer.category}</span>{viewer.tags.map((tag) => <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-xs">{tag}</span>)}</div></div><div className="relative flex shrink-0 gap-1"><button onClick={() => handleToggleFavorite(viewer.id)} className={`grid size-9 place-items-center rounded-full transition hover:bg-muted ${favorites.includes(viewer.id) ? 'text-destructive' : ''}`} aria-label="Favorite"><Heart className={`size-4 ${favorites.includes(viewer.id) ? 'fill-current' : ''}`} /></button><button onClick={() => handleDownload(viewer)} className="grid size-9 place-items-center rounded-full transition hover:bg-muted" aria-label="Download"><Download className="size-4" /></button><button aria-expanded={shareOpen} onClick={() => setShareOpen(!shareOpen)} className="grid size-9 place-items-center rounded-full transition hover:bg-muted" aria-label="Share"><Share2 className="size-4" /></button>{shareOpen && <div className="absolute right-0 top-11 z-10 w-36 rounded-xl border border-border bg-popover p-1 shadow-xl"><button onClick={() => copyLink(viewer)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted">{copied ? <Check className="size-3" /> : <Copy className="size-3" />} {copied ? 'Copied' : 'Copy link'}</button><button onClick={() => navigator.share?.({ title: viewer.title, url: window.location.href })} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"><Share2 className="size-3" />Native share</button></div>}</div></div></div></div></div>}
  </div>
}

const uploadButtonClass = 'inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition select-none hover:bg-primary/80'

export function AdminDashboard({ stats = { published: 0, views: '0', favorites: 0, pending: 0 }, libraryActivity = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }: { stats?: { published: number; views: string; favorites: number; pending: number }, libraryActivity?: number[] }) {
  const adminLinks = [
    { href: '/admin', label: 'Overview', active: true },
    { href: '/admin/upload', label: 'Upload images', icon: Upload },
    { href: '/admin/images', label: 'Image library', icon: Images },
    { href: '/admin/tags', label: 'Categories & tags', icon: Tags },
  ]
  return <div className="min-h-screen bg-background text-foreground">
    {/* Mobile nav */}
    <div className="border-b border-border md:hidden">
      <div className="flex items-center p-4"><a href="/" className="flex items-center gap-2 text-sm font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}><span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio</a></div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">{adminLinks.map((link) => <a key={link.href} href={link.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${link.active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{link.label}</a>)}</nav>
    </div>
    <div className="mx-auto flex max-w-7xl">
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-border p-6 md:flex"><a href="/" className="flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}><span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span>Gooner Hub Studio</a><nav className="mt-12 flex flex-col gap-2 text-sm"><a className="rounded-xl bg-muted px-3 py-2.5" href="/admin">Overview</a><a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/upload"><Upload className="mr-2 inline size-4" />Upload images</a><a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/images"><Images className="mr-2 inline size-4" />Image library</a><a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/tags"><Tags className="mr-2 inline size-4" />Categories & tags</a></nav><div className="mt-auto pt-8 flex items-center gap-3"><UserIcon /><div className="flex flex-col"><span className="text-sm font-medium">Admin User</span><span className="text-xs text-muted-foreground">Workspace</span></div></div></aside><main className="min-w-0 flex-1 p-5 md:p-10"><div className="flex items-center justify-between gap-4"><div><p className="text-sm text-muted-foreground">Creator workspace</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Good morning, creator.</h1></div><a href="/admin/upload" className={uploadButtonClass}><Upload className="size-4" />Upload images</a></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Published images', stats.published.toString()], ['Total views', stats.views], ['Favorites', stats.favorites.toString()], ['Pending review', stats.pending.toString()]].map(([label, value]) => <div key={label} className="rounded-2xl border border-border p-5"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-4 text-3xl font-semibold">{value}</p></div>)}</div><div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"><div className="rounded-2xl border border-border p-6"><div className="flex items-center justify-between"><div><h2 className="font-semibold">Library activity</h2><p className="mt-1 text-sm text-muted-foreground">Images published over the last 30 days</p></div><BarChart3 className="size-5 text-muted-foreground" /></div><div className="mt-8 flex h-48 items-end gap-2">{libraryActivity.map((height, index) => <div key={index} className="flex-1 rounded-t-md bg-primary/80 transition hover:bg-primary" style={{ height: `${height}%` }} />)}</div></div><div className="rounded-2xl border border-border p-6"><h2 className="font-semibold">Quick actions</h2><div className="mt-5 flex flex-col gap-2"><a href="/admin/upload" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent"><Upload className="size-4" />Upload new images</a><a href="/admin/images" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent"><Images className="size-4" />Manage image library</a><a href="/admin/tags" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent"><Tags className="size-4" />Edit taxonomy</a></div></div></div><a href="/" className="mt-10 inline-block text-sm text-muted-foreground hover:text-foreground">← Return to explore</a></main></div></div>
}