'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'

/**
 * Client Query Provider (Phase 1).
 *
 * Configures TanStack React Query with conservative caching defaults:
 * - refetchOnWindowFocus: false (avoids churn while browsing the gallery)
 * - gcTime: 30 minutes (retains unused cache entries for quick back-navigation)
 * - staleTime: 1 minute default (individual query hooks configure domain-specific TTLs)
 * - retry: 1 (soft retry once on network glitch, avoiding repeated error cascades)
 */
export function QueryProvider({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            gcTime: 30 * 60 * 1000,
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  )

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
