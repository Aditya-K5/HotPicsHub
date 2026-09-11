'use client'

import { User } from 'lucide-react'

export type ModelCardData = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
  description?: string | null
  image_count: number
}

export function ModelCard({ model }: { model: ModelCardData }) {
  return (
    <a
      href={`/models/${model.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-all duration-200 hover:border-foreground/15 hover:shadow-md"
      aria-label={`${model.name} — ${model.image_count} images`}
    >
      {/* Thumbnail */}
      <div
        className="relative w-full overflow-hidden bg-muted"
        style={{ aspectRatio: '1 / 1' }}
      >
        {model.thumbnail_url ? (
          <img
            src={model.thumbnail_url}
            alt={model.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <User className="size-12 text-muted-foreground/40" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1 p-3">
        <p className="truncate text-sm font-semibold leading-snug text-foreground group-hover:text-foreground">
          {model.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {model.image_count === 1 ? '1 image' : `${model.image_count} images`}
        </p>
      </div>
    </a>
  )
}
