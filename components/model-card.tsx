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
      className="group relative flex flex-col rounded-xl overflow-hidden bg-muted aspect-[3/4] transition-transform hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-label={`${model.name} — ${model.image_count} images`}
    >
      {model.thumbnail_url ? (
        <CldImage
          src={model.thumbnail_url}
          alt={model.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground/50 bg-card border border-border/50">
          <User className="size-10 mb-1" />
          <span className="text-xs uppercase tracking-widest font-medium opacity-50">No Image</span>
        </div>
      )}

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

      {/* Content at the bottom — PornHub-style name overlay */}
      <div className="absolute bottom-0 left-0 p-3 sm:p-4 w-full">
        <p className="text-white font-bold text-sm sm:text-base truncate drop-shadow-sm">
          {model.name}
        </p>
        <p className="text-white/80 text-xs font-medium mt-0.5">
          {model.image_count === 0
            ? 'No images'
            : model.image_count === 1
            ? '1 Image'
            : `${model.image_count.toLocaleString()} Images`}
        </p>
      </div>
    </Link>
  )
}
