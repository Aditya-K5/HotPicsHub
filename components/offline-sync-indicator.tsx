'use client'

import React, { useState } from 'react'
import {
  Wifi,
  WifiOff,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ChevronUp,
  ChevronDown,
  Trash2,
  X,
  Clock,
  Layers,
} from 'lucide-react'
import { useOffline } from './providers/offline-provider'
import { Button } from './ui/button'

export function OfflineSyncIndicator() {
  const {
    isOnline,
    pendingCount,
    failedCount,
    totalCount,
    isSyncing,
    lastSyncAt,
    operations,
    triggerSync,
    retryFailed,
    discardOp,
  } = useOffline()

  const [expanded, setExpanded] = useState(false)

  // Don't render floating indicator if online and 0 operations in queue
  if (isOnline && totalCount === 0 && !isSyncing) {
    return null
  }

  const formatTime = (isoString: string) => {
    try {
      const d = new Date(isoString)
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    } catch {
      return isoString
    }
  }

  const formatOpTitle = (type: string) => {
    return type
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Detailed Operations Popover */}
      {expanded && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl border border-border bg-card/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-border/80 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Offline Changes Queue</h4>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 max-h-60 overflow-y-auto space-y-2 pr-1">
            {operations.map((op) => (
              <div
                key={op.id}
                className={`rounded-xl border p-2.5 text-xs transition ${
                  op.status === 'failed'
                    ? 'border-rose-500/30 bg-rose-500/10'
                    : op.status === 'syncing'
                    ? 'border-amber-500/30 bg-amber-500/10'
                    : 'border-border bg-muted/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-foreground truncate">
                        {formatOpTitle(op.type)}
                      </span>
                      <span className="rounded bg-muted px-1.5 py-0.2 text-[10px] font-mono text-muted-foreground uppercase">
                        {op.entityType}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="size-3" />
                      <span>{formatTime(op.createdAt)}</span>
                      {op.status === 'failed' && (
                        <span className="font-semibold text-rose-400">· Failed</span>
                      )}
                      {op.status === 'syncing' && (
                        <span className="font-semibold text-amber-400">· Syncing...</span>
                      )}
                    </div>

                    {op.errorMessage && (
                      <p className="mt-1 text-[11px] text-rose-400 font-mono break-all line-clamp-2">
                        {op.errorMessage}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => discardOp(op.id)}
                    className="shrink-0 p-1 text-muted-foreground hover:text-rose-400 transition"
                    title="Discard change"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {operations.length === 0 && (
              <p className="py-4 text-center text-xs text-muted-foreground">
                No offline changes in queue.
              </p>
            )}
          </div>

          {/* Action Footer */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/80 pt-3">
            <span className="text-[11px] text-muted-foreground">
              {failedCount > 0 ? `${failedCount} failed` : `${pendingCount} pending`}
            </span>

            <div className="flex items-center gap-2">
              {failedCount > 0 && isOnline && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={retryFailed}
                  disabled={isSyncing}
                  className="h-7 text-xs border-rose-500/30 text-rose-400 hover:bg-rose-500/10"
                >
                  <RefreshCw className={`mr-1 size-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  Retry Failed
                </Button>
              )}

              {isOnline && pendingCount > 0 && (
                <Button
                  size="sm"
                  onClick={triggerSync}
                  disabled={isSyncing}
                  className="h-7 text-xs"
                >
                  <RefreshCw className={`mr-1 size-3 ${isSyncing ? 'animate-spin' : ''}`} />
                  Sync Now
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Status Pill */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`group flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98] ${
          !isOnline
            ? 'border-amber-500/40 bg-background/90 text-amber-400 ring-2 ring-amber-500/20'
            : isSyncing
            ? 'border-blue-500/40 bg-background/90 text-blue-400 ring-2 ring-blue-500/20'
            : failedCount > 0
            ? 'border-rose-500/40 bg-background/90 text-rose-400 ring-2 ring-rose-500/20'
            : 'border-emerald-500/40 bg-background/90 text-emerald-400'
        }`}
      >
        {!isOnline ? (
          <>
            <WifiOff className="size-3.5 text-amber-400 animate-pulse" />
            <span>Offline</span>
            {pendingCount > 0 && (
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-mono text-amber-300">
                {pendingCount}
              </span>
            )}
          </>
        ) : isSyncing ? (
          <>
            <RefreshCw className="size-3.5 animate-spin text-blue-400" />
            <span>Syncing changes...</span>
          </>
        ) : failedCount > 0 ? (
          <>
            <AlertCircle className="size-3.5 text-rose-400" />
            <span>{failedCount} sync error{failedCount === 1 ? '' : 's'}</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="size-3.5 text-emerald-400" />
            <span>{pendingCount} pending to sync</span>
          </>
        )}

        {expanded ? (
          <ChevronDown className="size-3.5 text-muted-foreground group-hover:text-foreground" />
        ) : (
          <ChevronUp className="size-3.5 text-muted-foreground group-hover:text-foreground" />
        )}
      </button>
    </div>
  )
}

/**
 * Reusable badge to indicate entity sync state on cards or tables
 */
export function EntitySyncBadge({ entityId }: { entityId: string }) {
  const { getEntityStatus } = useOffline()
  const status = getEntityStatus(entityId)

  if (!status) return null

  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-400 shadow-xs backdrop-blur-xs">
        <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
        PENDING SYNC
      </span>
    )
  }

  if (status === 'failed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-400 shadow-xs backdrop-blur-xs">
        <AlertCircle className="size-2.5 text-rose-400" />
        SYNC FAILED
      </span>
    )
  }

  return null
}

