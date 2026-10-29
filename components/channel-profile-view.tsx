'use client'

import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Tv,
  Video,
  User,
  Users,
  Sparkles,
  ExternalLink,
  X,
  Filter,
  Check,
  ArrowUpDown,
  ChevronDown,
  Layers,
  ArrowRight,
  Share2,
  Calendar,
  Image as ImageIcon,
} from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ProfileAboutCard } from '@/components/profile-about-card'
import { CreatorSimilarNav } from '@/components/creator-similar-nav'
import { FAQSection, type FAQItem } from '@/components/seo/faq-section'
import { GalleryCard } from '@/components/gallery-card'
import { ImageViewerModal } from '@/components/image-viewer-modal'
import { GridSizeSelector } from '@/components/grid-size-selector'
import { useColumnCount, useGalleryGridSize } from '@/lib/hooks/use-column-count'
import { useFavoriteCounts } from '@/lib/hooks/use-favorite-counts'
import { distributeIntoColumns, heightRatio } from '@/lib/utils'
import { toggleFavorite } from '@/lib/actions/image-actions'
import { toast } from 'sonner'
import type { GalleryImage, SortOption } from '@/components/explore-app'
import type { CreatorListItem, ChannelFeaturedModel } from '@/lib/data/gallery-queries'
import { parseDescription } from '@/lib/utils/parse-profile-description'

export interface ChannelProfileViewProps {
  channel: {
    id: string
    name: string
    slug: string
    description?: string | null
    thumbnail_url?: string | null
    seo_title?: string | null
    seo_description?: string | null
    created_at?: string | null
    last_uploaded_at?: string | null
  }
  initialImages: GalleryImage[]
  featuredModels: ChannelFeaturedModel[]
  allChannels?: CreatorListItem[]
  initialFavorites?: string[]
  isLoggedIn?: boolean
  isAdmin?: boolean
  categories?: Array<{ id: string; name: string; slug?: string }>
}

const SORT_LABELS: Record<SortOption, string> = {
  default: 'Default',
  newest: 'Newest',
  oldest: 'Oldest',
  most_liked: 'Most Liked',
  most_viewed: 'Most Viewed',
}

export function ChannelProfileView({
  channel,
  initialImages,
  featuredModels = [],
  allChannels = [],
  initialFavorites = [],
  isLoggedIn = false,
  isAdmin = false,
  categories = [],
}: ChannelProfileViewProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const galleryRef = useRef<HTMLDivElement>(null)

  // 1. Performer / Star filtering state
  const initialStar = searchParams?.get('star')?.trim() || null
  const [selectedModelSlug, setSelectedModelSlug] = useState<string | null>(initialStar)

  // 2. Sort & Grid state
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [sortOpen, setSortOpen] = useState(false)
  const sortDropdownRef = useRef<HTMLDivElement>(null)
  const [gridSize, setGridSize] = useGalleryGridSize()
  const columnCount = useColumnCount(gridSize)

  // 3. Favorites state
  const [favorites, setFavorites] = useState<string[]>(initialFavorites)
  const {
    counts: favoriteCounts,
    applyDelta: applyFavoriteDelta,
  } = useFavoriteCounts(initialImages)

  // 4. Lightbox image viewer state
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [viewerImages, setViewerImages] = useState<GalleryImage[]>([])

  // Parse bio description
  const { stats, text: bioText } = useMemo(
    () => parseDescription(channel.description || ''),
    [channel.description]
  )

  // Close sort dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(e.target as Node)) {
        setSortOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Aggregate models from both server featuredModels and any models present in initialImages
  const allChannelModels = useMemo(() => {
    const modelMap = new Map<
      string,
      {
        id?: string
        name: string
        slug: string
        thumbnail_url?: string | null
        pornhub_rank?: number | null
        photo_count: number
      }
    >()

    // Seed from featuredModels (server-queried)
    for (const fm of featuredModels) {
      modelMap.set(fm.slug, {
        id: fm.id,
        name: fm.name,
        slug: fm.slug,
        thumbnail_url: fm.thumbnail_url,
        pornhub_rank: fm.pornhub_rank,
        photo_count: fm.photo_count,
      })
    }

    // Inspect initialImages to detect any photo counts or models not yet in the DB map
    for (const img of initialImages) {
      if (img.model_slug && img.model_name) {
        const existing = modelMap.get(img.model_slug)
        if (existing) {
          if (!existing.thumbnail_url && img.src) {
            existing.thumbnail_url = img.src
          }
        } else {
          modelMap.set(img.model_slug, {
            id: img.model_id,
            name: img.model_name,
            slug: img.model_slug,
            thumbnail_url: img.src || null,
            photo_count: 0,
          })
        }
      }
    }

    // Recalculate true photo counts from actual initialImages
    for (const model of modelMap.values()) {
      const actualCount = initialImages.filter(
        (img) =>
          img.model_slug === model.slug ||
          (img.model_name && img.model_name.toLowerCase() === model.name.toLowerCase()) ||
          img.title.toLowerCase().includes(model.name.toLowerCase())
      ).length
      if (actualCount > 0) {
        model.photo_count = actualCount
      }
    }

    // Filter out zero-photo entries and sort by photo_count descending
    return Array.from(modelMap.values())
      .filter((m) => m.photo_count > 0)
      .sort((a, b) => b.photo_count - a.photo_count)
  }, [featuredModels, initialImages])

  // Active selected model details
  const activeModel = useMemo(() => {
    if (!selectedModelSlug) return null
    return allChannelModels.find((m) => m.slug === selectedModelSlug) || null
  }, [selectedModelSlug, allChannelModels])

  // Filter images by selected pornstar
  const filteredImages = useMemo(() => {
    if (!selectedModelSlug || !activeModel) {
      return initialImages
    }
    const slug = selectedModelSlug.toLowerCase()
    const name = activeModel.name.toLowerCase()

    return initialImages.filter((img) => {
      if (img.model_slug && img.model_slug.toLowerCase() === slug) return true
      if (img.model_name && img.model_name.toLowerCase() === name) return true
      if (img.title && img.title.toLowerCase().includes(name)) return true
      return false
    })
  }, [initialImages, selectedModelSlug, activeModel])

  // Sort images
  const sortedImages = useMemo(() => {
    const list = [...filteredImages]
    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    } else if (sortBy === 'oldest') {
      list.sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime())
    } else if (sortBy === 'most_liked') {
      list.sort((a, b) => (favoriteCounts[b.id] ?? b.favorites_count ?? 0) - (favoriteCounts[a.id] ?? a.favorites_count ?? 0))
    } else if (sortBy === 'most_viewed') {
      list.sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    }
    return list
  }, [filteredImages, sortBy, favoriteCounts])

  // Masonry distribution
  const columns = useMemo(() => {
    return distributeIntoColumns(sortedImages, columnCount, (img) => heightRatio(img))
  }, [sortedImages, columnCount])

  // Select performer handler
  const handleSelectModel = useCallback(
    (slug: string | null) => {
      setSelectedModelSlug(slug)
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href)
        if (slug) {
          url.searchParams.set('star', slug)
        } else {
          url.searchParams.delete('star')
        }
        window.history.replaceState({}, '', url.toString())
      }
      // Smooth scroll to gallery
      if (galleryRef.current) {
        galleryRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    []
  )

  // Toggle favorite handler
  const handleToggleFavorite = useCallback(
    async (id: string) => {
      if (!isLoggedIn) {
        toast.error('Please log in to save favorites')
        return
      }
      const isFav = favorites.includes(id)
      setFavorites((prev) => (isFav ? prev.filter((fid) => fid !== id) : [...prev, id]))
      applyFavoriteDelta(id, isFav ? -1 : 1)
      try {
        await toggleFavorite(id)
      } catch {
        // Rollback on network failure
        setFavorites((prev) => (isFav ? [...prev, id] : prev.filter((fid) => fid !== id)))
        applyFavoriteDelta(id, isFav ? 1 : -1)
      }
    },
    [isLoggedIn, favorites, applyFavoriteDelta]
  )

  // Open viewer modal
  const handleOpenImage = useCallback(
    (img: GalleryImage) => {
      const idx = sortedImages.findIndex((item) => item.id === img.id)
      if (idx !== -1) {
        setViewerImages(sortedImages)
        setViewerIndex(idx)
      }
    },
    [sortedImages]
  )

  // Download image handler
  const handleDownload = useCallback((img: any) => {
    const link = document.createElement('a')
    link.href = img.src
    link.download = `${img.title || 'photo'}.jpg`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }, [])

  // Related channels
  const relatedChannels = useMemo(
    () => (allChannels || []).filter((c) => c.slug !== channel.slug).slice(0, 16),
    [allChannels, channel.slug]
  )

  // Distinct categories in this channel
  const channelCategories = useMemo(
    () =>
      Array.from(
        new Map(
          initialImages
            .filter((img) => img.category && img.category_slug)
            .map((img) => [img.category_slug, { name: img.category, slug: img.category_slug! }])
        ).values()
      ),
    [initialImages]
  )

  // FAQ Items
  const faqItems: FAQItem[] = useMemo(
    () => [
      {
        question: `How many photos and galleries of ${channel.name} are available?`,
        answer: `HotPicsHub currently features ${initialImages.length} high-resolution nude photos and exclusive sex galleries from ${channel.name}, regularly updated with fresh content.`,
      },
      {
        question: `Which pornstars perform for ${channel.name}?`,
        answer:
          allChannelModels.length > 0
            ? `${channel.name} features ${allChannelModels.length} popular pornstars including ${allChannelModels
                .slice(0, 6)
                .map((m) => m.name)
                .join(', ')}.`
            : `Multiple verified adult performers and top pornstars are featured in ${channel.name}'s productions.`,
      },
      {
        question: `Can I view and download ${channel.name} photos for free?`,
        answer: `Yes, all ${channel.name} high-definition photo sets and images on HotPicsHub are completely free to view in full resolution and download without paywalls or subscriptions.`,
      },
      ...(channelCategories.length > 0
        ? [
            {
              question: `What themes and categories does ${channel.name} cover?`,
              answer: `${channel.name} photo sets span multiple categories including ${channelCategories
                .map((c) => c.name)
                .join(', ')}.`,
            },
          ]
        : []),
    ],
    [channel.name, initialImages.length, allChannelModels, channelCategories]
  )

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── CHANNEL HEADER ────────────────────────────────────────── */}
      <header className="border-b border-border/60 bg-card/40 backdrop-blur-sm">
        <div className="mx-auto max-w-[1500px] px-3.5 py-2.5 sm:px-6 md:px-8 md:py-3.5">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Channels', href: '/channels' },
              { name: channel.name },
            ]}
            className="mb-1.5 sm:mb-2"
          />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            {/* Studio Identity */}
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div className="relative shrink-0 overflow-hidden rounded-xl border-2 border-border/80 bg-muted shadow-md size-16 sm:size-[72px] md:size-20">
                {channel.thumbnail_url ? (
                  <CldImage
                    src={channel.thumbnail_url}
                    alt={`${channel.name} channel logo`}
                    fill
                    sizes="80px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-pink-400">
                    <Tv className="size-7 sm:size-8" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground truncate">
                    {channel.name}
                  </h1>
                  <VerifiedBadge className="size-4 sm:size-5" />
                  <span className="inline-flex items-center gap-1 rounded-md bg-pink-500/15 px-2 py-0.5 text-xs text-pink-300 border border-pink-500/30 font-semibold shadow-sm">
                    <Tv className="size-3 text-pink-400" />
                    Studio Channel
                  </span>
                </div>

                {/* Key Metrics Bar */}
                <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <ImageIcon className="size-3.5 text-pink-500" />
                    {initialImages.length} {initialImages.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                  <span className="text-border">•</span>
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <Users className="size-3.5 text-purple-400" />
                    {allChannelModels.length}{' '}
                    {allChannelModels.length === 1 ? 'Pornstar' : 'Pornstars'}
                  </span>
                  {channel.last_uploaded_at && (
                    <>
                      <span className="text-border">•</span>
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Calendar className="size-3.5" />
                        Updated{' '}
                        {new Intl.DateTimeFormat('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        }).format(new Date(channel.last_uploaded_at))}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* About / Bio Box */}
            <div className="lg:max-w-md shrink-0">
              <ProfileAboutCard name={channel.name} stats={stats} text={bioText} />
            </div>
          </div>

          {/* Similar Studios Carousel */}
          {relatedChannels.length > 0 && (
            <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-border/40">
              <CreatorSimilarNav creators={relatedChannels} />
            </div>
          )}
        </div>
      </header>

      {/* ── FEATURED PORNSTARS IN THIS CHANNEL ─────────────────────── */}
      {allChannelModels.length > 0 && (
        <section className="border-b border-border/60 bg-muted/10 py-3 sm:py-3.5">
          <div className="mx-auto max-w-[1500px] px-3.5 sm:px-6 md:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold tracking-tight text-foreground flex items-center gap-1.5">
                    <Sparkles className="size-3.5 sm:size-4 text-pink-500" />
                    Porn Stars in {channel.name} ({allChannelModels.length})
                  </h2>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Click on any performer to view her respected photos for this studio.
                </p>
              </div>

              {selectedModelSlug && (
                <button
                  type="button"
                  onClick={() => handleSelectModel(null)}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-muted hover:bg-muted/80 text-foreground border border-border/60 transition"
                >
                  <X className="size-3" />
                  Show All Channel Photos
                </button>
              )}
            </div>

            {/* Performer Cards Horizontal Scroller / Grid */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-muted-foreground/20">
              {allChannelModels.map((star) => {
                const isSelected = selectedModelSlug === star.slug
                return (
                  <div
                    key={star.slug}
                    onClick={() => handleSelectModel(isSelected ? null : star.slug)}
                    className={`group relative flex items-center gap-3 p-2 rounded-xl border transition-all cursor-pointer shrink-0 w-[200px] sm:w-[220px] select-none ${
                      isSelected
                        ? 'bg-pink-500/15 border-pink-500 ring-2 ring-pink-500/40 shadow-md shadow-pink-500/15'
                        : 'bg-card/70 hover:bg-muted/70 border-border/60 hover:border-pink-500/40'
                    }`}
                  >
                    {/* Model Avatar */}
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border/80 bg-muted">
                      {star.thumbnail_url ? (
                        <CldImage
                          src={star.thumbnail_url}
                          alt={star.name}
                          fill
                          sizes="48px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                          <User className="size-5" />
                        </div>
                      )}
                      {isSelected && (
                        <div className="absolute inset-0 bg-pink-500/30 flex items-center justify-center">
                          <Check className="size-4 text-white stroke-[3]" />
                        </div>
                      )}
                    </div>

                    {/* Star Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p
                          className={`text-xs sm:text-sm font-semibold truncate ${
                            isSelected ? 'text-pink-400' : 'text-foreground group-hover:text-pink-400'
                          }`}
                        >
                          {star.name}
                        </p>
                        <VerifiedBadge className="size-3 shrink-0" />
                      </div>
                      <div className="mt-0.5 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="font-medium">
                          {star.photo_count} {star.photo_count === 1 ? 'pic' : 'pics'}
                        </span>
                        <Link
                          href={`/models/${star.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          title={`View ${star.name}'s full profile`}
                          className="text-muted-foreground/60 hover:text-foreground hover:scale-110 transition p-0.5"
                        >
                          <ExternalLink className="size-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── PHOTO GALLERY SECTION ──────────────────────────────────── */}
      <main ref={galleryRef} className="mx-auto max-w-[1500px] px-3.5 pb-10 pt-2.5 sm:px-6 md:px-8 md:pb-12 md:pt-3">
        {/* Interactive Filter Bar & Controls */}
        <div className="mb-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3 border-b border-border/40 pb-2.5">
          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
            <button
              type="button"
              onClick={() => handleSelectModel(null)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                selectedModelSlug === null
                  ? 'bg-pink-600 text-white shadow-sm'
                  : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              All Photos ({initialImages.length})
            </button>

            {allChannelModels.slice(0, 10).map((star) => {
              const active = selectedModelSlug === star.slug
              return (
                <button
                  key={star.slug}
                  type="button"
                  onClick={() => handleSelectModel(active ? null : star.slug)}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    active
                      ? 'bg-pink-600 text-white shadow-sm font-semibold'
                      : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{star.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active ? 'bg-black/30 text-white' : 'bg-background/80 text-muted-foreground'
                    }`}
                  >
                    {star.photo_count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Toolbar: Sort Dropdown & Grid Size Selector */}
          <div className="flex items-center gap-2.5 self-end md:self-auto shrink-0">
            {/* Sort Dropdown */}
            <div className="relative" ref={sortDropdownRef}>
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-foreground/20 hover:bg-muted hover:text-foreground active:scale-95"
                aria-label="Sort images by"
              >
                <ArrowUpDown className="size-3.5 text-muted-foreground" />
                <span>
                  Sort: <strong className="font-semibold text-foreground">{SORT_LABELS[sortBy]}</strong>
                </span>
                <ChevronDown className={`size-3 transition-transform duration-150 ${sortOpen ? 'rotate-180' : ''}`} />
              </button>

              {sortOpen && (
                <div className="absolute right-0 top-full mt-1.5 z-40 w-36 overflow-hidden rounded-xl border border-border/80 bg-popover p-1 shadow-xl animate-in fade-in-0 zoom-in-95">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setSortBy(option)
                        setSortOpen(false)
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                        sortBy === option
                          ? 'bg-primary/10 font-semibold text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <span>{SORT_LABELS[option]}</span>
                      {sortBy === option && <Check className="size-3 text-primary shrink-0" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grid Size Selector */}
            <GridSizeSelector value={gridSize} onChange={setGridSize} />
          </div>
        </div>

        {/* Active Model Indicator Banner */}
        {activeModel && (
          <div className="mb-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl sm:rounded-2xl border border-pink-500/30 bg-pink-500/10 p-2.5 sm:px-3.5 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <div className="relative size-8 rounded-full overflow-hidden shrink-0 border border-pink-500/40">
                {activeModel.thumbnail_url ? (
                  <CldImage
                    src={activeModel.thumbnail_url}
                    alt={activeModel.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-pink-600 text-white font-bold text-xs">
                    {activeModel.name.slice(0, 1)}
                  </div>
                )}
              </div>
              <p className="text-foreground">
                Showing{' '}
                <strong className="text-pink-400 font-semibold">
                  {filteredImages.length} {filteredImages.length === 1 ? 'photo' : 'photos'}
                </strong>{' '}
                of <strong className="text-white font-bold">{activeModel.name}</strong> for{' '}
                <span className="font-semibold text-foreground">{channel.name}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={`/models/${activeModel.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-pink-600 hover:bg-pink-700 px-3 py-1 text-xs font-semibold text-white transition shadow-sm"
              >
                View Full {activeModel.name} Profile
                <ArrowRight className="size-3" />
              </Link>
              <button
                type="button"
                onClick={() => handleSelectModel(null)}
                className="rounded-full border border-border bg-background/80 hover:bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition"
              >
                ✕ Clear
              </button>
            </div>
          </div>
        )}

        {/* Masonry Columns */}
        {sortedImages.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-border/80">
            <Tv className="size-12 text-muted-foreground/40 mb-3" />
            <h3 className="text-lg font-semibold text-foreground">No photos found</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-md">
              {activeModel
                ? `No photos found for ${activeModel.name} in this channel.`
                : 'No photos have been uploaded to this channel yet.'}
            </p>
            {activeModel && (
              <button
                type="button"
                onClick={() => handleSelectModel(null)}
                className="mt-4 px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-semibold hover:bg-pink-700 transition"
              >
                View All {channel.name} Photos
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-3 sm:gap-4" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
            {columns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3 sm:gap-4">
                {col.map(({ item: img, index: itemIdx }) => (
                  <div key={img.id} className="relative group">
                    <GalleryCard
                      image={img}
                      idx={itemIdx}
                      isAboveTheFold={itemIdx < columnCount * 2}
                      isLcp={itemIdx === 0 && colIdx === 0}
                      isFavorite={favorites.includes(img.id)}
                      favoriteCount={favoriteCounts[img.id] ?? img.favorites_count ?? 0}
                      onOpenImage={handleOpenImage}
                      onToggleFavorite={handleToggleFavorite}
                    />

                    {/* Performer pill badge on card if model is tagged */}
                    {img.model_name && img.model_slug && (
                      <div className="absolute top-2 left-2 z-10 pointer-events-auto">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSelectModel(img.model_slug!)
                          }}
                          className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-md border shadow-md transition ${
                            selectedModelSlug === img.model_slug
                              ? 'bg-pink-600 text-white border-pink-400'
                              : 'bg-black/75 hover:bg-black text-pink-300 hover:text-pink-200 border-pink-500/40'
                          }`}
                          title={`Filter photos of ${img.model_name}`}
                        >
                          <User className="size-2.5" />
                          <span className="truncate max-w-[120px]">{img.model_name}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* ── FOOTER: CATEGORIES & FAQS ────────────────────────────── */}
        <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
          {channelCategories.length > 0 && (
            <section className="rounded-xl sm:rounded-2xl border border-border/60 bg-muted/20 p-3.5 sm:p-4 md:p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 sm:mb-2.5">
                Browse {channel.name} by Category
              </h2>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {channelCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted hover:border-foreground/30 transition"
                  >
                    {cat.name} Pics
                  </Link>
                ))}
              </div>
            </section>
          )}

          <FAQSection items={faqItems} title={`${channel.name} — Frequently Asked Questions`} />
        </div>
      </main>

      {/* ── FULL SCREEN LIGHTBOX VIEWER ────────────────────────────── */}
      {viewerIndex !== null && (
        <ImageViewerModal
          images={viewerImages}
          currentIndex={viewerIndex}
          onNavigate={(newIdx) => setViewerIndex(newIdx)}
          onClose={() => setViewerIndex(null)}
          favorites={favorites}
          favoriteCounts={favoriteCounts}
          isLoggedIn={isLoggedIn}
          onToggleFavorite={handleToggleFavorite}
          onDownload={handleDownload}
        />
      )}
    </div>
  )
}
