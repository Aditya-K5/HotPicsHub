'use client'

import Link from 'next/link'
import { Sparkles, User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'

export type CelebrityCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
}

export function CelebrityCard({
  celebrity,
  isPriority = false,
  isAboveTheFold = true,
}: {
  celebrity: CelebrityCardData
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  return (
    <Link
      href={`/celebrity/${celebrity.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] border border-border/40 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:border-foreground/20 [@media(hover:hover)]:hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'celebrity-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${celebrity.name} — ${celebrity.image_count} photos`}
    >
      {/* Celebrity Badge */}
      <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-10 flex items-center gap-1.5">
        <div
          className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] tracking-tight bg-black/90 md:bg-amber-500/20 md:backdrop-blur-md text-amber-300 border border-amber-500/40 font-semibold shadow-md"
          title="Celebrity Profile"
        >
          <Sparkles className="size-3 text-amber-400" />
          <span>Celebrity</span>
        </div>
      </div>

      {/* Thumbnail Image */}
      {celebrity.thumbnail_url ? (
        <CldImage
          src={celebrity.thumbnail_url}
          alt={`${celebrity.name} Hot & Sexy Photos`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          priority={isPriority}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="absolute inset-0 w-full h-full object-cover [@media(hover:hover)]:transition-transform [@media(hover:hover)]:duration-500 [@media(hover:hover)]:ease-out [@media(hover:hover)]:group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <User className="size-10 mb-1" />
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}

      {/* Gradient overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content at the bottom */}
      <div className="absolute bottom-0 left-0 p-2 sm:p-2.5 w-full">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm group-hover:text-primary transition-colors">
            {celebrity.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4" />
        </div>
        <div className="text-white/75 text-[11px] sm:text-xs font-medium mt-0.5">
          <span>
            {celebrity.image_count === 0
              ? 'No photos'
              : celebrity.image_count === 1
              ? '1 Photo'
              : `${celebrity.image_count.toLocaleString()} Photos`}
          </span>
        </div>
      </div>
    </Link>
  )
}
