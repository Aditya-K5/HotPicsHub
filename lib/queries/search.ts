'use client'

import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { normalizeSearchTerm } from '@/lib/normalize'
import { queryKeys } from './keys'

async function fetchSearchSuggestions(term: string, signal?: AbortSignal): Promise<string[]> {
  const normalized = normalizeSearchTerm(term)
  if (!normalized) return []

  const res = await fetch(`/api/search/suggestions?q=${encodeURIComponent(normalized)}`, {
    signal,
  })
  if (!res.ok) {
    return []
  }
  const data = await res.json()
  return (data.suggestions ?? []) as string[]
}

/**
 * Search Suggestions Hook (Phases 2 & 3).
 *
 * Implements a 200ms debounce (within the 150-300ms requirement) and
 * client-side query caching:
 * - staleTime: 60 seconds (re-typing or backspacing to a query reuses cache)
 * - gcTime: 5 minutes
 * - Normalizes whitespace and casing so " pink hair " and "Pink Hair" share a cache entry.
 */
export function useSearchSuggestions(term: string, debounceMs = 200) {
  const [debouncedTerm, setDebouncedTerm] = useState(term)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(term)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [term, debounceMs])

  const normalized = normalizeSearchTerm(debouncedTerm)

  return useQuery({
    queryKey: queryKeys.searchSuggestions(normalized),
    queryFn: ({ signal }) => fetchSearchSuggestions(normalized, signal),
    enabled: normalized.length > 0,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  })
}
