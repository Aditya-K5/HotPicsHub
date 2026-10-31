import React from 'react'
import { BadgeCheck, ExternalLink, Flame, PlayCircle } from 'lucide-react'

export interface SponsorCtaProps {
  label?: string
  sublabel?: string
  source?: string
  targetSite?: 'vip4k' | 'mature4k' | 'black4k' | 'stuck4k' | 'tutor4k' | 'mommy4k' | 'default'
  variant?: 'banner' | 'compact' | 'sidebar'
  className?: string
}

export function SponsorCta({
  label = 'Watch Full 4K Ultra-HD Video & Gallery',
  sublabel = 'Official 4K Sponsor • Instant Full Access',
  source = 'hotpicshub',
  targetSite = 'vip4k',
  variant = 'banner',
  className = '',
}: SponsorCtaProps) {
  const outUrl = `/out?to=${targetSite}&source=${encodeURIComponent(source)}`

  if (variant === 'compact') {
    return (
      <a
        href={outUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md hover:shadow-rose-500/25 hover:opacity-95 transition-all duration-200 border border-white/15 ${className}`}
      >
        <Flame className="size-3.5 text-amber-200 animate-pulse shrink-0" />
        <span className="truncate">{label}</span>
        <ExternalLink className="size-3 shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition" />
      </a>
    )
  }

  if (variant === 'sidebar') {
    return (
      <a
        href={outUrl}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className={`group block rounded-2xl border border-rose-500/30 bg-gradient-to-b from-rose-950/40 via-background to-muted/30 p-4 text-foreground shadow-lg hover:border-rose-500/50 hover:shadow-rose-500/10 transition-all duration-200 ${className}`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-300">
            <BadgeCheck className="size-3 text-amber-300" /> 4K Sponsor
          </span>
          <span className="text-[11px] font-semibold text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
            VIP Pass <ExternalLink className="size-3" />
          </span>
        </div>
        <p className="text-sm font-bold leading-snug group-hover:text-rose-400 transition-colors">
          {label}
        </p>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          {sublabel}
        </p>
        <div className="mt-3.5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 py-2 text-xs font-bold text-white shadow group-hover:opacity-95 transition">
          <PlayCircle className="size-4" /> Watch in 4K Ultra-HD
        </div>
      </a>
    )
  }

  // Default 'banner' variant
  return (
    <a
      href={outUrl}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-4.5 rounded-2xl bg-gradient-to-r from-rose-950/60 via-background to-amber-950/30 border border-rose-500/30 text-foreground shadow-lg hover:border-rose-500/60 hover:shadow-rose-500/10 transition-all duration-200 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md group-hover:scale-105 transition-transform">
          <Flame className="size-5 text-amber-200 animate-pulse" />
        </span>
        <div className="text-left min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm sm:text-base font-bold text-foreground group-hover:text-rose-300 transition-colors leading-tight">
              {label}
            </span>
            <span className="rounded bg-rose-500/20 border border-rose-500/30 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
              4K VIP
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5 leading-snug truncate">
            {sublabel}
          </p>
        </div>
      </div>
      <div className="flex items-center self-end sm:self-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 px-4 py-2 text-xs font-bold text-white shadow-md group-hover:shadow-rose-500/30 group-hover:scale-[1.02] transition-all whitespace-nowrap">
        <span>Watch in 4K</span>
        <ExternalLink className="size-3.5" />
      </div>
    </a>
  )
}
