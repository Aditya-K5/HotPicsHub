'use client'

import { useState } from 'react'
import { Share2, Copy, Check, Code, X } from 'lucide-react'

interface PhotoShareButtonProps {
  photoId: string
  imageUrl: string
  title: string
  modelName?: string | null
  modelSlug?: string | null
  categoryName?: string | null
}

export function PhotoShareButton({
  photoId,
  imageUrl,
  title,
  modelName,
  modelSlug,
  categoryName,
}: PhotoShareButtonProps) {
  const [open, setOpen] = useState(false)
  const [copiedType, setCopiedType] = useState<string | null>(null)

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.hotpicshub.online'
  const photoUrl = `${baseUrl}/photo/${photoId}`
  const modelUrl = modelSlug ? `${baseUrl}/models/${modelSlug}` : baseUrl

  const bbCode = `[URL=${photoUrl}][IMG]${imageUrl}[/IMG][/URL]\n[B]View full HD on [URL=${modelUrl}]${modelName || 'HotPicsHub'}[/URL][/B]`
  const htmlEmbed = `<a href="${photoUrl}" target="_blank" rel="noopener noreferrer"><img src="${imageUrl}" alt="${title}" width="600" /></a><p><small>View on <a href="${baseUrl}">HotPicsHub</a></small></p>`

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 2000)
    } catch {
      // Fallback
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted hover:border-foreground/30"
        title="Share photo or get forum BBCode / HTML embed"
      >
        <Share2 className="size-3.5" />
        Share / Embed
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-border bg-background p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <Code className="size-5 text-primary" />
                <h3 className="text-base font-semibold text-foreground">Share &amp; Embed Photo</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Direct Link */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground block">
                Direct Page URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={photoUrl}
                  className="flex-1 rounded-lg border border-border bg-muted/30 px-3 py-1.5 font-mono text-xs text-foreground focus:outline-none"
                />
                <button
                  onClick={() => copyToClipboard(photoUrl, 'link')}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted/80 transition shrink-0"
                >
                  {copiedType === 'link' ? <Check className="size-3.5 text-green-500" /> : <Copy className="size-3.5" />}
                  {copiedType === 'link' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Share to X */}
            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/20 p-3">
              <div className="flex items-center gap-2">
                <svg className="size-4 fill-current text-foreground shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <div className="text-left">
                  <p className="text-xs font-semibold text-foreground">Share to X (Twitter)</p>
                  <p className="text-[11px] text-muted-foreground">Post photo to @Aditya475737905</p>
                </div>
              </div>
              <a
                href={`https://x.com/intent/tweet?url=${encodeURIComponent(photoUrl)}&text=${encodeURIComponent(title)}&via=Aditya475737905`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background hover:bg-foreground/90 transition shadow-sm"
              >
                <span>Post on X</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>

            {/* Forum BBCode */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-muted-foreground block">
                  Forum BBCode (ViperGirls, Bellazon, Reddit, Adult Forums)
                </label>
                <span className="text-[10px] text-muted-foreground">Includes backlink</span>
              </div>
              <div className="relative">
                <textarea
                  readOnly
                  rows={3}
                  value={bbCode}
                  className="w-full rounded-lg border border-border bg-muted/30 p-2.5 font-mono text-xs text-foreground focus:outline-none resize-none"
                />
                <button
                  onClick={() => copyToClipboard(bbCode, 'bbcode')}
                  className="absolute right-2 bottom-3 inline-flex items-center gap-1 rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background hover:bg-foreground/90 transition shadow"
                >
                  {copiedType === 'bbcode' ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                  {copiedType === 'bbcode' ? 'Copied!' : 'Copy BBCode'}
                </button>
              </div>
            </div>

            {/* HTML Embed */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground block">
                HTML Embed (Blogs &amp; Websites)
              </label>
              <div className="relative">
                <textarea
                  readOnly
                  rows={2}
                  value={htmlEmbed}
                  className="w-full rounded-lg border border-border bg-muted/30 p-2.5 font-mono text-xs text-foreground focus:outline-none resize-none"
                />
                <button
                  onClick={() => copyToClipboard(htmlEmbed, 'html')}
                  className="absolute right-2 bottom-3 inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-muted/80 transition"
                >
                  {copiedType === 'html' ? <Check className="size-3 text-green-500" /> : <Copy className="size-3" />}
                  {copiedType === 'html' ? 'Copied!' : 'Copy HTML'}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground text-center pt-1">
              Embedding photos on forums and blogs helps index and share high-resolution galleries.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
