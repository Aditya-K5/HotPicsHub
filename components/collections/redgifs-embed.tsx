'use client'

import { useState } from 'react'
import { ExternalLink, Film, Play } from 'lucide-react'

export function RedgifsEmbed({
  redgifsId,
  title,
  watchUrl,
  lazyPlay = false,
  className = '',
}: {
  redgifsId: string
  title?: string | null
  watchUrl?: string | null
  lazyPlay?: boolean
  className?: string
}) {
  const [loaded, setLoaded] = useState(!lazyPlay)
  const embedSrc = `https://www.redgifs.com/ifr/${encodeURIComponent(redgifsId)}`
  const externalHref = watchUrl || `https://www.redgifs.com/watch/${encodeURIComponent(redgifsId)}`

  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-card ${className}`}
    >
      <div className="relative aspect-video w-full bg-background">
        {loaded ? (
          <iframe
            src={embedSrc}
            title={title || `RedGIFs ${redgifsId}`}
            frameBorder="0"
            scrolling="no"
            allowFullScreen
            allow="autoplay; fullscreen; picture-in-picture"
            loading="lazy"
            className="h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group relative flex h-full w-full flex-col items-center justify-center gap-2.5 bg-muted/40 p-6 text-foreground transition-colors hover:bg-muted/70 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105">
              <Play className="size-5 fill-current ml-0.5" />
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-foreground">
              <Film className="size-3.5 text-muted-foreground" />
              Play RedGIFs
            </span>
          </button>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-1.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Film className="size-3.5 shrink-0" />
          <span className="truncate">redgifs.com/watch/{redgifsId}</span>
        </span>
        <a
          href={externalHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-medium text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1"
        >
          <span>Open</span>
          <ExternalLink className="size-3" />
        </a>
      </div>
    </div>
  )
}
