'use client'

import React from 'react'
import { WifiOff, RefreshCw } from 'lucide-react'
import { useOffline } from './providers/offline-provider'

export function OfflineBanner() {
  const { isOnline, pendingCount } = useOffline()

  if (isOnline) return null

  return (
    <div className="relative z-50 flex items-center justify-between border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-300 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <WifiOff className="size-4 shrink-0 text-amber-400 animate-pulse" />
        <span>
          <strong className="font-semibold text-amber-200">Offline Mode Active.</strong> You can edit photos, create categories, and update taxonomy. Changes are saved locally and will auto-sync when online.
        </span>
      </div>

      {pendingCount > 0 && (
        <span className="shrink-0 rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
          {pendingCount} pending {pendingCount === 1 ? 'change' : 'changes'}
        </span>
      )}
    </div>
  )
}

