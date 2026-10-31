'use client'

import { useState } from 'react'
import { Trophy, CheckCircle2, AlertCircle, Loader2, RefreshCw, Clock, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PerformerUpdate {
  name: string
  rank: number
  views?: number
  slug: string
}

interface SyncResult {
  success: boolean
  message: string
  source?: 'live-scrape' | 'benchmark-snapshot'
  modelsUpdated?: number
  totalModels?: number
  timestamp?: string
  performers?: PerformerUpdate[]
  error?: string
}

export function PornstarRankSyncCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SyncResult | null>(null)

  const handleSync = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/models/sync-ranks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        message: err?.message || 'Failed to communicate with sync endpoint',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Trophy className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">Pornhub Leaderboard Sync</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-500 border border-amber-500/20">
                <RefreshCw className="size-3" /> Auto Sync
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Weekly automated scraping of top-100 star rankings, trending velocity, and aggregate view counts.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSync}
          disabled={loading}
          className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none shadow-sm transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Syncing with Pornhub…
            </>
          ) : (
            <>
              <RefreshCw className="size-4" /> Sync Rankings Now
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="size-3.5 text-muted-foreground/70" /> Automation Schedule
          </span>
          <span className="font-medium text-foreground/80">Every Sunday 03:00 UTC</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Globe className="size-3.5 text-muted-foreground/70" /> Leaderboard Engine
          </span>
          <span className="text-muted-foreground text-xs">
            Live Scraping + Top-100 Snapshot
          </span>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-4 text-xs transition ${
            result.success
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
              : 'border-red-500/30 bg-red-500/5 text-red-300'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 text-red-400 mt-0.5" />
            )}
            <div className="space-y-1.5 flex-1 min-w-0">
              <p className="font-medium text-foreground">{result.message}</p>
              {result.success && (
                <div className="flex flex-wrap items-center gap-2 text-muted-foreground text-[11px]">
                  <span>
                    Source:{' '}
                    <strong className="text-foreground">
                      {result.source === 'live-scrape' ? 'Live Pornhub Scrape' : 'Verified Benchmark Snapshot'}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    Updated:{' '}
                    <strong className="text-foreground">
                      {result.modelsUpdated ?? 0} of {result.totalModels ?? 0}
                    </strong>{' '}
                    database pornstars
                  </span>
                  {result.timestamp && (
                    <>
                      <span>•</span>
                      <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
                    </>
                  )}
                </div>
              )}

              {result.performers && result.performers.length > 0 && (
                <div className="pt-2">
                  <p className="text-[11px] font-medium text-muted-foreground mb-1.5">
                    Updated Pornstars Preview:
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    {result.performers.map((p, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background/80 px-2 py-0.5 text-[11px] text-foreground font-medium"
                      >
                        <span className="text-amber-500 font-bold">#{p.rank}</span>
                        <span>{p.name}</span>
                        {p.views && (
                          <span className="text-muted-foreground text-[10px] font-mono">
                            ({(p.views / 1e6).toFixed(0)}M)
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
