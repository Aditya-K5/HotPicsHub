'use client'

import Link from 'next/link'
import { User, Eye } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { formatMetricCount } from '@/lib/hooks/use-image-reactions'

export type ModelCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
  rank?: number | null
  pornhub_rank?: number | null
  pornhub_views?: number | null
  pornhub_slug?: string | null
  is_verified?: boolean
}

export function VerifiedBadge({ className = 'size-3.5 sm:size-4' }: { className?: string }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0 align-middle select-none"
      title="Verified Pornstar"
      aria-label="Verified Pornstar"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]`}
      >
        <path
          d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
          fill="#0095f6"
        />
        <path
          d="m16 9-5.5 5.5L8 12"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function ModelCard({
  model,
  isAdmin = false,
  isPriority = false,
  isAboveTheFold = true,
}: {
  model: ModelCardData
  isAdmin?: boolean
  isPriority?: boolean
  isAboveTheFold?: boolean
}) {
  const displayedRank = model.rank ?? model.pornhub_rank
  const isGold = displayedRank === 1
  const isSilver = displayedRank === 2
  const isBronze = displayedRank === 3

  return (
    <Link
      href={`/models/${model.slug}`}
      className={`group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] border border-border/40 [@media(hover:hover)]:transition-all [@media(hover:hover)]:duration-300 [@media(hover:hover)]:hover:border-foreground/20 [@media(hover:hover)]:hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'model-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${model.name}${displayedRank ? ` (Rank #${displayedRank})` : ''} — ${model.image_count} photos`}
    >
      {/* Rank Badge — consecutive site rank with gold/silver/bronze medals + global PH rank tag for admins */}
      {typeof displayedRank === 'number' && (
        <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5 pointer-events-none">
          <div
            className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] tracking-tight md:backdrop-blur-md border [@media(hover:hover)]:transition-transform [@media(hover:hover)]:group-hover:scale-105 ${
              isGold
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black border-yellow-200/90 font-black shadow-md'
                : isSilver
                ? 'bg-gradient-to-r from-slate-200 to-gray-300 text-slate-950 border-white font-black shadow-md'
                : isBronze
                ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white border-amber-400/70 font-black shadow-md'
                : 'bg-black/90 md:bg-black/75 text-white/90 border-white/15 font-bold shadow-sm'
            }`}
            title={`Site Rank #${displayedRank}${isAdmin && model.pornhub_rank ? ` (Pornhub #${model.pornhub_rank})` : ''}`}
          >
            {isGold && <span>👑</span>}
            <span>#{displayedRank}</span>
          </div>

          {/* Official PornHub Rank Badge — strictly visible to admins only */}
          {isAdmin && typeof model.pornhub_rank === 'number' && (
            <div
              className="flex items-center rounded-md px-1.5 py-0.5 text-[9px] font-semibold tracking-tight bg-black/90 md:bg-black/60 md:backdrop-blur-md text-white/75 border border-white/10"
              title={`Admin Only: Official Pornhub Leaderboard Rank #${model.pornhub_rank}`}
            >
              PH #{model.pornhub_rank}
            </div>
          )}
        </div>
      )}

      {/* Thumbnail Image */}
      {model.thumbnail_url ? (
        <CldImage
          src={model.thumbnail_url}
          alt={`${model.name} HD Photos`}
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:duration-300 [@media(hover:hover)]:group-hover:opacity-100" />

      {/* Content at the bottom */}
      <div className="absolute bottom-0 left-0 p-2.5 sm:p-3.5 w-full pointer-events-none">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm [@media(hover:hover)]:group-hover:text-primary [@media(hover:hover)]:transition-colors">
            {model.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4" />
        </div>
        <div className="text-white/75 text-[11px] sm:text-xs font-medium mt-0.5 sm:mt-1 flex items-center gap-2">
          <span>
            {model.image_count === 0
              ? 'No photos'
              : model.image_count === 1
              ? '1 Photo'
              : `${model.image_count.toLocaleString()} Photos`}
          </span>
          {typeof model.pornhub_views === 'number' && model.pornhub_views > 0 && (
            <>
              <span className="text-white/40">•</span>
              <span className="flex items-center gap-1 text-white/85" title={`${model.pornhub_views.toLocaleString()} Views`}>
                <Eye className="size-3 text-white/60" />
                <span>{formatMetricCount(model.pornhub_views)}</span>
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  )
}
