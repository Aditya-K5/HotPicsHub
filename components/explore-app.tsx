'use client'

import { useMemo, useState, useEffect, useRef, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Search, Bookmark, X, Upload, Images, Tags, Grid3x3, Layers, BarChart3, ImageOff, Loader2, Shuffle, Clock, ArrowLeft, ArrowRight, User, Star, CheckCircle2, Video, ArrowUpDown, ChevronDown, Check, Eye, Film, ThumbsUp, Users } from 'lucide-react'
import { ImageViewerModal } from '@/components/image-viewer-modal'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { useFavoriteCounts } from '@/lib/hooks/use-favorite-counts'
import { UserIcon } from '@/components/user-icon'
import { Toaster, toast } from 'sonner'
import { Sidebar, MobileSidebarDrawer, HamburgerButton } from '@/components/sidebar'
import { Footer } from '@/components/footer'

import {
  toggleFavorite,
  incrementViewCount,
  recordSearchQuery,
  getSearchHistory,
  deleteSearchHistoryItem,
  mergeImagesIntoCarousel,
} from '@/lib/actions/image-actions'
import { readLocalSearchHistory, addLocalSearchHistory, removeLocalSearchHistory } from '@/lib/search-history'
import { createClient } from '@/lib/supabase/client'
import { CldImage } from '@/components/ui/cld-image'
import { formatImageAltText } from '@/lib/seo/image-seo'
import { ImageGridSkeleton } from '@/components/image-skeleton'
import { GalleryCard } from '@/components/gallery-card'
import { shuffleArray, distributeIntoColumns, distributeIntoColumnsIncremental, type MasonryState, heightRatio, applyStoredOrder } from '@/lib/utils'
import { useColumnCount, useGalleryGridSize } from '@/lib/hooks/use-column-count'
import { GridSizeSelector } from '@/components/grid-size-selector'
import { useSearchSuggestions } from '@/lib/queries'
import type { ExtraImageItem } from '@/lib/utils/gallery-photos'
import { scheduleImageViewCount } from '@/lib/utils/view-dedupe'
import { HomeDiscoveryNav, type HomeDiscoveryData } from '@/components/home-discovery-nav'
import { useDiscoveryFilter, mapApiImageToGalleryImage, type ApiGalleryImage } from '@/hooks/use-discovery-filter'

export type GalleryImage = {
  id: string
  title: string
  category: string
  src: string
  extra_images?: ExtraImageItem[]
  ratio: string
  alt_text?: string
  description?: string
  width?: number
  height?: number
  favorites_count?: number
  dislikes_count?: number
  views?: number
  created_at?: string
  category_slug?: string
  model_id?: string
  model_name?: string
  model_slug?: string
  celebrity_name?: string
  celebrity_slug?: string
  creator_name?: string
  creator_slug?: string
  uploader_id?: string | null
  uploader_name?: string | null
  uploader_avatar?: string | null
  uploader_rank_tier?: number | null
  uploader_rank_title?: string | null
  comments_count?: number
  is_recommended?: boolean
}

export type SortOption = 'default' | 'newest' | 'oldest' | 'most_viewed' | 'most_liked'

const SORT_LABELS: Record<SortOption, string> = {
  default: 'Default',
  most_liked: 'Most Liked',
  most_viewed: 'Most Viewed',
  newest: 'Newest',
  oldest: 'Oldest',
}

function getUrlSort(): SortOption {
  if (typeof window === 'undefined') return 'default'
  const s = new URLSearchParams(window.location.search).get('sort')?.toLowerCase()
  if (s === 'oldest') return 'oldest'
  if (s === 'most_viewed' || s === 'most-viewed' || s === 'views' || s === 'popular') return 'most_viewed'
  if (s === 'most_liked' || s === 'most-liked' || s === 'liked' || s === 'likes' || s === 'like') return 'most_liked'
  if (s === 'newest') return 'newest'
  return 'default'
}

// ---------------------------------------------------------------------------
// Utility: read the current ?q= from the browser URL (client-side only)
// ---------------------------------------------------------------------------
function getUrlQuery(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('q')?.trim() ?? ''
}

function getUrlImageId(): string {
  if (typeof window === 'undefined') return ''
  return new URLSearchParams(window.location.search).get('img')?.trim() ?? ''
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
  const state = typeof window.history.state === 'object' && window.history.state !== null ? window.history.state : {}
  window.history.replaceState(state, '', url.toString())
}

function pushImageUrl(imgId: string | null) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  if (imgId) {
    url.searchParams.set('img', imgId)
  } else {
    url.searchParams.delete('img')
  }
  const state = typeof window.history.state === 'object' && window.history.state !== null ? window.history.state : {}
  window.history.replaceState(state, '', url.toString())
}

// ---------------------------------------------------------------------------
// Landing gallery session storage & consistent ordering
// ---------------------------------------------------------------------------
const LANDING_GALLERY_STORAGE_KEY = 'hph_landing_gallery_data'

export function getStoredLandingGallery(): {
  seed?: string
  imageIds?: string[]
  images?: GalleryImage[]
  timestamp?: number
} | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(LANDING_GALLERY_STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveLandingGalleryToStorage(
  seed: string | undefined,
  images: GalleryImage[]
) {
  if (typeof window === 'undefined' || !images || images.length === 0) return
  try {
    const payload = {
      seed,
      imageIds: images.map((img) => img.id),
      images,
      timestamp: Date.now(),
    }
    sessionStorage.setItem(LANDING_GALLERY_STORAGE_KEY, JSON.stringify(payload))
  } catch {
    try {
      sessionStorage.setItem(
        LANDING_GALLERY_STORAGE_KEY,
        JSON.stringify({
          seed,
          imageIds: images.map((img) => img.id),
          timestamp: Date.now(),
        })
      )
    } catch {}
  }
}

// ---------------------------------------------------------------------------
// ExploreApp
// ---------------------------------------------------------------------------
const EMPTY_IMAGES: GalleryImage[] = []
const EMPTY_CATEGORIES: Array<{ id: string; name: string; slug?: string }> = []
const EMPTY_FAVORITES: string[] = []

export function ExploreApp({
  initialImages = EMPTY_IMAGES,
  totalCount,
  gallerySeed,
  initialCategories = EMPTY_CATEGORIES,
  initialFavorites = EMPTY_FAVORITES,
  initialShowFavorites = false,
  isLoggedIn: initialIsLoggedIn = false,
  isAdmin: initialIsAdmin = false,
  headerContent,
  footerContent,
  compactHeader = false,
  discoveryData,
  personalizedFeed = false,
  recommendationUserId,
  children,
  showFooter = true,
}: {
  initialImages?: GalleryImage[];
  totalCount?: number;
  gallerySeed?: string;
  initialCategories?: Array<{ id: string; name: string; slug?: string }>;
  discoveryData?: HomeDiscoveryData;
  initialFavorites?: string[];
  initialShowFavorites?: boolean;
  isLoggedIn?: boolean;
  isAdmin?: boolean;
  /** @deprecated Recommendation system removed */
  personalizedFeed?: boolean;
  /** @deprecated Recommendation system removed */
  recommendationUserId?: string;
  /** Rendered above the gallery (e.g. model/category header) */
  headerContent?: React.ReactNode;
  /** Rendered below the gallery inside main (e.g. SEO text, FAQs) */
  footerContent?: React.ReactNode;
  /** Tighter spacing when a compact header is used (e.g. category detail page).
   *  Defaults to false so existing pages keep their current layout. */
  compactHeader?: boolean;
  children?: React.ReactNode;
  /** Controls whether to render the bottom site-wide Footer */
  showFooter?: boolean;
}) {
  const router = useRouter()
  const pathname = usePathname()
  // ------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------
  const [isLoggedIn, setIsLoggedIn] = useState(initialIsLoggedIn)
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin)
  const canBuildCarousel =
    isAdmin &&
    !children &&
    (pathname.startsWith('/models/') ||
      pathname.startsWith('/celebrity/') ||
      pathname.startsWith('/creator/'))
  const [adminCarouselMode, setAdminCarouselMode] = useState(false)
  const [selectedCarouselImages, setSelectedCarouselImages] = useState<GalleryImage[]>([])
  const [carouselModalOpen, setCarouselModalOpen] = useState(false)
  const [carouselTitle, setCarouselTitle] = useState('')
  const [carouselAltText, setCarouselAltText] = useState('')
  const [carouselKeepOriginals, setCarouselKeepOriginals] = useState(false)
  const [creatingCarousel, setCreatingCarousel] = useState(false)

  useEffect(() => {
    if (!canBuildCarousel) {
      setAdminCarouselMode(false)
      setSelectedCarouselImages([])
      setCarouselModalOpen(false)
    }
  }, [canBuildCarousel])
  const [query, setQuery] = useState('')           // committed search term
  const [input, setInput] = useState('')           // live input value
  const [category, setCategory] = useState('')
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const [showFavorites, setShowFavorites] = useState(initialShowFavorites)
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [sortOpen, setSortOpen] = useState(false)
  const sortDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let isMounted = true
    const supabase = createClient()
    const AUTH_CACHE_KEY = 'hph_auth_hydration_v1'
    const AUTH_CACHE_TTL_MS = 5 * 60 * 1000

    async function syncAuth() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!isMounted || !session?.user) return
        setIsLoggedIn(true)

        const userId = session.user.id
        const metaRole = session.user.user_metadata?.role || session.user.app_metadata?.role
        if (metaRole === 'admin') {
          setIsAdmin(true)
        }

        // Reuse short-lived session cache so route navigation doesn't re-query `profiles` & `favorites`
        let cached: { userId?: string; isAdmin?: boolean; favorites?: string[]; ts?: number } | null = null
        try {
          const raw = sessionStorage.getItem(AUTH_CACHE_KEY)
          if (raw) {
            const parsed = JSON.parse(raw)
            if (parsed?.userId === userId && typeof parsed.ts === 'number' && Date.now() - parsed.ts < AUTH_CACHE_TTL_MS) {
              cached = parsed
            }
          }
        } catch {}

        if (cached) {
          if (cached.isAdmin) setIsAdmin(true)
          if (initialFavorites.length === 0 && Array.isArray(cached.favorites)) {
            setFavorites(cached.favorites)
          }
          return
        }

        let resolvedAdmin = metaRole === 'admin' || initialIsAdmin
        if (!resolvedAdmin && !initialIsLoggedIn) {
          const { data } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', userId)
            .maybeSingle()
          if (isMounted && data?.role === 'admin') {
            resolvedAdmin = true
            setIsAdmin(true)
          }
        }

        let resolvedFavorites = initialFavorites
        if (initialFavorites.length === 0) {
          const { data } = await supabase
            .from('favorites')
            .select('image_id')
            .eq('user_id', userId)
          if (isMounted && data) {
            resolvedFavorites = data.map((f: any) => f.image_id)
            setFavorites(resolvedFavorites)
          }
        }

        try {
          sessionStorage.setItem(
            AUTH_CACHE_KEY,
            JSON.stringify({
              userId,
              isAdmin: resolvedAdmin,
              favorites: resolvedFavorites,
              ts: Date.now(),
            })
          )
        } catch {}
      } catch {}
    }

    syncAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return
      setIsLoggedIn(Boolean(session?.user))
      if (!session?.user) {
        setIsAdmin(false)
        setFavorites([])
        try {
          sessionStorage.removeItem(AUTH_CACHE_KEY)
          sessionStorage.removeItem('hph_user_icon_v1')
        } catch {}
      }
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [initialFavorites.length])

  // Effective gallery images: initialized from initialImages.
  // On landing page ('/'), restores saved session order so back/forward or browsing across pages
  // doesn't re-randomize or rearrange the cards.
  const [effectiveImages, setEffectiveImages] = useState<GalleryImage[]>(() => {
    if (typeof window !== 'undefined' && pathname === '/' && initialImages.length > 0) {
      const stored = getStoredLandingGallery()
      if (stored?.images && stored.images.length >= initialImages.length) {
        return stored.images
      }
      if (stored?.imageIds && stored.imageIds.length > 0) {
        return applyStoredOrder(initialImages, stored.imageIds)
      }
    }
    return initialImages
  })

  const {
    discoverySection,
    discoveryEntitySlug,
    discoveryEntityName,
    loadingDiscoveryPool,
    matchesDiscovery,
    handleSelectDiscoverySection,
    handleSelectDiscoveryEntity,
    clearDiscoveryFilter,
  } = useDiscoveryFilter({
    isLandingFeed: pathname === '/',
    gallerySeed,
    setEffectiveImages,
  })

  useEffect(() => {
    // If children is provided (e.g. /pornstar, /categories, /celebrities, etc.), ExploreApp is only an app shell
    if (children) return

    if (pathname === '/') {
      const stored = getStoredLandingGallery()
      const storedIds = stored?.imageIds
      if (storedIds && storedIds.length > 0 && initialImages.length > 0) {
        setEffectiveImages((prev) => {
          const reordered = applyStoredOrder(initialImages, storedIds)
          if (
            prev.length === reordered.length &&
            prev.every((img, idx) => img.id === reordered[idx]?.id)
          ) {
            return prev
          }
          return reordered
        })
        return
      }
    }

    setEffectiveImages((prev) => {
      if (prev === initialImages || (prev.length === 0 && initialImages.length === 0)) {
        return prev
      }
      return initialImages
    })
  }, [initialImages, pathname, children])

  useEffect(() => {
    if (children) return

    if (pathname === '/' && initialImages.length > 0) {
      const existing = getStoredLandingGallery()
      if (!existing) {
        saveLandingGalleryToStorage(gallerySeed, initialImages)
      }
      if (gallerySeed && typeof document !== 'undefined') {
        const hasCookie = document.cookie
          .split(';')
          .some((c) => c.trim().startsWith('hph_gallery_seed='))
        if (!hasCookie) {
          document.cookie = `hph_gallery_seed=${encodeURIComponent(gallerySeed)}; path=/; SameSite=Lax`
        }
      }
    }
  }, [pathname, gallerySeed, initialImages, children])

  useEffect(() => {
    setSortBy(getUrlSort())
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setSortOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Search results from the server (null = use client-side filter)
  const [searchResults, setSearchResults] = useState<GalleryImage[] | null>(null)
  const [searching, setSearching] = useState(false)
  const searchSeq = useRef(0)

  // Realtime favorite counters (Instagram-style like count per image)
  const allImages = useMemo(() => {
    if (children) return EMPTY_IMAGES
    return [...effectiveImages, ...(searchResults ?? [])]
  }, [children, effectiveImages, searchResults])
  const {
    counts: favoriteCounts,
    applyDelta: applyFavoriteDelta,
    setCount: setFavoriteCount,
  } = useFavoriteCounts(allImages)

  // Suggestion state powered by React Query with 200ms debounce and client caching
  const { data: suggestionData, isFetching: suggestionsLoading } = useSearchSuggestions(input, 200)
  const suggestions = suggestionData ?? []
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)

  // Search history — previous queries shown when the search box is clicked
  // while empty. DB-backed for logged-in users, localStorage for guests.
  const [history, setHistory] = useState<string[]>([])

  // Image viewer
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [viewerImages, setViewerImages] = useState<GalleryImage[]>([])
  const [viewerImageId, setViewerImageId] = useState<string | null>(null)
  const [viewerClosing, setViewerClosing] = useState(false)
  const viewerCloseTimer = useRef<number | null>(null)
  const [visualOrder, setVisualOrder] = useState<number[]>([])
  const galleryRef = useRef<HTMLDivElement>(null)


  const [mobileSidebar, setMobileSidebar] = useState(false)
  const handleCloseMobileDrawer = useCallback(() => {
    setMobileSidebar(false)
  }, [])
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [kbdHint, setKbdHint] = useState('⌘K')

  // Refs
  const searchRef = useRef<HTMLInputElement>(null)
  const searchBoxRef = useRef<HTMLFormElement>(null)
  const searchToggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (mobileSearchOpen) {
      const timer = setTimeout(() => {
        searchRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [mobileSearchOpen])

  const displayedRef = useRef<GalleryImage[]>([])

  const resetToHomeFeed = useCallback(() => {
    setQuery('')
    setInput('')
    setCategory('')
    setShowFavorites(false)
    setSearchResults(null)
    setSortBy('default')
    setMobileSearchOpen(false)
    setSearchOpen(false)
    if (typeof window !== 'undefined') {
      if (window.location.search) {
        window.history.pushState(null, '', '/')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const handleResetHome = () => {
      resetToHomeFeed()
    }
    window.addEventListener('hph-reset-home', handleResetHome)
    return () => window.removeEventListener('hph-reset-home', handleResetHome)
  }, [resetToHomeFeed])

  useEffect(() => {
    setMobileSidebar(false)
  }, [pathname])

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
      setSortBy(getUrlSort())
      if (!q) {
        setSearchResults(null)
      }

      const imgId = getUrlImageId()
      if (imgId) {
        const foundIdx = displayedRef.current.findIndex((img) => img.id === imgId)
        if (foundIdx >= 0) {
          setViewerClosing(false)
          setViewerIndex(foundIdx)
        }
      } else {
        closeViewer()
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

  // Load search history once: DB for logged-in users, localStorage for guests.
  // Best-effort — an empty history simply means no dropdown on empty focus.
  useEffect(() => {
    if (isLoggedIn) {
      getSearchHistory(8)
        .then((res) => {
          if (!res.error && Array.isArray(res.queries)) setHistory(res.queries)
        })
        .catch(() => { })
    } else {
      setHistory(readLocalSearchHistory())
    }
  }, [isLoggedIn])



  // Body scroll lock + Escape / arrow keys are now handled inside ImageViewerModal.

  // Close the search dropdown when clicking outside the search form
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchToggleRef.current && searchToggleRef.current.contains(event.target as Node)) {
        return
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
        setActiveIdx(-1)
        setMobileSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])


  // ------------------------------------------------------------------
  // Handle selecting a suggestion
  // ------------------------------------------------------------------
  function selectSuggestion(label: string) {
    setSearchOpen(false)
    setMobileSearchOpen(false)
    setActiveIdx(-1)
    setInput(label)
    commitSearch(label)
  }

  // ------------------------------------------------------------------
  // Keyboard navigation in the suggestion dropdown
  // ------------------------------------------------------------------
  function handleSearchKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      if (searchOpen || mobileSearchOpen) {
        event.preventDefault()
        setSearchOpen(false)
        setMobileSearchOpen(false)
        setActiveIdx(-1)
      }
      return
    }

    if (!searchOpen || dropdownItems.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIdx((i) => (i + 1) % dropdownItems.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIdx((i) => (i <= 0 ? dropdownItems.length - 1 : i - 1))
    } else if (event.key === 'Enter' && activeIdx >= 0 && activeIdx < dropdownItems.length) {
      event.preventDefault()
      selectSuggestion(dropdownItems[activeIdx])
    }
  }

  // ------------------------------------------------------------------
  // Commit a search (updates state + URL)
  // ------------------------------------------------------------------
  function commitSearch(term: string) {
    const trimmed = term.replace(/\s+/g, ' ').trim()
    setQuery(trimmed)

    // Remember the search for the history dropdown (most-recent-first,
    // case-insensitive dedupe). DB for logged-in users, localStorage for
    // guests. Fire-and-forget — history must never block or break search.
    if (trimmed) {
      if (isLoggedIn) {
        setHistory((prev) => [
          trimmed,
          ...prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase()),
        ].slice(0, 20))
        recordSearchQuery(trimmed).catch(() => { })
      } else {
        setHistory(addLocalSearchHistory(trimmed))
      }
    }

    if (pathname !== '/') {
      if (trimmed) {
        router.push(`/?q=${encodeURIComponent(trimmed)}`)
      } else {
        router.push('/')
      }
    } else {
      pushSearchUrl(trimmed)
      if (!trimmed) setSearchResults(null)
    }
  }

  // ------------------------------------------------------------------
  // Remove one entry from the search history (✕ in the dropdown)
  // ------------------------------------------------------------------
  function removeHistoryItem(term: string) {
    if (isLoggedIn) {
      setHistory((prev) => prev.filter((q) => q !== term))
      deleteSearchHistoryItem(term).catch(() => { })
    } else {
      setHistory(removeLocalSearchHistory(term))
    }
  }

  function handleSortChange(newSort: SortOption) {
    const state = typeof window.history.state === 'object' && window.history.state !== null ? window.history.state : {}
    if (newSort === 'default') {
      // Default button does nothing (does not re-shuffle)
      setSortBy('default')
      const url = new URL(window.location.href)
      url.searchParams.delete('sort')
      window.history.replaceState(state, '', url.toString())
      return
    }
    setSortBy(newSort)
    const url = new URL(window.location.href)
    url.searchParams.set('sort', newSort)
    window.history.replaceState(state, '', url.toString())
  }

  function submitSearch(event: React.FormEvent) {
    event.preventDefault()
    setSearchOpen(false)
    setMobileSearchOpen(false)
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

      ; (async () => {
        try {
          // Ask for one globally ranked candidate page. The previous three-page
          // fan-out repeated candidate generation and could only rank within each
          // page; one response keeps ranking coherent and cacheable.
          const response = await fetch(
            `/api/images?q=${encodeURIComponent(term)}&page=1&limit=300`,
            { signal: controller.signal }
          )
          if (!response.ok) throw new Error(`Search failed (${response.status})`)
          const payload = await response.json()

          // Preserve server rank order while defensively deduplicating by id.
          const byId = new Map<string, GalleryImage>()
          for (const img of (payload.images ?? []) as Array<{
            id: string; title: string | null; description: string | null;
            image_url: string; ratio: string; category: string; width?: number; height?: number;
            favorites_count?: number; category_slug?: string; model_name?: string | null; model_slug?: string | null;
            celebrity_name?: string | null; celebrity_slug?: string | null;
            creator_name?: string | null; creator_slug?: string | null
          }>) {
            if (!byId.has(img.id)) {
              byId.set(img.id, {
                id: img.id,
                title: img.title ?? '',
                category: img.category ?? 'Uncategorized',
                src: img.image_url,
                ratio: img.ratio,
                description: img.description ?? '',
                width: img.width,
                height: img.height,
                favorites_count: img.favorites_count ?? 0,
                dislikes_count: (img as any).dislikes_count ?? 0,
                views: (img as any).views ?? 0,
                created_at: (img as any).created_at ?? undefined,
                category_slug: img.category_slug ?? undefined,
                model_name: img.model_name ?? undefined,
                model_slug: img.model_slug ?? undefined,
                celebrity_name: img.celebrity_name ?? undefined,
                celebrity_slug: img.celebrity_slug ?? undefined,
                creator_name: img.creator_name ?? undefined,
                creator_slug: img.creator_slug ?? undefined,
              })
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
      effectiveImages.filter(
        (image) =>
          (!category || image.category === category) &&
          (!query || matchesQuery(image, query)) &&
          (!showFavorites || favorites.includes(image.id)) &&
          matchesDiscovery(image)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [effectiveImages, category, query, showFavorites, favorites, discoverySection, discoveryEntitySlug]
  )

  // When a search is active, use server results (includes tag matches).
  // Category + favorites filters still apply on top of server results.
  // Otherwise (unscoped home feed) the engine's ranking is merged into the grid
  // so the feed is ordered per user without a dedicated "For You" section.
  const displayed = useMemo(() => {
    const base =
      query.trim() && searchResults
        ? searchResults.filter(
          (image) =>
            (!category || image.category === category) &&
            (!showFavorites || favorites.includes(image.id)) &&
            matchesDiscovery(image)
        )
        : visibleImages

    if (sortBy === 'oldest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeA - timeB
      })
    }
    if (sortBy === 'most_liked') {
      return [...base].sort((a, b) => {
        const lA = favoriteCounts[a.id] ?? a.favorites_count ?? 0
        const lB = favoriteCounts[b.id] ?? b.favorites_count ?? 0
        if (lB !== lA) return lB - lA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'most_viewed') {
      return [...base].sort((a, b) => {
        const vA = a.views ?? 0
        const vB = b.views ?? 0
        if (vB !== vA) return vB - vA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'newest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }

    return base
  }, [
    query,
    searchResults,
    category,
    showFavorites,
    favorites,
    visibleImages,
    sortBy,
    favoriteCounts,
    discoverySection,
    discoveryEntitySlug,
  ])

  useEffect(() => {
    displayedRef.current = displayed
  }, [displayed])

  const hasCheckedInitialImg = useRef(false)
  useEffect(() => {
    if (hasCheckedInitialImg.current) return
    const initialImgId = getUrlImageId()
    if (initialImgId && displayed.length > 0) {
      const foundIdx = displayed.findIndex((img) => img.id === initialImgId)
      if (foundIdx >= 0) {
        hasCheckedInitialImg.current = true
        const snapshot = [...displayed]
        setViewerImages(snapshot)
        setViewerImageId(initialImgId)
        setViewerIndex(foundIdx)

        // Ensure Entry 0 is clean gallery URL so mobile back closes modal instead of leaving site
        if (typeof window !== 'undefined') {
          const baseUrl = new URL(window.location.href)
          baseUrl.searchParams.delete('img')
          window.history.replaceState({}, '', baseUrl.toString())
        }
      }
    }
  }, [displayed])

  // "Surprise Me" shuffle state — null means use the natural `displayed` order
  const [shuffledImages, setShuffledImages] = useState<GalleryImage[] | null>(null)
  const lastFilterRef = useRef({ category, query, showFavorites })

  // Keep shuffle scoped to explicit user actions. If filters change, reset to natural order.
  useEffect(() => {
    const prev = lastFilterRef.current
    const filterChanged =
      prev.category !== category ||
      prev.query !== query ||
      prev.showFavorites !== showFavorites
    lastFilterRef.current = { category, query, showFavorites }

    if (filterChanged && shuffledImages !== null) {
      setShuffledImages(null)
    }
  }, [category, query, showFavorites, shuffledImages])

  useEffect(() => {
    if (shuffledImages !== null) {
      setShuffledImages(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [discoverySection, discoveryEntitySlug])

  const selectedCarouselMap = useMemo(
    () => new Map(selectedCarouselImages.map((img, i) => [img.id, i + 1])),
    [selectedCarouselImages]
  )

  const totalSelectedSlides = useMemo(
    () =>
      selectedCarouselImages.reduce(
        (sum, img) => sum + 1 + (Array.isArray(img.extra_images) ? img.extra_images.length : 0),
        0
      ),
    [selectedCarouselImages]
  )

  const toggleCarouselImageSelect = useCallback((image: GalleryImage) => {
    setSelectedCarouselImages((prev) => {
      if (prev.some((item) => item.id === image.id)) {
        return prev.filter((item) => item.id !== image.id)
      }
      const existingSlides = prev.reduce(
        (sum, img) => sum + 1 + (Array.isArray(img.extra_images) ? img.extra_images.length : 0),
        0
      )
      if (existingSlides >= 20) {
        toast.warning('Maximum 20 photos allowed per carousel')
        return prev
      }
      return [...prev, image]
    })
  }, [])

  function moveCarouselSelection(fromIdx: number, toIdx: number) {
    setSelectedCarouselImages((prev) => {
      if (toIdx < 0 || toIdx >= prev.length) return prev
      const next = [...prev]
      const [moved] = next.splice(fromIdx, 1)
      next.splice(toIdx, 0, moved)
      return next
    })
  }

  function openCarouselModal() {
    if (selectedCarouselImages.length < 2) {
      toast.error('Select at least 2 photos to create a carousel')
      return
    }
    const lead = selectedCarouselImages[0]
    setCarouselTitle(lead?.title || '')
    setCarouselAltText(lead?.alt_text || '')
    setCarouselKeepOriginals(false)
    setCarouselModalOpen(true)
  }

  async function handleCreateCarousel() {
    if (creatingCarousel || selectedCarouselImages.length < 2) return
    setCreatingCarousel(true)
    try {
      const lead = selectedCarouselImages[0]
      const res = await mergeImagesIntoCarousel({
        imageIds: selectedCarouselImages.map((img) => img.id),
        coverImageId: lead.id,
        title: carouselTitle,
        altText: carouselAltText,
        keepOriginals: carouselKeepOriginals,
      })

      if (res.error || !res.success || !res.imageId) {
        toast.error(res.error || 'Failed to create carousel')
        return
      }

      const removedSet = new Set(res.removedIds || [])
      const mergedCard: GalleryImage = {
        ...lead,
        id: res.imageId,
        title: res.title ?? carouselTitle.trim(),
        alt_text: res.altText ?? (carouselAltText.trim() || undefined),
        src: res.primarySlide?.url || lead.src,
        width: res.primarySlide?.width ?? lead.width,
        height: res.primarySlide?.height ?? lead.height,
        extra_images: res.extraImages || [],
      }

      const patchGalleryList = (list: GalleryImage[]): GalleryImage[] => {
        if (carouselKeepOriginals) {
          return [mergedCard, ...list]
        }
        return list
          .filter((img) => !removedSet.has(img.id))
          .map((img) => (img.id === lead.id ? mergedCard : img))
      }

      setEffectiveImages(patchGalleryList)
      setSearchResults((prev) => (prev ? patchGalleryList(prev) : prev))
      setShuffledImages((prev) => (prev ? patchGalleryList(prev) : prev))

      try {
        sessionStorage.removeItem(LANDING_GALLERY_STORAGE_KEY)
      } catch {}

      toast.success(`Created carousel post with ${res.slidesCount} photos!`)
      setCarouselModalOpen(false)
      setSelectedCarouselImages([])
      setAdminCarouselMode(false)
    } catch (err: any) {
      toast.error(err?.message || 'Failed to create carousel')
    } finally {
      setCreatingCarousel(false)
    }
  }

  // Full active image dataset (shuffled or natural order)
  const allCurrentImages = useMemo(() => {
    if (shuffledImages && sortBy === 'default') {
      if (showFavorites) {
        return shuffledImages.filter((img) => favorites.includes(img.id))
      }
      return shuffledImages
    }
    return displayed
  }, [shuffledImages, displayed, sortBy, showFavorites, favorites])

  // Progressive batch loading: render 24 images initially for instant LCP, advance in 36-image chunks
  const INITIAL_BATCH_SIZE = 24
  const BATCH_INCREMENT = 36
  const PREFETCH_BUFFER_THRESHOLD = 48
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)

  // Reset visibleCount whenever the user explicitly changes filters, search, sort, or shuffle
  useEffect(() => {
    setVisibleCount(INITIAL_BATCH_SIZE)
  }, [category, query, showFavorites, sortBy, shuffledImages, discoverySection, discoveryEntitySlug])

  // The slice actually rendered in the DOM
  const renderedImages = useMemo(() => {
    return allCurrentImages.slice(0, visibleCount)
  }, [allCurrentImages, visibleCount])

  // Incremental masonry packing: preserves existing column assignments and element references
  // when cards are appended, completely bypassing virtual DOM diffing on already rendered cards.
  const [gridSize, setGridSize] = useGalleryGridSize()
  const columnCount = useColumnCount(gridSize)
  const masonryStateRef = useRef<MasonryState<GalleryImage> | null>(null)
  const prevItemsRef = useRef<GalleryImage[]>([])

  const imageColumns = useMemo(() => {
    // If the image collection was reset (filters changed, sort changed, search changed),
    // clear the incremental state to re-pack from index 0.
    if (
      !masonryStateRef.current ||
      masonryStateRef.current.columnCount !== columnCount ||
      renderedImages.length < masonryStateRef.current.itemCount ||
      (prevItemsRef.current.length > 0 && renderedImages[0]?.id !== prevItemsRef.current[0]?.id)
    ) {
      masonryStateRef.current = null
    }

    const { columns, state } = distributeIntoColumnsIncremental(
      renderedImages,
      columnCount,
      heightRatio,
      masonryStateRef.current
    )
    masonryStateRef.current = state
    prevItemsRef.current = renderedImages
    return columns
  }, [renderedImages, columnCount])

  const isLandingFeed = pathname === '/'
  // Track pagination from /api/images for the public home feed
  const [page, setPage] = useState(1)
  const [hasMoreFromApi, setHasMoreFromApi] = useState(() => {
    if (!isLandingFeed) return false
    if (totalCount !== undefined) {
      return initialImages.length < totalCount
    }
    return true
  })
  const [loadingMore, setLoadingMore] = useState(false)
  const fetchingRef = useRef(false)
  const allImagesLengthRef = useRef(allCurrentImages.length)
  allImagesLengthRef.current = allCurrentImages.length

  const loadNextPage = useCallback(async () => {
    if (!isLandingFeed || fetchingRef.current || !hasMoreFromApi) return
    if (searchResults !== null || category || showFavorites) return
    fetchingRef.current = true
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const queryParams = new URLSearchParams({
        page: String(nextPage),
        limit: '36',
      })
      if (gallerySeed) queryParams.set('seed', gallerySeed)
      const res = await fetch(`/api/images?${queryParams.toString()}`)
      if (!res.ok) throw new Error('Failed to load next page')
      const data = (await res.json()) as {
        images?: ApiGalleryImage[]
        pagination?: { hasMore?: boolean }
      }
      const newItems: GalleryImage[] = (data.images || []).map(mapApiImageToGalleryImage)

      if (newItems.length > 0) {
        setEffectiveImages((prev) => {
          const ids = new Set(prev.map((i) => i.id))
          const filtered = newItems.filter((i) => !ids.has(i.id))
          const updated = [...prev, ...filtered]
          if (pathname === '/') {
            saveLandingGalleryToStorage(gallerySeed, updated)
          }
          return updated
        })
        setPage(nextPage)
      }
      setHasMoreFromApi(data.pagination?.hasMore ?? (newItems.length === 36))
    } catch (err) {
      console.error('Error loading more images:', err)
    } finally {
      fetchingRef.current = false
      setLoadingMore(false)
    }
  }, [isLandingFeed, hasMoreFromApi, searchResults, category, showFavorites, page, gallerySeed, pathname])

  // Proactive background prefetching: whenever remaining buffer falls below 48, load next API page ahead of scroll
  useEffect(() => {
    if (!isLandingFeed || searchResults !== null || category || showFavorites) return
    if (!hasMoreFromApi || fetchingRef.current) return
    const remaining = effectiveImages.length - visibleCount
    if (remaining < PREFETCH_BUFFER_THRESHOLD) {
      loadNextPage()
    }
  }, [isLandingFeed, visibleCount, effectiveImages.length, hasMoreFromApi, searchResults, category, showFavorites, loadNextPage])

  const hasMoreImages =
    visibleCount < allCurrentImages.length ||
    (isLandingFeed && searchResults === null && !category && !showFavorites && hasMoreFromApi)
  const sentinelRef = useRef<HTMLDivElement>(null)

  // Fast auto-advance helper: safely advance visibleCount with a minimum interval
  const lastAdvanceTimeRef = useRef(0)
  const advanceChunk = useCallback(() => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
    if (now - lastAdvanceTimeRef.current < 80) return
    lastAdvanceTimeRef.current = now
    setVisibleCount((prev) => {
      if (prev >= allImagesLengthRef.current) return prev
      return Math.min(prev + BATCH_INCREMENT, allImagesLengthRef.current)
    })
  }, [])

  // Dual-trigger infinite scroll engine:
  // 1. High-margin IntersectionObserver (1400px rootMargin)
  // 2. Passive RAF-throttled scroll velocity listener for fast momentum flicking
  useEffect(() => {
    if (!hasMoreImages) return

    const sentinel = sentinelRef.current
    if (!sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          advanceChunk()
        }
      },
      { rootMargin: '1400px 0px' }
    )

    observer.observe(sentinel)

    // Passive scroll listener fallback for high-speed flick gestures
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollBottom = window.innerHeight + window.scrollY
          const docHeight = document.documentElement.scrollHeight
          if (docHeight - scrollBottom < 1600) {
            advanceChunk()
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [hasMoreImages, advanceChunk])



  function handleSurpriseMe() {
    setSortBy('default')
    setShuffledImages(shuffleArray(displayed))
    const url = new URL(window.location.href)
    url.searchParams.delete('sort')
    const state = typeof window.history.state === 'object' && window.history.state !== null ? window.history.state : {}
    window.history.replaceState(state, '', url.toString())
  }

  const hasActiveFilters = !!(
    query || category || showFavorites || discoverySection !== 'all' || discoveryEntitySlug
  )
  // Dropdown content: previous searches when the box is clicked while empty,
  // live server suggestions while typing.
  const inputEmpty = !input.trim()
  const visibleHistory = history.slice(0, 8)
  const dropdownItems = inputEmpty ? visibleHistory : suggestions
  const showSuggestionDropdown =
    searchOpen &&
    (inputEmpty ? visibleHistory.length > 0 : suggestionsLoading || suggestions.length > 0)

  // ------------------------------------------------------------------
  // Actions
  // ------------------------------------------------------------------
  function clearAllFilters() {
    setQuery('')
    setInput('')
    setCategory('')
    clearDiscoveryFilter()
    setShowFavorites(false)
    pushSearchUrl('')
  }

  async function handleOpenImage(image: GalleryImage) {
    if (viewerCloseTimer.current) {
      clearTimeout(viewerCloseTimer.current)
      viewerCloseTimer.current = null
    }
    setViewerClosing(false)
    const snapshot = [...allCurrentImages]
    setViewerImages(snapshot)
    setViewerImageId(image.id)
    const idx = snapshot.findIndex((img) => img.id === image.id)
    setViewerIndex(idx >= 0 ? idx : 0)

    // Compute visual left-to-right, top-to-bottom order from DOM positions
    if (galleryRef.current) {
      const articles = Array.from(galleryRef.current.querySelectorAll('article[data-idx]'))
      const positions = articles.map((el) => ({
        idx: parseInt((el as HTMLElement).dataset.idx ?? '0', 10),
        rect: el.getBoundingClientRect(),
      }))
      // Sort by top first (row), then by left (column)
      positions.sort((a, b) => {
        const rowDiff = a.rect.top - b.rect.top
        // treat items within 20px vertical distance as the same row
        if (Math.abs(rowDiff) < 20) return a.rect.left - b.rect.left
        return rowDiff
      })
      setVisualOrder(positions.map((p) => p.idx))
    }

    scheduleImageViewCount(image.id, incrementViewCount)
  }

  async function handleSelectViewerImage(newImage: {
    id: string
    title?: string | null
    category?: string | null
    category_slug?: string | null
    src: string
    ratio?: string
    width?: number
    height?: number
    description?: string | null
    favorites_count?: number
    dislikes_count?: number
    views?: number
    model_name?: string | null
    model_slug?: string | null
    celebrity_name?: string | null
    celebrity_slug?: string | null
    creator_name?: string | null
    creator_slug?: string | null
    created_at?: string
    alt_text?: string | null
  }) {
    if (viewerCloseTimer.current) {
      clearTimeout(viewerCloseTimer.current)
      viewerCloseTimer.current = null
    }
    setViewerClosing(false)
    const list = viewerImages.length > 0 ? viewerImages : displayed
    const existingIdx = list.findIndex((img) => img.id === newImage.id)
    if (existingIdx >= 0) {
      setViewerIndex(existingIdx)
      setViewerImageId(newImage.id)
      pushImageUrl(newImage.id)
      scheduleImageViewCount(newImage.id, incrementViewCount)
      return
    }

    const galleryImg: GalleryImage = {
      id: newImage.id,
      title: newImage.title || '',
      category: newImage.category || 'Uncategorized',
      category_slug: newImage.category_slug || undefined,
      src: newImage.src,
      ratio: newImage.ratio || (newImage.width && newImage.height ? `${newImage.width}/${newImage.height}` : '3/4'),
      width: newImage.width,
      height: newImage.height,
      description: newImage.description || '',
      favorites_count: newImage.favorites_count || 0,
      dislikes_count: newImage.dislikes_count || 0,
      views: newImage.views || 0,
      model_name: newImage.model_name || undefined,
      model_slug: newImage.model_slug || undefined,
      celebrity_name: newImage.celebrity_name || undefined,
      celebrity_slug: newImage.celebrity_slug || undefined,
      creator_name: newImage.creator_name || undefined,
      creator_slug: newImage.creator_slug || undefined,
      created_at: newImage.created_at,
    }

    const currentIdx = viewerIndex !== null && viewerIndex >= 0 ? viewerIndex : list.length - 1
    const nextList = [
      ...list.slice(0, currentIdx + 1),
      galleryImg,
      ...list.slice(currentIdx + 1),
    ]
    setViewerImages(nextList)
    setViewerIndex(currentIdx + 1)
    setViewerImageId(newImage.id)
    pushImageUrl(newImage.id)
    scheduleImageViewCount(newImage.id, incrementViewCount)
  }

  async function handleToggleFavorite(id: string) {
    if (!isLoggedIn) {
      const currentPath = typeof window !== 'undefined' ? (window.location.pathname + window.location.search) : '/'
      toast('Create an account to save photos', {
        action: {
          label: 'Register',
          onClick: () => {
            window.location.href = `/register?redirectTo=${encodeURIComponent(currentPath)}`
          }
        }
      })
      return
    }
    // Optimistic UI
    const wasFavorited = favorites.includes(id)
    const nextFavorites = wasFavorited
      ? favorites.filter((item) => item !== id)
      : [...favorites, id]
    setFavorites(nextFavorites)
    // Optimistic counter (Instagram-style ±1)
    applyFavoriteDelta(id, wasFavorited ? -1 : 1)

    const res = await toggleFavorite(id)
    if (res.error) {
      // Revert on error
      setFavorites((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      )
      applyFavoriteDelta(id, wasFavorited ? 1 : -1)
      toast.error(res.error)
      return
    }
    try {
      const raw = sessionStorage.getItem('hph_auth_hydration_v1')
      if (raw) {
        const parsed = JSON.parse(raw)
        sessionStorage.setItem('hph_auth_hydration_v1', JSON.stringify({ ...parsed, favorites: nextFavorites }))
      }
    } catch {}
    // Reconcile with the authoritative count from the server
    if (typeof res.favoritesCount === 'number') {
      setFavoriteCount(id, res.favoritesCount)
    }


  }

  async function handleDownload(image: { id?: string; src: string; title?: string }) {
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


  function closeViewer() {
    if (viewerCloseTimer.current !== null) return
    setViewerClosing(true)
    pushImageUrl(null)
    viewerCloseTimer.current = window.setTimeout(() => {
      setViewerIndex(null)
      setViewerImageId(null)
      setViewerImages([])
      setViewerClosing(false)
      viewerCloseTimer.current = null
    }, 180)
  }

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-canvas text-foreground" suppressHydrationWarning>
      <Toaster theme="dark" />

      {/* Mobile sidebar drawer */}
      <MobileSidebarDrawer
        categories={initialCategories}
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        activePath={pathname}
        open={mobileSidebar}
        onClose={handleCloseMobileDrawer}
        isFavoritesActive={showFavorites}
        onFavoritesClick={() => setShowFavorites(!showFavorites)}
      />

      {/* ================================================================
          HEADER
      ================================================================ */}
      <header className="sticky top-0 z-40 border-b border-border bg-background md:bg-background/95 md:backdrop-blur-xl">
        <div className="relative flex h-14 w-full items-center justify-between px-4 md:justify-start md:gap-6 md:px-6">
          {/* Hamburger for mobile sidebar */}
          <div className={`flex shrink-0 items-center mr-2.5 sm:mr-3 ${mobileSearchOpen ? 'hidden md:hidden' : ''}`}>
            <HamburgerButton
              onClick={() => setMobileSidebar(true)}
            />
          </div>

          {/* Logo - Centered on mobile in available space, aligned left on desktop */}
          <div className={`flex flex-1 items-center justify-center min-w-0 md:flex-none md:justify-start ${mobileSearchOpen ? 'hidden md:flex' : ''}`}>
            <Link
              href="/"
              title="HotPicsHub home"
              className="flex shrink-0 items-center justify-center whitespace-nowrap select-none"
              aria-label="HotPicsHub home"
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault()
                  resetToHomeFeed()
                }
              }}
            >
              <span
                className="text-base sm:text-lg font-bold tracking-tight uppercase whitespace-nowrap leading-none transition-[filter,color] duration-300 hover:brightness-125"
                style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
              >
                Hot Pics Hub
              </span>
              <span className="inline-flex items-center rounded border border-border/60 bg-muted/60 px-1.5 py-[2px] text-[10px] font-medium text-muted-foreground select-none font-sans ml-1.5 leading-none">
                Beta
              </span>
            </Link>
          </div>

          {/* ── Search form ─────────────────────────────────────────── */}
          <form
            ref={searchBoxRef}
            onSubmit={submitSearch}
            className={
              mobileSearchOpen
                ? 'relative flex w-full items-center gap-2 z-50 md:mx-auto md:max-w-xl'
                : 'relative mx-auto hidden w-full max-w-xl items-center md:flex'
            }
            role="search"
          >
            {/* Mobile back button to close search bar */}
            {mobileSearchOpen && (
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(false)
                  setSearchOpen(false)
                }}
                aria-label="Close search"
                className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground md:hidden"
              >
                <ArrowLeft className="size-5" />
              </button>
            )}

            <div className="relative flex-1 items-center flex">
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
                  // Clicking the search box always opens the dropdown —
                  // recent searches when empty, suggestions while typing.
                  setSearchOpen(true)
                  setActiveIdx(-1)
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search by models or keywords (e.g. Eva Elfie, blonde)..."
                className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-10 pr-10 sm:pr-16 text-sm outline-none transition placeholder:text-muted-foreground/70 hover:border-foreground/15 focus:border-foreground/25 focus:bg-background focus:ring-4 focus:ring-ring/10"
              />

              {/* Clear button (visible on mobile when typing) */}
              {input && (
                <button
                  type="button"
                  onClick={() => {
                    setInput('')
                    searchRef.current?.focus()
                  }}
                  aria-label="Clear search input"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground md:hidden"
                >
                  <X className="size-4" />
                </button>
              )}

              {/* Keyboard shortcut hint (hidden on mobile) */}
              <kbd className="pointer-events-none absolute right-3 hidden select-none items-center gap-0.5 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">
                {kbdHint}
              </kbd>
            </div>

            {/* ── History / suggestion dropdown ───────────────────── */}
            {showSuggestionDropdown && (
              <div
                id="search-suggestions"
                role="listbox"
                aria-label={inputEmpty ? 'Recent searches' : 'Search suggestions'}
                className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-xl"
              >
                {inputEmpty ? (
                  /* Recent searches — previous 8 queries */
                  <>
                    <div className="px-4 pb-1 pt-2.5">
                      <span className="text-xs font-medium text-muted-foreground">
                        Recent searches
                      </span>
                    </div>
                    <ul className="max-h-72 overflow-y-auto pb-1.5">
                      {visibleHistory.map((item, i) => {
                        const active = i === activeIdx
                        return (
                          <li key={item} className="relative">
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => selectSuggestion(item)}
                              onMouseEnter={() => setActiveIdx(i)}
                              className={`flex w-full items-center gap-3 py-2.5 pl-3.5 pr-10 text-left text-sm transition-colors ${active ? 'bg-muted' : 'hover:bg-muted/70'
                                }`}
                            >
                              <Clock className="size-4 shrink-0 text-muted-foreground" />
                              <span className="min-w-0 flex-1 truncate">{item}</span>
                            </button>
                            {/* Sibling (not nested) button so the HTML stays valid */}
                            <button
                              type="button"
                              aria-label={`Remove "${item}" from search history`}
                              onClick={(e) => {
                                e.stopPropagation()
                                removeHistoryItem(item)
                              }}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground/60 transition hover:bg-muted hover:text-foreground"
                            >
                              <X className="size-3.5" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </>
                ) : suggestionsLoading && suggestions.length === 0 ? (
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
                            className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm transition-colors ${active ? 'bg-muted' : 'hover:bg-muted/70'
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
          <div className={`flex shrink-0 items-center gap-2 ${mobileSearchOpen ? 'hidden md:flex' : ''}`}>
            {/* Mobile search icon trigger */}
            <button
              ref={searchToggleRef}
              type="button"
              onClick={() => {
                setMobileSearchOpen(true)
                setSearchOpen(true)
              }}
              aria-label="Search"
              className="grid size-10 min-h-[44px] min-w-[44px] place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95 md:hidden touch-manipulation cursor-pointer"
            >
              <Search className="size-5" />
            </button>

            {isLoggedIn ? (
              <>
                <Link
                  href="/upload"
                  className="hidden md:flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/60 hover:bg-muted text-foreground px-3 py-1.5 text-xs font-semibold transition hover:border-foreground/30 shadow-sm"
                  title="Upload image"
                >
                  <Upload className="size-3.5 text-primary" />
                  <span>Upload</span>
                </Link>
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
                <Link
                  href="/upload"
                  className="hidden md:flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/40 hover:bg-muted text-foreground px-3 py-1.5 text-xs font-semibold transition hover:border-foreground/30"
                  title="Upload image"
                >
                  <Upload className="size-3.5 text-muted-foreground" />
                  <span>Upload</span>
                </Link>
                <Link
                  href="/login"
                  className="grid size-10 min-h-[44px] min-w-[44px] place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground active:scale-95 md:hidden touch-manipulation cursor-pointer"
                  aria-label="Log in"
                >
                  <User className="size-5" />
                </Link>
                <Link href="/login" className="hidden rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground md:inline">
                  Log in
                </Link>
                <Link href="/register" className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 md:inline">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ================================================================
          SIDEBAR + CONTENT WRAPPER
      ================================================================ */}
      <div className="flex w-full">
        {/* Desktop Sidebar (Fixed 72px slot to avoid content reflow; expands above image cards on hover) */}
        <div
          className="hidden md:block shrink-0 sticky top-14 h-[calc(100vh-56px)] z-30 w-[72px]"
        >
          <div className="relative w-full h-full">
            <Sidebar
              categories={initialCategories}
              isLoggedIn={isLoggedIn}
              activePath={pathname}
              isCollapsed={true}
              isFavoritesActive={showFavorites}
              onFavoritesClick={() => setShowFavorites(!showFavorites)}
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          {children ? (
            children
          ) : (
            <>
              {/* Optional header slot (model page, category page, etc.) */}
              {headerContent}

              <main className={compactHeader
                ? 'mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8'
                : headerContent
                  ? 'mx-auto max-w-[1500px] px-3.5 pb-10 pt-1.5 sm:px-6 md:pt-2 md:px-8 md:pb-12'
                  : 'px-4 pb-16 pt-2 md:px-6 md:pt-3'
              }>
                {/* ── Results header ─────────────────────────────────────── */}
                <div className={compactHeader
                  ? 'mb-2 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-end justify-between gap-2.5'
                  : 'mb-2 sm:mb-2.5 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-end justify-between gap-2 sm:gap-2.5'
                }>
                  {(query || category || showFavorites) ? (
                    <div>
                      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl leading-tight">
                        {showFavorites ? 'Your Favorites' : query ? `Search: "${query}"` : category}
                      </h1>
                    </div>
                  ) : !headerContent ? (
                    <div className="min-w-0">
                      <h1 className="text-[19px] font-bold tracking-tight sm:text-2xl md:text-3xl leading-snug break-words min-w-0">
                      Hot Pics Hub &mdash; 1,000 of Free HD Adult Photos &amp; Sexy Celebrity Galleries
                      </h1>
                    </div>
                  ) : null}

                  <div className="w-full sm:w-auto sm:ml-auto flex flex-wrap items-center justify-between sm:justify-end gap-2 sm:gap-2.5">
                    {/* Sort By Dropdown (shown on home page / unscoped feed) */}
                    {!headerContent && (
                      <div className="relative shrink-0" ref={sortDropdownRef}>
                        <button
                          type="button"
                          onClick={() => setSortOpen((prev) => !prev)}
                          className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-muted/60 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
                          aria-label="Sort images by"
                          aria-haspopup="listbox"
                          aria-expanded={sortOpen}
                        >
                          <ArrowUpDown className="size-3.5 text-muted-foreground shrink-0" />
                          <span className="flex items-center gap-1">
                            <span className="hidden sm:inline">Sort:</span>
                            <strong className="font-semibold text-foreground">{SORT_LABELS[sortBy]}</strong>
                          </span>
                          <ChevronDown className={`size-3 shrink-0 transition-transform duration-150 ${sortOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {sortOpen && (
                          <div
                            className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1.5 z-40 w-36 overflow-hidden rounded-xl border border-border/80 bg-popover md:bg-popover/95 p-1 shadow-xl md:backdrop-blur-md animate-in fade-in-0 zoom-in-95"
                            role="listbox"
                          >
                            <button
                              type="button"
                              onClick={() => { handleSortChange('default'); setSortOpen(false); }}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                                sortBy === 'default'
                                  ? 'bg-muted text-foreground'
                                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                              }`}
                              role="option"
                              aria-selected={sortBy === 'default'}
                            >
                              <div className="flex items-center gap-2">
                                <Shuffle className="size-3.5 text-purple-400" />
                                <span>Default</span>
                              </div>
                              {sortBy === 'default' && <Check className="size-3.5 text-foreground" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => { handleSortChange('newest'); setSortOpen(false); }}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                                sortBy === 'newest'
                                  ? 'bg-muted text-foreground'
                                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                              }`}
                              role="option"
                              aria-selected={sortBy === 'newest'}
                            >
                              <div className="flex items-center gap-2">
                                <Clock className="size-3.5 text-muted-foreground" />
                                <span>Newest</span>
                              </div>
                              {sortBy === 'newest' && <Check className="size-3.5 text-foreground" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => { handleSortChange('oldest'); setSortOpen(false); }}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                                sortBy === 'oldest'
                                  ? 'bg-muted text-foreground'
                                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                              }`}
                              role="option"
                              aria-selected={sortBy === 'oldest'}
                            >
                              <div className="flex items-center gap-2">
                                <Clock className="size-3.5 text-blue-400" />
                                <span>Oldest</span>
                              </div>
                              {sortBy === 'oldest' && <Check className="size-3.5 text-foreground" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => { handleSortChange('most_liked'); setSortOpen(false); }}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                                sortBy === 'most_liked'
                                  ? 'bg-muted text-foreground'
                                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                              }`}
                              role="option"
                              aria-selected={sortBy === 'most_liked'}
                            >
                              <div className="flex items-center gap-2">
                                <ThumbsUp className="size-3.5 text-rose-400" />
                                <span>Most Liked</span>
                              </div>
                              {sortBy === 'most_liked' && <Check className="size-3.5 text-foreground" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => { handleSortChange('most_viewed'); setSortOpen(false); }}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition ${
                                sortBy === 'most_viewed'
                                  ? 'bg-muted text-foreground'
                                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                              }`}
                              role="option"
                              aria-selected={sortBy === 'most_viewed'}
                            >
                              <div className="flex items-center gap-2">
                                <Eye className="size-3.5 text-emerald-400" />
                                <span>Most Viewed</span>
                              </div>
                              {sortBy === 'most_viewed' && <Check className="size-3.5 text-foreground" />}
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Grid Size button */}
                    <GridSizeSelector
                      value={gridSize}
                      onChange={setGridSize}
                    />

                    {/* Surprise Me button */}
                    <button
                      type="button"
                      onClick={handleSurpriseMe}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-muted/60 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer"
                      title="Shuffle the gallery order"
                    >
                      <Shuffle className="size-3.5 shrink-0" />
                      <span>Surprise me</span>
                    </button>

                    {/* Admin: Direct Carousel Builder toggle (Pornstar / Celebrity / Creator pages) */}
                    {canBuildCarousel && (
                      <button
                        type="button"
                        onClick={() => {
                          if (adminCarouselMode) {
                            setAdminCarouselMode(false)
                            setSelectedCarouselImages([])
                          } else {
                            setAdminCarouselMode(true)
                          }
                        }}
                        className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring touch-manipulation cursor-pointer ${
                          adminCarouselMode
                            ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                            : 'border-border bg-muted/60 text-muted-foreground hover:border-foreground/20 hover:bg-muted hover:text-foreground'
                        }`}
                        title="Arrange and combine photos into a multi-photo carousel"
                      >
                        <Images className="size-3.5 shrink-0" />
                        <span>{adminCarouselMode ? 'Exit Carousel Mode' : 'Make Carousel'}</span>
                      </button>
                    )}
                    {searching && (
                      <p className="text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Loader2 className="size-3.5 animate-spin" /> Searching…
                        </span>
                      </p>
                    )}
                  </div>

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
                      {showFavorites && pathname !== '/favorites' && (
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
                      {(discoverySection !== 'all' || discoveryEntitySlug) && (
                        <button
                          type="button"
                          onClick={clearDiscoveryFilter}
                          className="flex items-center gap-1.5 rounded-full bg-primary/15 text-primary px-3 py-1.5 text-xs font-medium cursor-pointer"
                        >
                          {discoveryEntityName
                            ? discoveryEntityName
                            : discoverySection === 'pornstar'
                              ? 'Pornstars'
                              : discoverySection === 'bollywood'
                                ? 'Bollywood'
                                : 'Creators'}
                          <X className="size-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* ── Home Discovery Nav Bar (Dropdown + Hashtags / Avatars) ── */}
                {!headerContent && discoveryData && (
                  <HomeDiscoveryNav
                    data={discoveryData}
                    section={discoverySection}
                    activeEntitySlug={discoveryEntitySlug}
                    activeCategory={category}
                    activeQuery={query}
                    loading={loadingDiscoveryPool}
                    onSelectSection={handleSelectDiscoverySection}
                    onSelectEntity={handleSelectDiscoveryEntity}
                    onSelectCategory={(catName) => setCategory(catName)}
                    onQuickSearch={(term) => {
                      setInput(term)
                      setQuery(term)
                      pushSearchUrl(term)
                    }}
                  />
                )}

                {/* ── Masonry gallery (personalized recommendations are
            interleaved seamlessly — no separate section) ─────────── */}
                {searching ? (
                  <ImageGridSkeleton count={12} gridSize={gridSize} />
                ) : (
                  <div ref={galleryRef} className="flex gap-3 touch-pan-y md:gap-4">
                    {imageColumns.map((column, columnIdx) => (
                      <div key={columnIdx} className="flex min-w-0 flex-1 flex-col">
                        {column.map(({ item: image, index: idx }) => (
                          <GalleryCard
                            key={image.id}
                            image={image}
                            idx={idx}
                            isAboveTheFold={idx < 4}
                            isLcp={idx < 2}
                            isFavorite={favorites.includes(image.id)}
                            favoriteCount={favoriteCounts[image.id] ?? image.favorites_count ?? 0}
                            onOpenImage={handleOpenImage}
                            onToggleFavorite={handleToggleFavorite}
                            adminSelectMode={canBuildCarousel && adminCarouselMode}
                            isSelected={selectedCarouselMap.has(image.id)}
                            selectionOrder={selectedCarouselMap.get(image.id) ?? null}
                            onToggleSelect={toggleCarouselImageSelect}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {/* ── Seamless Infinite Scroll Sentinel ─────── */}
                {hasMoreImages && (
                  <div
                    ref={sentinelRef}
                    className="w-full py-8 flex items-center justify-center min-h-[56px]"
                    aria-live="polite"
                  >
                    {loadingMore && (
                      <div className="flex items-center gap-2.5 rounded-full border border-border/60 bg-muted/90 md:bg-muted/70 md:backdrop-blur-md px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm animate-in fade-in duration-200">
                        <div className="size-3.5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                        <span>Loading more photos…</span>
                      </div>
                    )}
                  </div>
                )}

                {/* ── End of Gallery Notice ─────── */}
                {!hasMoreImages && displayed.length > 0 && !searching && (
                  <div className="w-full py-12 flex flex-col items-center justify-center gap-2 text-center text-muted-foreground animate-in fade-in duration-300">
                    <div className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                      <CheckCircle2 className="size-3.5 text-emerald-500" />
                      <span>You&apos;re all caught up</span>
                    </div>
                    <p className="text-xs text-muted-foreground/70">
                      Showing all {displayed.length} photos
                    </p>
                  </div>
                )}

                {/* Non-JS crawler fallback: crawlable links to remaining photos in gallery */}
                {allCurrentImages.length > INITIAL_BATCH_SIZE && (
                  <noscript
                    dangerouslySetInnerHTML={{
                      __html: `<div class="my-6 rounded-lg border border-border/40 p-4 text-xs text-muted-foreground"><p class="mb-2 font-medium text-foreground">More photos in this gallery:</p><div class="flex flex-wrap gap-2">${allCurrentImages
                        .slice(INITIAL_BATCH_SIZE)
                        .map(
                          (img) =>
                            `<a href="/photo/${img.id}" class="underline hover:text-foreground">${
                              (img.title || `${img.category} photo #${img.id.slice(0, 8)}`)
                                .replace(/&/g, '&amp;')
                                .replace(/</g, '&lt;')
                                .replace(/>/g, '&gt;')
                            }</a>`
                        )
                        .join(' ')}</div></div>`,
                    }}
                  />
                )}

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

                {/* Optional SEO footer content (FAQs, rich descriptions, related entities) */}
                {footerContent}
              </main>
            </>
          )}
        </div>{/* end flex-1 */}
      </div>{/* end sidebar wrapper */}

      {/* Site-wide crawlable SEO Footer */}
      {showFooter && pathname !== '/profile' && <Footer />}

      {/* ================================================================
          IMAGE VIEWER MODAL
      ================================================================ */}
      {viewerIndex !== null && (
        <ImageViewerModal
          images={viewerImages.length > 0 ? viewerImages : displayed}
          currentIndex={viewerIndex}
          visualOrder={visualOrder.length > 0 ? visualOrder : undefined}
          onNavigate={async (idx) => {
            setViewerClosing(false)
            setViewerIndex(idx)
            const list = viewerImages.length > 0 ? viewerImages : displayed
            const image = list[idx]
            if (image?.id) {
              setViewerImageId(image.id)
              pushImageUrl(image.id)
            }
            if (!image) return
            scheduleImageViewCount(image.id, incrementViewCount)
          }}
          onSelectImage={handleSelectViewerImage}
          onClose={closeViewer}
          favorites={favorites}
          favoriteCounts={favoriteCounts}
          isLoggedIn={isLoggedIn}
          onToggleFavorite={handleToggleFavorite}
          onDownload={handleDownload}
          isClosing={viewerClosing}
        />
      )}

      {/* ================================================================
          ADMIN: FLOATING DIRECT CAROUSEL BUILDER BAR
      ================================================================ */}
      {canBuildCarousel && adminCarouselMode && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-primary/40 bg-card/95 p-3 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 font-bold text-primary-foreground">
                  <Images className="size-3.5" />
                  Carousel Builder
                </span>
                <span className="text-muted-foreground">
                  {selectedCarouselImages.length === 0
                    ? 'Click any 2+ photos in the gallery to combine them (first selected = Cover).'
                    : `${selectedCarouselImages.length} post${selectedCarouselImages.length === 1 ? '' : 's'} selected (${Math.min(totalSelectedSlides, 20)}/20 slides)`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {selectedCarouselImages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedCarouselImages([])}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setAdminCarouselMode(false)
                    setSelectedCarouselImages([])
                  }}
                  className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={selectedCarouselImages.length < 2}
                  onClick={openCarouselModal}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-40 transition cursor-pointer"
                >
                  <Check className="size-3.5" />
                  Create Carousel ({selectedCarouselImages.length})
                </button>
              </div>
            </div>

            {selectedCarouselImages.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {selectedCarouselImages.map((img, i) => (
                  <div
                    key={img.id}
                    className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-black/50 group/thumb"
                  >
                    <img src={img.src} alt={img.title || 'Selected'} className="h-full w-full object-cover" />
                    <span className="absolute left-0.5 top-0.5 rounded bg-black/80 px-1 text-[9px] font-bold text-white">
                      {i === 0 ? 'Cover' : i + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCarouselImageSelect(img)}
                      aria-label="Remove from carousel"
                      className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-black/80 text-white hover:bg-destructive cursor-pointer"
                    >
                      <X className="size-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================
          ADMIN: CONFIRM & ORDER CAROUSEL MODAL
      ================================================================ */}
      {canBuildCarousel && carouselModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
          onClick={() => !creatingCarousel && setCarouselModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-5 sm:p-6 my-auto shadow-2xl max-h-[90dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border/60 pb-4 mb-4">
              <div>
                <h2 className="text-lg font-bold">Arrange &amp; Create Carousel</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Reorder slides, choose the Cover image, and publish to this profile gallery.
                </p>
              </div>
              <button
                type="button"
                disabled={creatingCarousel}
                onClick={() => setCarouselModalOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Ordered slide grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                {selectedCarouselImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-black/50"
                  >
                    <img src={img.src} alt={img.title || `Slide ${idx + 1}`} className="h-full w-full object-cover" />
                    <span className="absolute left-1.5 top-1.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {idx === 0 ? 'Cover' : `#${idx + 1}`}
                    </span>
                    <button
                      type="button"
                      disabled={creatingCarousel || selectedCarouselImages.length <= 2}
                      onClick={() => toggleCarouselImageSelect(img)}
                      title="Remove slide"
                      className="absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-black/75 text-white hover:bg-destructive disabled:opacity-40 cursor-pointer"
                    >
                      <X className="size-3" />
                    </button>
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-1.5">
                      <div className="flex items-center gap-1">
                        {idx > 0 && (
                          <button
                            type="button"
                            disabled={creatingCarousel}
                            onClick={() => moveCarouselSelection(idx, idx - 1)}
                            className="grid size-6 place-items-center rounded bg-black/75 text-white hover:bg-black cursor-pointer"
                            title="Move left"
                          >
                            <ArrowLeft className="size-3" />
                          </button>
                        )}
                        {idx < selectedCarouselImages.length - 1 && (
                          <button
                            type="button"
                            disabled={creatingCarousel}
                            onClick={() => moveCarouselSelection(idx, idx + 1)}
                            className="grid size-6 place-items-center rounded bg-black/75 text-white hover:bg-black cursor-pointer"
                            title="Move right"
                          >
                            <ArrowRight className="size-3" />
                          </button>
                        )}
                      </div>
                      {idx > 0 && (
                        <button
                          type="button"
                          disabled={creatingCarousel}
                          onClick={() => moveCarouselSelection(idx, 0)}
                          className="inline-flex h-6 items-center gap-0.5 rounded bg-black/75 px-1.5 text-[10px] font-semibold text-white hover:bg-primary cursor-pointer"
                          title="Set as Cover"
                        >
                          <Star className="size-2.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">Carousel Title <span className="text-xs text-muted-foreground font-normal">(Optional)</span></span>
                <input
                  type="text"
                  value={carouselTitle}
                  onChange={(e) => setCarouselTitle(e.target.value)}
                  placeholder="Enter carousel title..."
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium">Alt Text <span className="text-xs text-muted-foreground font-normal">(SEO, Optional)</span></span>
                <input
                  type="text"
                  value={carouselAltText}
                  onChange={(e) => setCarouselAltText(e.target.value)}
                  placeholder="Descriptive alt text for search engines..."
                  className="h-10 rounded-xl border border-input bg-background px-3 text-sm outline-none focus:ring-4 focus:ring-ring/10"
                />
              </label>

              <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={carouselKeepOriginals}
                  onChange={(e) => setCarouselKeepOriginals(e.target.checked)}
                  className="rounded border-input text-primary focus:ring-primary"
                />
                <span>Keep original standalone photos in the gallery as well (default merges them into 1 post)</span>
              </label>

              <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-4">
                <button
                  type="button"
                  disabled={creatingCarousel}
                  onClick={() => setCarouselModalOpen(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:bg-muted cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={creatingCarousel || selectedCarouselImages.length < 2}
                  onClick={handleCreateCarousel}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {creatingCarousel && <Loader2 className="size-3.5 animate-spin" />}
                  <span>Publish Carousel ({Math.min(totalSelectedSlides, 20)} slides)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Admin dashboard
// ---------------------------------------------------------------------------
import { AdminSidebar, AdminMobileNav } from '@/components/admin-nav'
import { AdminUploadChart, type UploadActivityDay } from '@/components/admin-upload-chart'

export type AdminDashboardStats = {
  published: number
  takenDown?: number
  categories?: number
  models?: number
  celebrities?: number
  creators?: number
  tags?: number
  users?: number
}

const uploadButtonClass =
  'inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground transition select-none hover:bg-primary/80 shadow-sm'

export function AdminDashboard({
  stats = { published: 0 },
  libraryActivity = Array(30).fill(0),
  activityData,
  children,
}: {
  stats?: AdminDashboardStats
  libraryActivity?: number[]
  activityData?: UploadActivityDay[]
  children?: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminMobileNav />

      <div className="flex min-h-screen w-full">
        <AdminSidebar />

        {/* Main */}
        <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
          <div className="max-w-7xl w-full mx-auto">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-balance">Studio Dashboard</h1>
              <p className="mt-1 text-sm text-muted-foreground">Platform health, live library counts, and automated ingestion pipelines.</p>
            </div>
            <div className="flex items-center gap-2">
              <a href="/admin/upload" className={uploadButtonClass}>
                <Upload className="size-4" />Upload image
              </a>
              <a href="/admin/bulk-upload" className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 text-sm font-medium transition hover:bg-muted">
                <Layers className="size-4 text-blue-400" />Bulk upload
              </a>
            </div>
          </div>

          {/* Executive Stats Grid */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Live Photos</span>
                <Images className="size-4 text-emerald-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{stats.published.toLocaleString()}</p>
              {stats.takenDown !== undefined && stats.takenDown > 0 ? (
                <p className="mt-1 text-[11px] text-rose-400 font-medium">+{stats.takenDown} taken down</p>
              ) : (
                <p className="mt-1 text-[11px] text-muted-foreground">In public gallery</p>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Accounts</span>
                <Users className="size-4 text-violet-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.users ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Registered users</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Pornstars</span>
                <User className="size-4 text-purple-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.models ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Indexed models</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Celebrities</span>
                <Star className="size-4 text-amber-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.celebrities ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Star profiles</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Creators</span>
                <Video className="size-4 text-pink-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.creators ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Content creators</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Categories</span>
                <Grid3x3 className="size-4 text-blue-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.categories ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Curated genres</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 transition hover:border-foreground/20">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">Search Tags</span>
                <Tags className="size-4 text-indigo-400" />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{(stats.tags ?? 0).toLocaleString()}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Internal keywords</p>
            </div>
          </div>

          {/* Interactive Library Activity & Upload Chart */}
          <div className="mt-8">
            <AdminUploadChart data={activityData} legacyActivity={libraryActivity} />
          </div>

          {children}
          </div>
        </main>
      </div>
    </div>
  )
}
