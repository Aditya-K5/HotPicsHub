'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Tv, Search, Users, Image as ImageIcon, Video, ArrowRight, Sparkles } from 'lucide-react'
import { CldImage } from '@/components/ui/cld-image'
import { VerifiedBadge } from '@/components/model-card'
import type { CreatorListItem } from '@/lib/data/gallery-queries'

interface ChannelsDirectoryViewProps {
  channels: CreatorListItem[]
}

export function ChannelsDirectoryView({ channels = [] }: ChannelsDirectoryViewProps) {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return channels
    return channels.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q))
    )
  }, [channels, search])

  return (
    <div className="space-y-6">
      {/* Search & Stats Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search studio channels (e.g. Brazzers, BangBros)..."
            className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card/60 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-pink-500/50"
          />
        </div>

        <div className="text-xs sm:text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{' '}
          <span className="font-semibold text-foreground">{channels.length}</span> studio channels
        </div>
      </div>

      {/* Channels Grid */}
      {channels.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center text-center p-8 rounded-3xl border border-dashed border-border/80 bg-muted/10 max-w-xl mx-auto">
          <div className="grid size-14 place-items-center rounded-2xl bg-pink-500/10 text-pink-500 border border-pink-500/20 mb-4">
            <Tv className="size-7" />
          </div>
          <h3 className="text-xl font-bold text-foreground">No Studio Channels Imported Yet</h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-md">
            Import adult studio channels (such as Brazzers, Met-Art, BangBros) with their full galleries and featured porn stars using the Pornpics Importer in the Admin dashboard.
          </p>
          <Link
            href="/admin/pornpics"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold transition shadow-md"
          >
            <Sparkles className="size-4" />
            Import Channels in Admin
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-border/80">
          <Tv className="size-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-lg font-semibold text-foreground">No channels found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            No studio channels match your search &ldquo;{search}&rdquo;. Try another term.
          </p>
          <button
            type="button"
            onClick={() => setSearch('')}
            className="mt-4 px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-semibold hover:bg-pink-700 transition"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((channel) => (
            <Link
              key={channel.id}
              href={`/channels/${channel.slug}`}
              className="group relative flex flex-col rounded-2xl border border-border/60 bg-card/60 hover:bg-card p-4 transition-all duration-300 hover:border-pink-500/50 hover:shadow-xl hover:shadow-pink-500/5"
            >
              {/* Top Row: Logo & Badges */}
              <div className="flex items-start gap-3.5 mb-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-muted">
                  {channel.thumbnail_url ? (
                    <CldImage
                      src={channel.thumbnail_url}
                      alt={channel.name}
                      fill
                      sizes="56px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-pink-400">
                      <Tv className="size-6" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-bold text-base text-foreground group-hover:text-pink-400 transition-colors truncate">
                      {channel.name}
                    </h2>
                    <VerifiedBadge className="size-3.5 shrink-0" />
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                      <ImageIcon className="size-3 text-pink-500" />
                      {channel.image_count} {channel.image_count === 1 ? 'photo' : 'photos'}
                    </span>
                    {channel.models_count ? (
                      <>
                        <span className="text-border">•</span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="size-3 text-purple-400" />
                          {channel.models_count} stars
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Bio snippet */}
              {channel.description && (
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                  {channel.description}
                </p>
              )}

              {/* Bottom Action */}
              <div className="mt-auto pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-pink-400 group-hover:text-pink-300 transition-colors">
                <span>View Channel &amp; Stars</span>
                <ArrowRight className="size-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
