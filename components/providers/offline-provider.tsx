'use client'

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react'
import { useNetworkStatus, useOnReconnect } from '@/lib/offline/network-status'
import {
  getOperationsCount,
  getEntityOfflineStatusMap,
  getAllOperations,
  removeOperation,
  isIndexedDBAvailable,
} from '@/lib/offline/db'
import { syncEngine, SyncProgressEvent } from '@/lib/offline/sync-engine'
import { OfflineOperation, OfflineEntityType } from '@/lib/offline/types'
import { toast } from 'sonner'

export interface OfflineContextValue {
  isOnline: boolean
  wasOffline: boolean
  pendingCount: number
  failedCount: number
  totalCount: number
  isSyncing: boolean
  lastSyncAt: Date | null
  operations: OfflineOperation[]
  entityStatusMap: Map<string, 'pending' | 'failed'>
  triggerSync: () => Promise<void>
  retryFailed: () => Promise<void>
  discardOp: (id: string) => Promise<void>
  refreshStatus: () => Promise<void>
  getEntityStatus: (id: string) => 'pending' | 'failed' | null
}

const OfflineContext = createContext<OfflineContextValue | null>(null)

export function OfflineProvider({ children }: { children: React.ReactNode }) {
  const { isOnline, wasOffline } = useNetworkStatus()
  const [counts, setCounts] = useState({ pending: 0, failed: 0, total: 0 })
  const [isSyncing, setIsSyncing] = useState(false)
  const [lastSyncAt, setLastSyncAt] = useState<Date | null>(null)
  const [operations, setOperations] = useState<OfflineOperation[]>([])
  const [entityStatusMap, setEntityStatusMap] = useState<Map<string, 'pending' | 'failed'>>(new Map())

  const refreshStatus = useCallback(async () => {
    if (!isIndexedDBAvailable()) return
    try {
      const [newCounts, newStatusMap, allOps] = await Promise.all([
        getOperationsCount(),
        getEntityOfflineStatusMap(),
        getAllOperations(),
      ])
      setCounts(newCounts)
      setEntityStatusMap(newStatusMap)
      setOperations(allOps)
      setIsSyncing(syncEngine.getSyncingStatus())
    } catch (err) {
      console.warn('[OfflineProvider] Failed to refresh offline status:', err)
    }
  }, [])

  // Auto-sync handler
  const handleAutoSync = useCallback(async () => {
    if (!navigator.onLine) return
    setIsSyncing(true)
    try {
      const summary = await syncEngine.syncAll()
      if (summary.totalProcessed > 0) {
        if (summary.failed === 0) {
          toast.success(`Successfully synced ${summary.succeeded} offline change${summary.succeeded === 1 ? '' : 's'}`)
        } else {
          toast.error(`Synced ${summary.succeeded} changes, but ${summary.failed} failed.`)
        }
      }
      setLastSyncAt(new Date())
    } catch (err: any) {
      toast.error(err?.message || 'Offline sync encountered an error.')
    } finally {
      setIsSyncing(false)
      await refreshStatus()
    }
  }, [refreshStatus])

  // Reconnect listener triggers auto-sync
  useOnReconnect(() => {
    toast.info('Back online! Syncing your offline changes...')
    handleAutoSync()
  })

  // Subscribe to progress events from syncEngine
  useEffect(() => {
    const unsubscribe = syncEngine.subscribe((event: SyncProgressEvent) => {
      refreshStatus()
    })
    return unsubscribe
  }, [refreshStatus])

  // Periodic and event-driven status refresh
  useEffect(() => {
    refreshStatus()

    const interval = setInterval(refreshStatus, 4000)
    const onFocus = () => refreshStatus()
    window.addEventListener('focus', onFocus)

    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', onFocus)
    }
  }, [refreshStatus])

  // Run initial sync on load if online and operations are pending
  useEffect(() => {
    if (isOnline && counts.pending > 0 && !isSyncing) {
      handleAutoSync()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnline])

  const triggerSync = useCallback(async () => {
    await handleAutoSync()
  }, [handleAutoSync])

  const retryFailed = useCallback(async () => {
    setIsSyncing(true)
    try {
      const summary = await syncEngine.retryFailed()
      if (summary.failed === 0) {
        toast.success(`Retry complete! ${summary.succeeded} changes synced.`)
      } else {
        toast.error(`Retry finished: ${summary.succeeded} succeeded, ${summary.failed} still failing.`)
      }
      setLastSyncAt(new Date())
    } finally {
      setIsSyncing(false)
      await refreshStatus()
    }
  }, [refreshStatus])

  const discardOp = useCallback(
    async (id: string) => {
      await removeOperation(id)
      toast.info('Offline operation discarded.')
      await refreshStatus()
    },
    [refreshStatus]
  )

  const getEntityStatus = useCallback(
    (id: string): 'pending' | 'failed' | null => {
      return entityStatusMap.get(id) || null
    },
    [entityStatusMap]
  )

  const value = useMemo<OfflineContextValue>(
    () => ({
      isOnline,
      wasOffline,
      pendingCount: counts.pending,
      failedCount: counts.failed,
      totalCount: counts.total,
      isSyncing,
      lastSyncAt,
      operations,
      entityStatusMap,
      triggerSync,
      retryFailed,
      discardOp,
      refreshStatus,
      getEntityStatus,
    }),
    [
      isOnline,
      wasOffline,
      counts,
      isSyncing,
      lastSyncAt,
      operations,
      entityStatusMap,
      triggerSync,
      retryFailed,
      discardOp,
      refreshStatus,
      getEntityStatus,
    ]
  )

  return <OfflineContext.Provider value={value}>{children}</OfflineContext.Provider>
}

export function useOffline(): OfflineContextValue {
  const context = useContext(OfflineContext)
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider')
  }
  return context
}

