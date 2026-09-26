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

  if (!hasStats && !hasText) return null

  return (
    <div
      className={`flex flex-col shrink-0 w-full sm:w-80 md:w-96 sm:ml-auto rounded-2xl border border-border/50 bg-black/40 p-4 shadow-sm backdrop-blur-md ${className}`}
    >
      <h2 className="text-xs sm:text-sm font-semibold tracking-tight text-foreground pb-2 border-b border-border/40 mb-2.5 flex items-center justify-between">
        <span>About {name}</span>
      </h2>

      <div
        className="max-h-52 overflow-y-auto pr-1.5 space-y-2.5"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(255,255,255,0.2) transparent',
        }}
      >
        {hasStats && (
          <div className="flex flex-col gap-1.5 text-sm">
            {Object.entries(stats).map(([key, val]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 text-xs sm:text-sm py-0.5"
              >
                <span className="text-muted-foreground">{key}</span>
                <span className="font-semibold text-foreground text-right">
                  {val}
                </span>
              </div>
            ))}
          </div>
        )}

        {hasText && (
          <>
            {hasStats && <div className="border-t border-border/30 pt-1" />}
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {text}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
