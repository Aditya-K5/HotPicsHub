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
}

export function ModelCard({ model }: { model: ModelCardData }) {
  return (
    <Link
      href={`/models/${model.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-200 hover:border-foreground/15 hover:shadow-lg hover:-translate-y-0.5"
      aria-label={`${model.name} — ${model.image_count} images`}
    >
      {/* Thumbnail */}
      <div
        className="relative w-full overflow-hidden bg-muted"
        style={{ aspectRatio: '3 / 4' }}
      >
        {model.thumbnail_url ? (
          <CldImage
            src={model.thumbnail_url}
            alt={model.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <User className="size-14 text-muted-foreground/30" />
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </div>

      {/* Info */}
      <div className="flex flex-col gap-0.5 p-3">
        <p className="truncate text-sm font-semibold leading-snug text-foreground">
          {model.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {model.image_count === 0
            ? 'No images'
            : model.image_count === 1
            ? '1 image'
            : `${model.image_count} images`}
        </p>
      </div>
    </Link>
  )
}
