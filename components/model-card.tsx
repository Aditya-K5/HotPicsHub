'use client'

import Link from 'next/link'
import { User } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'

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
        className={`${className} shrink-0 drop-shadow-sm`}
      >
        <path
          d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
          fill="#0284c7"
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

const COUNTRY_CODE_MAP: Record<string, string> = {
  'united states': 'US',
  'usa': 'US',
  'america': 'US',
  'american': 'US',
  'australia': 'AU',
  'australian': 'AU',
  'india': 'IN',
  'indian': 'IN',
  'lebanon': 'LB',
  'lebanese': 'LB',
  'france': 'FR',
  'french': 'FR',
  'iraq': 'IQ',
  'iraqi': 'IQ',
  'italy': 'IT',
  'italian': 'IT',
  'united kingdom': 'UK',
  'great britain': 'UK',
  'england': 'UK',
  'british': 'UK',
  'canada': 'CA',
  'canadian': 'CA',
  'russia': 'RU',
  'russian': 'RU',
  'ukraine': 'UA',
  'ukrainian': 'UA',
  'germany': 'DE',
  'german': 'DE',
  'spain': 'ES',
  'spanish': 'ES',
  'colombia': 'CO',
  'colombian': 'CO',
  'mexico': 'MX',
  'mexican': 'MX',
  'brazil': 'BR',
  'brazilian': 'BR',
  'japan': 'JP',
  'japanese': 'JP',
  'czech republic': 'CZ',
  'czech': 'CZ',
  'hungary': 'HU',
  'hungarian': 'HU',
  'poland': 'PL',
  'polish': 'PL',
  'sweden': 'SE',
  'swedish': 'SE',
  'norway': 'NO',
  'norwegian': 'NO',
  'netherlands': 'NL',
  'dutch': 'NL',
  'belgium': 'BE',
  'belgian': 'BE',
  'romania': 'RO',
  'romanian': 'RO',
  'venezuela': 'VE',
  'venezuelan': 'VE',
  'cuba': 'CU',
  'cuban': 'CU',
}

function extractCountryCode(description?: string | null): string | null {
  if (!description) return null
  const match = description.match(/(?:Country of birth|Nationality|Country|Birthplace):\s*([^\n\r,]+)/i)
  if (!match) return null
  const key = match[1].trim().toLowerCase()
  if (COUNTRY_CODE_MAP[key]) return COUNTRY_CODE_MAP[key]
  if (/^[a-zA-Z]{2}$/.test(key)) return key.toUpperCase()
  return key.slice(0, 2).toUpperCase()
}

function getDisplayId(model: ModelCardData): string {
  if (model.pornhub_rank) return `${model.pornhub_rank}`
  let hash = 0
  for (let i = 0; i < model.id.length; i++) {
    hash = (hash << 5) - hash + model.id.charCodeAt(i)
    hash |= 0
  }
  return `${Math.abs(hash % 90000) + 1000}`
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
  const country = extractCountryCode(model.description) || (displayedRank ? `#${displayedRank}` : 'US')
  const displayId = getDisplayId(model)

  return (
    <Link
      href={`/models/${model.slug}`}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-card border border-border/60 hover:border-pink-500/80 active:opacity-90 transition-colors duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        !isAboveTheFold ? 'model-card-deferred' : ''
      }`}
      style={{
        contain: 'paint layout',
      }}
      aria-label={`${model.name}${displayedRank ? ` (Rank #${displayedRank})` : ''} — ${model.image_count} galleries`}
    >
      {/* 3:4 Thumbnail Image Frame (Full-Bleed Top) */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-muted">
        {/* Top-Left Country / Rank Badge */}
        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          <span className="inline-flex items-center rounded bg-black/85 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm border border-white/10 tracking-tight">
            {country}
          </span>
        </div>

        {/* Top-Right Performer ID Badge */}
        <div className="absolute top-2 right-2 z-10 pointer-events-none">
          <span className="inline-flex items-center rounded bg-black/85 px-1.5 py-0.5 text-[10px] font-bold text-white/90 shadow-sm border border-white/10 tracking-tight tabular-nums">
            ID: {displayId}
          </span>
        </div>

        {/* Thumbnail Image */}
        {model.thumbnail_url ? (
          <CldImage
            src={model.thumbnail_url}
            alt={`${model.name} HD Photos`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
            priority={isPriority}
            loading={isAboveTheFold ? 'eager' : 'lazy'}
            className="absolute inset-0 w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 [@media(hover:hover)]:group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-muted">
            <User className="size-10 mb-1 opacity-40" />
            <span className="text-xs font-medium text-muted-foreground">No image</span>
          </div>
        )}
      </div>

      {/* Info Section Below Image (Unobstructed View) */}
      <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 bg-card">
        <div className="flex items-center gap-1.5 min-w-0">
          <p className="font-bold text-sm sm:text-base text-foreground group-hover:text-pink-400 transition-colors truncate">
            {model.name}
          </p>
          <VerifiedBadge className="size-3.5 sm:size-4 shrink-0" />
        </div>

        <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-pink-400">
          <span className="text-[11px] sm:text-xs">
            {model.image_count === 0
              ? '0 galleries'
              : model.image_count === 1
              ? '1 gallery'
              : `${model.image_count.toLocaleString()} galleries`}
          </span>
          <span className="inline-flex items-center text-[11px] sm:text-xs group-hover:translate-x-0.5 transition-transform">
            Browse &rsaquo;
          </span>
        </div>
      </div>
    </Link>
  )
}
