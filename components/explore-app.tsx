'use client'

import { useMemo, useState, useEffect, useRef, useCallback } from 'react'
import { useTheme } from 'next-themes'
import { Search, Heart, Moon, Sun, X, Download, Share2, ChevronDown, Menu, Sparkles, Upload, Images, Tags, LayoutGrid, BarChart3, Copy, Check, ImageOff, Loader2 } from 'lucide-react'
import { UserIcon } from '@/components/user-icon'
import { Toaster, toast } from 'sonner'
import { Sidebar, MobileSidebarDrawer, HamburgerButton } from '@/components/sidebar'

import { toggleFavorite, incrementViewCount } from '@/lib/actions/image-actions'

export type GalleryImage = { id: string; title: string; category: string; src: string; ratio: string; description: string }

// ---------------------------------------------------------------------------
// Utility: read the current ?q= from the browser URL (client-side only)
// ---------------------------------------------------------------------------
function getUrlQuery(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('q')?.trim() ?? ''
}

// ---------------------------------------------------------------------------
// Utility: push a search query into the browser history without navigation
// ---------------------------------------------------------------------------
function pushSearchUrl(q: string) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (q) {
    url.searchParams.set('q', q)
  } else {
    url.searchParams.delete('q')
  }
  window.history.pushState({}, '', url.toString())
}

// ---------------------------------------------------------------------------
// ExploreApp
// ---------------------------------------------------------------------------
export function ExploreApp({
  initialImages = [],
  initialCategories = [],
  initialFavorites = [],
  isLoggedIn = false,
  isAdmin = false
}: {
  initialImages?: GalleryImage[];
  initialCategories?: Array<{ id: string; name: string; slug?: string }>;
  initialFavorites?: string[];
  isLoggedIn?: boolean;
  isAdmin?: boolean;
}) {
  // ------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------
  const [query, setQuery] = useState('')           // committed search term
  const [input, setInput] = useState('')           // live input value
  const [category, setCategory] = useState('')
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const [showFavorites, setShowFavorites] = useState(false)

  // Search results from the server (null = use client-side filter)
  const [searchResults, setSearchResults] = useState<GalleryImage[] | null>(null)
  const [searching, setSearching] = useState(false)
  const searchSeq = useRef(0)

  // Suggestion state
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [suggestionsLoading, setSuggestionsLoading] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)
  const suggestAbortRef = useRef<AbortController | null>(null)
  const suggestDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Image viewer
  const [viewer, setViewer] = useState<GalleryImage | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)

  // Theme
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Other UI
  const [shareOpen, setShareOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true)
  const [kbdHint, setKbdHint] = useState('⌘K')

  // Refs
  const searchRef = useRef<HTMLInputElement>(null)
  const searchBoxRef = useRef<HTMLFormElement>(null)

  // ------------------------------------------------------------------
  // On mount: read ?q= from URL + listen for popstate (back/forward)
  // ------------------------------------------------------------------
  useEffect(() => {
    const initialQ = getUrlQuery()
    if (initialQ) {
      setInput(initialQ)
      setQuery(initialQ)
    }

    function handlePopState() {
      const q = getUrlQuery()
      setInput(q)
      setQuery(q)
      if (!q) {
        setSearchResults(null)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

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



  // Image viewer: close on Escape + lock body scroll while open
  useEffect(() => {
    if (!viewer) return
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (shareOpen) setShareOpen(false)
        else closeViewer()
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

  // Close the search dropdown when clicking outside the search form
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

  // ------------------------------------------------------------------
  // Debounced server-side suggestions fetch
  // ------------------------------------------------------------------
  const fetchSuggestions = useCallback((term: string) => {
    // Clear any pending debounce
    if (suggestDebounceRef.current) {
      clearTimeout(suggestDebounceRef.current)
    }

    const normalised = term.replace(/\s+/g, ' ').trim()
    if (!normalised) {
      setSuggestions([])
      setSuggestionsLoading(false)
      return
    }

    setSuggestionsLoading(true)

    suggestDebounceRef.current = setTimeout(async () => {
      // Cancel any in-flight suggestion request
      if (suggestAbortRef.current) {
        suggestAbortRef.current.abort()
      }
      const controller = new AbortController()
      suggestAbortRef.current = controller

      try {
        const res = await fetch(
          `/api/search/suggestions?q=${encodeURIComponent(normalised)}`,
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(`Suggestions fetch failed (${res.status})`)
        const data = await res.json()
        setSuggestions(data.suggestions ?? [])
      } catch (err: any) {
        if (err.name === 'AbortError') return // stale request — ignore
        setSuggestions([])
      } finally {
        setSuggestionsLoading(false)
      }
    }, 250)
  }, [])

  // Trigger suggestion fetch whenever the input changes
  useEffect(() => {
    fetchSuggestions(input)
  }, [input, fetchSuggestions])

  // ------------------------------------------------------------------
  // Handle selecting a suggestion
  // ------------------------------------------------------------------
  function selectSuggestion(label: string) {
    setSearchOpen(false)
    setActiveIdx(-1)
    setInput(label)
    commitSearch(label)
  }

  // ------------------------------------------------------------------
  // Keyboard navigation in the suggestion dropdown
  // ------------------------------------------------------------------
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

  // ------------------------------------------------------------------
  // Commit a search (updates state + URL)
  // ------------------------------------------------------------------
  function commitSearch(term: string) {
    const trimmed = term.replace(/\s+/g, ' ').trim()
    setQuery(trimmed)
    pushSearchUrl(trimmed)
    if (!trimmed) setSearchResults(null)
  }

  function submitSearch(event: React.FormEvent) {
    event.preventDefault()
    setSearchOpen(false)
    commitSearch(input)
  }

  // ------------------------------------------------------------------
  // Server-side ranked search (runs whenever `query` changes)
  // Tags are used for matching server-side; they are never sent to the
  // browser. Stale requests are aborted when the query changes.
  // ------------------------------------------------------------------
  useEffect(() => {
    const term = query.replace(/\s+/g, ' ').trim()
    if (!term) {
      setSearchResults(null)
      setSearching(false)
      return
    }

    const controller = new AbortController()
    const seq = ++searchSeq.current
    setSearching(true)

    ;(async () => {
      try {
        // Fetch the top three pages in parallel — the server caps + ranks
        // results, so pages 1-3 cover all highly-relevant images.
        const responses = await Promise.all(
          [1, 2, 3].map((page) =>
            fetch(`/api/images?q=${encodeURIComponent(term)}&page=${page}&limit=100`, {
              signal: controller.signal,
            })
          )
        )
        for (const res of responses) {
          if (!res.ok) throw new Error(`Search failed (${res.status})`)
        }
        const payloads = await Promise.all(responses.map((res) => res.json()))

        // Merge pages, deduplicating by id (ranking may shift slightly across pages)
        const byId = new Map<string, GalleryImage>()
        for (const data of payloads) {
          for (const img of (data.images ?? []) as Array<{
            id: string; title: string | null; description: string | null;
            image_url: string; ratio: string; category: string
          }>) {
            if (!byId.has(img.id)) {
              byId.set(img.id, {
                id: img.id,
                title: img.title ?? '',
                category: img.category ?? 'Uncategorized',
                src: img.image_url,
                ratio: img.ratio,
                description: img.description ?? '',
              })
            }
          }
        }

        if (seq !== searchSeq.current) return // superseded
        setSearchResults(Array.from(byId.values()))
      } catch (err: any) {
        if (controller.signal.aborted) return // intentionally cancelled
        if (seq !== searchSeq.current) return
        // API unavailable — fall back to client-side filtering
        setSearchResults(null)
      } finally {
        if (seq === searchSeq.current) setSearching(false)
      }
    })()

    return () => controller.abort()
  }, [query])

  // ------------------------------------------------------------------
  // Client-side fallback filter (used when API is unavailable)
  // Searches title + description + category (tags not available client-side)
  // ------------------------------------------------------------------
  function matchesQuery(image: GalleryImage, q: string) {
    const haystack = `${image.title} ${image.description} ${image.category}`.toLowerCase()
    return q
      .toLowerCase()
      .split(/\s+/)
      .every((t) => haystack.includes(t))
  }

  // ------------------------------------------------------------------
  // Derived display lists
  // ------------------------------------------------------------------
  const visibleImages = useMemo(
    () =>
      initialImages.filter(
        (image) =>
          (!category || image.category === category) &&
          (!query || matchesQuery(image, query)) &&
          (!showFavorites || favorites.includes(image.id))
      ),
    [initialImages, category, query, showFavorites, favorites]
  )

  // When a search is active, use server results (includes tag matches).
  // Category + favorites filters still apply on top of server results.
  const displayed = useMemo(
    () =>
      query.trim() && searchResults
        ? searchResults.filter(
            (image) =>
              (!category || image.category === category) &&
              (!showFavorites || favorites.includes(image.id))
          )
        : visibleImages,
    [query, searchResults, category, showFavorites, favorites, visibleImages]
  )

  const hasActiveFilters = !!(query || category || showFavorites)
  const showSuggestionDropdown = searchOpen && (suggestionsLoading || suggestions.length > 0)

  // ------------------------------------------------------------------
  // Actions
  // ------------------------------------------------------------------
  function clearAllFilters() {
    setQuery('')
    setInput('')
    setCategory('')
    setShowFavorites(false)
    pushSearchUrl('')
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
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )
    const res = await toggleFavorite(id)
    if (res.error) {
      // Revert on error
      setFavorites((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      )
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
      window.open(image.src, '_blank')
    }
  }

  function copyLink(image: GalleryImage) {
    navigator.clipboard
      ?.writeText(image.src)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
      .catch(() => toast.error('Could not copy the link'))
  }

  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewer(null)
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-canvas text-foreground">
      <Toaster theme={(resolvedTheme as any) || 'system'} />

      {/* Mobile sidebar drawer */}
      <MobileSidebarDrawer
        categories={initialCategories}
        isLoggedIn={isLoggedIn}
        open={mobileSidebar}
        onClose={() => setMobileSidebar(false)}
      />

      {/* ================================================================
          HEADER
      ================================================================ */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4 md:gap-6 md:px-6">
          {/* Hamburger for mobile sidebar */}
          <HamburgerButton
            onClick={() => setMobileSidebar(true)}
            className="shrink-0"
          />

          {/* Hamburger for desktop sidebar */}
          <button
            type="button"
            onClick={() => setDesktopSidebarOpen(!desktopSidebarOpen)}
            className="hidden md:grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Toggle sidebar"
          >
            <Menu className="size-4" />
          </button>

          {/* Logo */}
          <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Gooner Hub home">
            <span
              className="hidden text-lg font-semibold tracking-tight uppercase sm:inline"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              Gooner Hub
            </span>
          </a>

          {/* ── Search form ─────────────────────────────────────────── */}
          <form
            ref={searchBoxRef}
            onSubmit={submitSearch}
            className="relative mx-auto flex w-full max-w-xl items-center"
            role="search"
          >
            {/* Search icon */}
            {searching ? (
              <Loader2 className="pointer-events-none absolute left-3.5 size-4 animate-spin text-muted-foreground" />
            ) : (
              <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
            )}

            {/* Input */}
            <input
              ref={searchRef}
              type="search"
              aria-label="Search images"
              aria-expanded={showSuggestionDropdown}
              aria-controls="search-suggestions"
              aria-autocomplete="list"
              autoComplete="off"
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setSearchOpen(true)
                setActiveIdx(-1)
              }}
              onFocus={() => {
                if (input.trim()) setSearchOpen(true)
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search images..."
              className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-10 pr-16 text-sm outline-none transition placeholder:text-muted-foreground/70 hover:border-foreground/15 focus:border-foreground/25 focus:bg-background focus:ring-4 focus:ring-ring/10"
            />

            {/* Keyboard shortcut hint (hidden on mobile) */}
            <kbd className="pointer-events-none absolute right-3 hidden select-none items-center gap-0.5 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">
              {kbdHint}
            </kbd>

            {/* ── Suggestion dropdown ─────────────────────────────── */}
            {showSuggestionDropdown && (
              <div
                id="search-suggestions"
                role="listbox"
                aria-label="Search suggestions"
                className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl"
              >
                {suggestionsLoading && suggestions.length === 0 ? (
                  /* Loading state */
                  <div className="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
                    <Loader2 className="size-4 shrink-0 animate-spin" />
                    <span>Searching…</span>
                  </div>
                ) : (
                  <ul className="max-h-72 overflow-y-auto py-1.5">
                    {suggestions.map((suggestion, i) => {
                      const active = i === activeIdx
                      return (
                        <li key={suggestion}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => selectSuggestion(suggestion)}
                            onMouseEnter={() => setActiveIdx(i)}
                            className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${
                              active ? 'bg-muted' : 'hover:bg-muted/70'
                            }`}
                          >
                            {/* YouTube-style 🔍 icon */}
                            <Search className="size-4 shrink-0 text-muted-foreground" />
                            <span className="min-w-0 flex-1 truncate">{suggestion}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )}
          </form>

          {/* ── Right-side actions ──────────────────────────────────── */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Toggle theme"
            >
              {mounted ? (
                resolvedTheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />
              ) : (
                <span className="size-4" />
              )}
            </button>

            {isLoggedIn ? (
              <>
                <button
                  onClick={() => setShowFavorites(!showFavorites)}
                  className={`grid size-10 place-items-center rounded-full transition hover:bg-muted ${
                    showFavorites ? 'text-destructive bg-muted' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label="Toggle favorites view"
                >
                  <Heart className={`size-4 ${showFavorites ? 'fill-current' : ''}`} />
                </button>
                {isAdmin && (
                  <a
                    href="/admin"
                    className="hidden rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline"
                  >
                    Admin
                  </a>
                )}
                <UserIcon />
              </>
            ) : (
              <>
                <a href="/login" className="hidden rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline">
                  Log in
                </a>
                <a href="/register" className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 md:inline">
                  Register
                </a>
              </>
            )}

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="grid size-10 place-items-center rounded-full border border-border md:hidden"
              aria-label="Open menu"
            >
              {mobileMenu ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenu && (
          <div className="border-t border-border px-4 py-4 md:hidden animate-in slide-in-from-top-2 fade-in duration-200">
            <div className="flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  {isAdmin && (
                    <a href="/admin" className="w-full rounded-full border border-border py-2 text-center text-sm">
                      Admin Dashboard
                    </a>
                  )}
                </>
              ) : (
                <div className="flex gap-2">
                  <a href="/login" className="flex-1 rounded-full border border-border py-2 text-center text-sm">Log in</a>
                  <a href="/register" className="flex-1 rounded-full bg-primary py-2 text-center text-sm text-primary-foreground">Register</a>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ================================================================
          SIDEBAR + CONTENT WRAPPER
      ================================================================ */}
      <div className="mx-auto flex max-w-[1500px]">
        {/* Desktop Sidebar */}
        <div 
          className={`hidden md:block transition-all duration-300 ease-in-out overflow-hidden border-r border-border/60 bg-background shrink-0 ${
            desktopSidebarOpen ? 'w-[240px]' : 'w-[72px]'
          }`}
        >
          <Sidebar
            categories={initialCategories}
            isLoggedIn={isLoggedIn}
            activePath="/"
            isCollapsed={!desktopSidebarOpen}
            onExpand={() => setDesktopSidebarOpen(true)}
          />
        </div>

        <div className="min-w-0 flex-1">



      {/* ================================================================
          MAIN CONTENT
      ================================================================ */}
      <main className="px-4 pb-16 pt-4 md:px-6 md:pt-6">
        {/* ── Results header ─────────────────────────────────────── */}
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          {(query || category || showFavorites) && (
            <div>
              {query && (
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Search results for
                </p>
              )}
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                {showFavorites ? 'Your Favorites' : query ? `"${query}"` : category}
              </h1>
            </div>
          )}

          <p className="ml-auto text-sm text-muted-foreground">
            {searching ? (
              <span className="flex items-center gap-1.5">
                <Loader2 className="size-3.5 animate-spin" /> Searching…
              </span>
            ) : (
              `${displayed.length} ${displayed.length === 1 ? 'image' : 'images'}`
            )}
          </p>

          {/* Active filter chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap justify-end gap-2">
              {query && (
                <button
                  onClick={() => { setQuery(''); setInput(''); pushSearchUrl('') }}
                  className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs"
                >
                  "{query}"<X className="size-3" />
                </button>
              )}
              {showFavorites && (
                <button
                  onClick={() => setShowFavorites(false)}
                  className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs"
                >
                  Favorites<X className="size-3" />
                </button>
              )}
              {category && (
                <button
                  onClick={() => setCategory('')}
                  className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs"
                >
                  {category}<X className="size-3" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* ── Masonry gallery ────────────────────────────────────── */}
        <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
          {displayed.map((image) => (
            <article
              key={image.id}
              className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 transition-colors duration-200 hover:border-foreground/15 md:mb-4"
            >
              <button
                onClick={() => handleOpenImage(image)}
                aria-label={`View ${image.title}`}
                className="block w-full p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="h-auto w-full object-contain transition duration-200 ease-out group-hover:scale-[1.02]"
                />
              </button>
              <button
                onClick={(event) => { event.stopPropagation(); handleToggleFavorite(image.id) }}
                aria-label={favorites.includes(image.id) ? 'Remove from favorites' : 'Add to favorites'}
                className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/85 backdrop-blur transition duration-200 focus-visible:opacity-100 ${
                  favorites.includes(image.id)
                    ? 'text-destructive opacity-100'
                    : 'text-foreground opacity-100 hover:text-destructive md:opacity-60 md:group-hover:opacity-100'
                }`}
              >
                <Heart className={`size-4 ${favorites.includes(image.id) ? 'fill-current' : ''}`} />
              </button>
            </article>
          ))}
        </div>

        {/* ── Empty state ─────────────────────────────────────────── */}
        {displayed.length === 0 && !searching && (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-background py-16 text-center md:py-20">
            <span className="grid size-12 place-items-center rounded-lg bg-muted">
              <ImageOff className="size-5 text-muted-foreground" />
            </span>
            <div>
              <p className="font-medium">
                {showFavorites && favorites.length === 0
                  ? 'No favorites yet'
                  : query
                  ? `No results found for "${query}"`
                  : 'No images found'}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {query
                  ? 'Try a different search term or adjust your filters.'
                  : hasActiveFilters
                  ? 'Try adjusting your filters.'
                  : 'Check back soon for new inspiration.'}
              </p>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:opacity-90"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </main>
        </div>{/* end flex-1 */}
      </div>{/* end sidebar wrapper */}

      {/* ================================================================
          IMAGE VIEWER MODAL
      ================================================================ */}
      {viewer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={(event) => { if (event.target === event.currentTarget) closeViewer() }}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-sm md:p-8 dark:bg-black/80 dark:backdrop-blur-md ${
            viewerClosing
              ? 'animate-out fade-out-0 duration-200 ease-in'
              : 'animate-in fade-in-0 duration-200 ease-out'
          }`}
        >
          <button
            onClick={() => setViewer(null)}
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background/15 text-background transition hover:bg-background/25 dark:border dark:border-white/12 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            aria-label="Close viewer"
          >
            <X className="size-5" />
          </button>

          <div
            className={`flex max-h-full w-full max-w-5xl flex-col items-center gap-5 ${
              viewerClosing
                ? 'animate-out zoom-out-95 duration-200 ease-in'
                : 'animate-in zoom-in-95 duration-200 ease-out'
            }`}
          >
            <img
              src={viewer.src}
              alt={viewer.title}
              className="max-h-[68vh] w-auto max-w-full rounded-[16px] object-contain shadow-2xl"
            />
            <div className="w-full max-w-2xl rounded-2xl border border-transparent bg-background p-4 dark:border-white/10 dark:shadow-[0_24px_80px_rgba(0,0,0,0.55)] md:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{viewer.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{viewer.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{viewer.category}</span>
                  </div>
                </div>
                <div className="relative flex shrink-0 gap-1">
                  <button
                    onClick={() => handleToggleFavorite(viewer.id)}
                    className={`grid size-9 place-items-center rounded-full transition hover:bg-muted ${favorites.includes(viewer.id) ? 'text-destructive' : ''}`}
                    aria-label="Favorite"
                  >
                    <Heart className={`size-4 ${favorites.includes(viewer.id) ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => handleDownload(viewer)}
                    className="grid size-9 place-items-center rounded-full transition hover:bg-muted"
                    aria-label="Download"
                  >
                    <Download className="size-4" />
                  </button>
                  <button
                    aria-expanded={shareOpen}
                    onClick={() => setShareOpen(!shareOpen)}
                    className="grid size-9 place-items-center rounded-full transition hover:bg-muted"
                    aria-label="Share"
                  >
                    <Share2 className="size-4" />
                  </button>
                  {shareOpen && (
                    <div className="absolute right-0 top-11 z-10 w-36 rounded-xl border border-border bg-popover p-1 shadow-xl">
                      <button
                        onClick={() => copyLink(viewer)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                      >
                        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                        {copied ? 'Copied' : 'Copy link'}
                      </button>
                      <button
                        onClick={() => navigator.share?.({ title: viewer.title, url: window.location.href })}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs hover:bg-muted"
                      >
                        <Share2 className="size-3" />Native share
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Admin dashboard (unchanged from original)
// ---------------------------------------------------------------------------
const uploadButtonClass =
  'inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition select-none hover:bg-primary/80'

export function AdminDashboard({
  stats = { published: 0, views: '0', favorites: 0, pending: 0 },
  libraryActivity = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  adminLinks = [
    { href: '/admin', label: 'Overview', active: true },
    { href: '/admin/upload', label: 'Upload images', icon: Upload },
    { href: '/admin/images', label: 'Image library', icon: Images },
    { href: '/admin/tags', label: 'Categories & tags', icon: Tags },
  ],
  children,
}: {
  stats?: { published: number; views: string; favorites: number; pending: number }
  libraryActivity?: number[]
  adminLinks?: { href: string; label: string; icon?: React.ComponentType<{ className?: string }>; active?: boolean }[]
  children?: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile nav */}
      <div className="border-b border-border md:hidden">
        <div className="flex items-center p-4">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-semibold"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            Gooner Hub Studio
          </a>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-3 text-sm">
          {adminLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                link.active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <aside className="hidden min-h-screen w-64 shrink-0 flex-col border-r border-border p-6 md:flex">
          <a
            href="/"
            className="flex items-center gap-2 font-semibold"
            style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
          >
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            Gooner Hub Studio
          </a>
          <nav className="mt-12 flex flex-col gap-2 text-sm">
            <a className="rounded-xl bg-muted px-3 py-2.5" href="/admin">Overview</a>
            <a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/upload">
              <Upload className="mr-2 inline size-4" />Upload images
            </a>
            <a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/images">
              <Images className="mr-2 inline size-4" />Image library
            </a>
            <a className="rounded-xl px-3 py-2.5 text-muted-foreground hover:bg-muted" href="/admin/tags">
              <Tags className="mr-2 inline size-4" />Categories & tags
            </a>
          </nav>
          <div className="mt-auto flex items-center gap-3 pt-8">
            <UserIcon />
            <div className="flex flex-col">
              <span className="text-sm font-medium">Admin User</span>
              <span className="text-xs text-muted-foreground">Workspace</span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 p-5 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Creator workspace</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight">Good morning, creator.</h1>
            </div>
            <a href="/admin/upload" className={uploadButtonClass}>
              <Upload className="size-4" />Upload images
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Published images', stats.published.toString()],
              ['Total views', stats.views],
              ['Favorites', stats.favorites.toString()],
              ['Pending review', stats.pending.toString()],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-border p-5">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="mt-4 text-3xl font-semibold">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">Library activity</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Images published over the last 30 days</p>
                </div>
                <BarChart3 className="size-5 text-muted-foreground" />
              </div>
              <div className="mt-8 flex h-48 items-end gap-2">
                {libraryActivity.map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-primary/80 transition hover:bg-primary"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border p-6">
              <h2 className="font-semibold">Quick actions</h2>
              <div className="mt-5 flex flex-col gap-2">
                <a href="/admin/upload" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent">
                  <Upload className="size-4" />Upload new images
                </a>
                <a href="/admin/images" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent">
                  <Images className="size-4" />Manage image library
                </a>
                <a href="/admin/tags" className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm transition hover:bg-accent">
                  <Tags className="size-4" />Edit taxonomy
                </a>
              </div>
            </div>
          </div>
          
          {children}

          <a href="/" className="mt-10 inline-block text-sm text-muted-foreground hover:text-foreground">
            ← Return to explore
          </a>
        </main>
      </div>
    </div>
  )
}