'use client'

import { useState } from 'react'
import { CheckCircle2, AlertCircle, Loader2, RefreshCw, Terminal, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ModelUpdate {
  name: string
  slug: string
  id: string
}

interface IafdSyncResult {
  success: boolean
  message: string
  totalModels?: number
  updatedCount?: number
  skippedCount?: number
  failedCount?: number
  timestamp?: string
  updatedModels?: ModelUpdate[]
  error?: string
}

export function IafdSyncCard() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<IafdSyncResult | null>(null)

  const handleSyncAll = async () => {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/models/iafd/sync-all', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ forceAll: false }),
      })
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setResult({
        success: false,
        message: err?.message || 'Failed to communicate with IAFD sync endpoint',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Database className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground text-balance">IAFD Metadata Engine</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-2 py-0.5 text-xs font-medium text-purple-400 border border-purple-500/20">
                <Database className="size-3" /> www.iafd.com
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Synchronize performer aliases, birthdays, measurements, tattoos, and nationality from the Internet Adult Film Database.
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
              <Loader2 className="size-4 animate-spin motion-reduce:animate-none" /> Syncing with IAFD…
            </>
          ) : (
            <>
              <RefreshCw className="size-4" /> Sync IAFD (All)
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs border-t border-border/60 pt-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Terminal className="size-3.5 text-muted-foreground/70" /> Terminal CLI Command
          </span>
          <code className="text-purple-400 font-mono text-[11px] bg-purple-500/10 px-1.5 py-0.5 rounded">
            npm run sync:iafd -- --sync-all
          </code>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-2.5">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Database className="size-3.5 text-muted-foreground/70" /> Target Database
          </span>
          <span className="text-muted-foreground font-mono text-[11px]">
            Supabase Models (Descriptions &amp; Stats)
          </span>
        </div>
      </div>

      {result && (
        <div
          className={`mt-4 rounded-xl border p-3.5 text-xs ${
            result.success
              ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400'
              : 'border-destructive/20 bg-destructive/5 text-destructive'
          }`}
        >
          <div className="flex items-start gap-2">
            {result.success ? (
              <CheckCircle2 className="size-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="size-4 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-medium text-foreground">{result.message}</p>
              {result.success && typeof result.updatedCount === 'number' && (
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                  <span>Total Models: <strong className="text-foreground">{result.totalModels}</strong></span>
                  <span>Updated with IAFD: <strong className="text-purple-400">{result.updatedCount}</strong></span>
                  <span>Already Up-to-Date: <strong className="text-foreground">{result.skippedCount}</strong></span>
                  {result.failedCount ? (
                    <span>Not on IAFD: <strong className="text-amber-400">{result.failedCount}</strong></span>
                  ) : null}
                </div>
              )}
              {result.updatedModels && result.updatedModels.length > 0 && (
                <div className="mt-2 pt-2 border-t border-border/40">
                  <p className="text-[11px] font-medium text-foreground mb-1">Updated Performers:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {result.updatedModels.slice(0, 10).map((m) => (
                      <span
                        key={m.id}
                        className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] text-purple-300 font-mono"
                      >
                        {m.name}
                      </span>
                    ))}
                    {result.updatedModels.length > 10 && (
                      <span className="text-[11px] text-muted-foreground self-center">
                        +{result.updatedModels.length - 10} more
                      </span>
                    )}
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

