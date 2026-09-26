'use client'

import { useState, useRef, useEffect, useCallback } from 'react'

interface ProfileAboutCardProps {
  name: string
  stats: Record<string, string>
  text?: string
  className?: string
}

export function ProfileAboutCard({
  name,
  stats,
  text,
  className = '',
}: ProfileAboutCardProps) {
  const hasStats = Object.keys(stats).length > 0
  const hasText = !!text && text.trim().length > 0
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScroll, setCanScroll] = useState(false)
  const [isAtBottom, setIsAtBottom] = useState(false)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const overflows = el.scrollHeight > el.clientHeight + 4
    setCanScroll(overflows)
    setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
  }, [])

  useEffect(() => {
    checkScroll()
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= 4)
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [checkScroll, stats, text])

  if (!hasStats && !hasText) return null

  return (
    <div
      className={`relative flex flex-col shrink-0 w-full sm:w-72 md:w-80 sm:ml-auto rounded-xl border border-border/50 bg-black/40 p-3 shadow-sm backdrop-blur-md transition-all ${className}`}
    >
      <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-border/40 text-xs">
        <h2 className="font-semibold tracking-tight text-foreground truncate mr-2">
          About {name}
        </h2>
        {canScroll && (
          <span className="shrink-0 text-[10px] text-muted-foreground/70 font-medium">
            {isAtBottom ? 'Top ↑' : 'Scroll ↓'}
          </span>
        )}
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          className="max-h-[84px] sm:max-h-[88px] overflow-y-auto pr-1.5 space-y-1.5 text-xs [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 hover:[&::-webkit-scrollbar-thumb]:bg-white/40"
        >
          {hasStats && (
            <div className="flex flex-col divide-y divide-border/20 text-xs">
              {Object.entries(stats).map(([key, val]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3 py-1 first:pt-0 last:pb-0"
                >
                  <span className="text-muted-foreground shrink-0">{key}</span>
                  <span className="font-medium text-foreground text-right truncate pl-2">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          )}

          {hasText && (
            <div className={hasStats ? 'border-t border-border/30 pt-1.5 mt-1.5' : ''}>
              <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-line">
                {text}
              </p>
            </div>
          )}
        </div>

        {/* Bottom fade hint when scrollable content remains */}
        {canScroll && !isAtBottom && (
          <div className="pointer-events-none absolute bottom-0 left-0 right-1.5 h-3.5 bg-gradient-to-t from-black/80 to-transparent rounded-b" />
        )}
      </div>
    </div>
  )
}
