'use client'

import { useState } from 'react'
import { Globe, CheckCircle2, AlertCircle, Loader2, Send, ExternalLink, ShieldCheck, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SubmissionResult {
  success: boolean
  status: number
  totalUrls?: number
  breakdown?: {
    static: number
    categories: number
    models: number
    tags: number
    photos: number
  }
  message: string
  error?: string
}

export function IndexNowAdminCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SubmissionResult | null>(null)

  const handleSyncAll = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/indexnow', {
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
        status: 500,
        message: err?.message || 'Failed to communicate with IndexNow API',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Globe className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">IndexNow Search Protocol</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="size-3" /> Active
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Instant URL broadcast pinging <span className="text-foreground/90 font-medium">Bing</span>,{' '}
              <span className="text-foreground/90 font-medium">Yandex</span>, and{' '}
              <span className="text-foreground/90 font-medium">Seznam</span> immediately upon content publishing.
            </p>
          </div>
        </div>

        <Button
          onClick={handleSyncAll}
          disabled={loading}
          className="shrink-0 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none shadow-sm transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Submitting URLs…
            </>
          ) : (
            <>
              <Send className="size-4" /> Submit All URLs Now
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground">API Key</span>
          <span className="font-mono text-foreground/80">3e25a933…0ff6f2</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground">Verification File</span>
          <a
            href="/3e25a933780c41c1b84ffa40e20ff6f2.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-cyan-400 hover:underline"
          >
            /3e25a933…txt <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-4 text-xs transition ${
            result.success
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
              : result.status === 403
              ? 'border-amber-500/30 bg-amber-500/5 text-amber-300'
              : 'border-red-500/30 bg-red-500/5 text-red-300'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 text-amber-400 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-medium">{result.message}</p>
              {result.totalUrls && result.breakdown && (
                <p className="text-muted-foreground">
                  Processed {result.totalUrls} live URLs ({result.breakdown.static} static,{' '}
                  {result.breakdown.categories} categories, {result.breakdown.models} models,{' '}
                  {result.breakdown.tags} tags, {result.breakdown.photos} photo permalinks).
                </p>
              )}
              {result.status === 403 && (
                <p className="text-muted-foreground mt-1 text-[11px] flex items-center gap-1.5">
                  <Info className="size-3.5 text-cyan-400 shrink-0" />
                  <span>Once the latest build is deployed to Vercel production, search engines will automatically read the verification file and complete domain activation.</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
