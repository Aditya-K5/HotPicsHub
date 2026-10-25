'use client'

import React from 'react'
import Link from 'next/link'
import { Bookmark } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { FavoriteCountBadge } from '@/components/favorite-count-badge'
import { UserRankBadge } from '@/components/user-rank-badge'
import { formatImageAltText } from '@/lib/seo/image-seo'
import type { GalleryImage } from '@/components/explore-app'

export interface GalleryCardProps {
  image: GalleryImage
  idx: number
  isAboveTheFold: boolean
  isLcp: boolean
  isFavorite: boolean
  favoriteCount: number
  onOpenImage: (image: GalleryImage) => void
  onToggleFavorite: (id: string) => void
}

export const GalleryCard = React.memo(function GalleryCard({
  image,
  idx,
  isAboveTheFold,
  isLcp,
  isFavorite,
  favoriteCount,
  onOpenImage,
  onToggleFavorite,
}: GalleryCardProps) {
  const itemAspectRatio =
    image.width && image.height && image.width > 0 && image.height > 0
      ? `${image.width} / ${image.height}`
      : image.ratio === 'aspect-[4/3]'
        ? '4 / 3'
        : '3 / 4'

  const descriptiveAlt = formatImageAltText({
    altText: image.alt_text,
    title: image.title,
    modelName: image.model_name,
    categoryName: image.category,
    celebrityName: image.celebrity_name,
    creatorName: image.creator_name,
    id: image.id,
  })

  // Cap thumbnail dimension for gallery masonry cards (~175px mobile, max ~320px desktop).
  // Even at 2x DPR, 600px width delivers razor-sharp HD while preventing multi-megabyte payloads.
  const thumbWidth = Math.min(image.width || 600, 600)
  const thumbHeight =
    image.width && image.height
      ? Math.round(thumbWidth * (image.height / image.width))
      : image.ratio === 'aspect-[4/3]'
        ? Math.round(thumbWidth * 0.75)
        : Math.round(thumbWidth * 1.33)

  return (
    <article
      data-idx={idx}
      data-image-id={image.id}
      className={`group relative mb-3 break-inside-avoid overflow-hidden rounded-[16px] border border-border/60 [@media(hover:hover)]:transition-colors [@media(hover:hover)]:duration-200 [@media(hover:hover)]:hover:border-foreground/15 md:mb-4 ${
        !isAboveTheFold ? 'gallery-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
    >
      <Link
        href={`/photo/${image.id}`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
            return
          }
          event.preventDefault()
          onOpenImage(image)
        }}
        aria-label={`View ${descriptiveAlt}`}
        title={descriptiveAlt}
        className="relative block w-full cursor-pointer bg-muted/20 p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2"
        style={{ aspectRatio: itemAspectRatio }}
      >
        <CldImage
          src={image.src}
          alt={descriptiveAlt}
          width={thumbWidth}
          height={thumbHeight}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px"
          className="h-full w-full object-contain [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-200 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
          priority={isLcp}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          decoding="async"
          format="auto"
          quality="auto"
        />
      </Link>
      {/* Community Uploader attribution pill */}
      {image.uploader_id && image.uploader_name && (
        <Link
          href={`/user/${image.uploader_id}`}
          onClick={(e) => e.stopPropagation()}
          className="absolute left-2.5 top-2.5 sm:left-3 sm:top-3 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/90 md:bg-black/65 md:backdrop-blur-md px-2 py-1 text-xs font-medium text-white shadow-sm transition hover:bg-black/85 hover:border-white/40 max-w-[140px] sm:max-w-[175px] group/uploader"
          title={`Uploaded by ${image.uploader_name}`}
        >
          {image.uploader_avatar ? (
            <img
              src={image.uploader_avatar}
              alt={image.uploader_name}
              className="size-4 rounded-full object-cover shrink-0 ring-1 ring-white/30"
            />
          ) : (
            <span className="size-4 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 text-[9px] text-white flex items-center justify-center font-bold shrink-0">
              {image.uploader_name[0].toUpperCase()}
            </span>
          )}
          <span className="truncate text-[10px] sm:text-[11px] font-medium text-white/95 group-hover/uploader:text-rose-300 transition-colors">
            {image.uploader_name}
          </span>
          {image.uploader_rank_tier ? (
            <UserRankBadge
              tier={image.uploader_rank_tier}
              title={image.uploader_rank_title ?? undefined}
              size="xs"
              className="hidden sm:inline-flex shrink-0 !py-0 !px-1 text-[8px]"
            />
          ) : null}
        </Link>
      )}

      <button
        onClick={(event) => {
          event.stopPropagation()
          onToggleFavorite(image.id)
        }}
        aria-label={isFavorite ? 'Remove from saved' : 'Save photo'}
        title={isFavorite ? 'Saved' : 'Save'}
        className={`absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full border border-border/40 bg-background/95 md:bg-background/85 md:backdrop-blur transition duration-200 focus-visible:opacity-100 ${
          isFavorite
            ? 'text-amber-500 opacity-100 shadow-sm'
            : 'text-foreground opacity-100 hover:text-amber-500 md:opacity-60 md:group-hover:opacity-100'
        }`}
      >
        <Bookmark className={`size-4 ${isFavorite ? 'fill-current text-amber-500' : ''}`} />
      </button>

      {/* Instagram-style favorite counter + contextual person (celebrity, creator, model) links */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-1.5 pointer-events-none">
        <FavoriteCountBadge
          count={favoriteCount}
          views={image.views ?? 0}
          dislikes={image.dislikes_count ?? 0}
          comments={image.comments_count ?? 0}
          className="pointer-events-auto"
        />
        {(image.model_name || image.celebrity_name || image.creator_name) && (
          <div className="flex items-center gap-1 overflow-hidden pointer-events-auto">
            {image.celebrity_name && image.celebrity_slug && (
              <Link
                href={`/celebrity/${image.celebrity_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.celebrity_name}
              >
                {image.celebrity_name}
              </Link>
            )}
            {image.creator_name && image.creator_slug && (
              <Link
                href={`/creator/${image.creator_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.creator_name}
              >
                {image.creator_name}
              </Link>
            )}
            {image.model_name && image.model_slug && (
              <Link
                href={`/models/${image.model_slug}`}
                onClick={(e) => e.stopPropagation()}
                className="rounded-md bg-background/95 md:bg-background/85 md:backdrop-blur px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground hover:bg-background transition border border-border/50 truncate max-w-[72px] sm:max-w-[100px]"
                title={image.model_name}
              >
                {image.model_name}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}, (prev, next) => {
  return (
    prev.image.id === next.image.id &&
    prev.isFavorite === next.isFavorite &&
    prev.favoriteCount === next.favoriteCount &&
    prev.image.views === next.image.views &&
    prev.image.dislikes_count === next.image.dislikes_count &&
    prev.image.comments_count === next.image.comments_count &&
    prev.image.uploader_id === next.image.uploader_id &&
    prev.idx === next.idx &&
    prev.isAboveTheFold === next.isAboveTheFold &&
    prev.isLcp === next.isLcp &&
    prev.onOpenImage === next.onOpenImage &&
    prev.onToggleFavorite === next.onToggleFavorite
  )
})
