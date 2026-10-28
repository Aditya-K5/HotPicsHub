'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ChevronDown, Plus, Sparkles, Loader2 } from 'lucide-react'
import { AddCelebrityModal } from '@/components/add-celebrity-modal'

export type CelebrityOption = {
  id: string
  name: string
  slug: string
  thumbnail_url: string | null
}

interface CelebritySelectorProps {
  value?: CelebrityOption | null
  onChange: (celebrity: CelebrityOption | null) => void
  placeholder?: string
  required?: boolean
}

export function CelebritySelector({
  value,
  onChange,
  placeholder = 'Select celebrity',
  required,
}: CelebritySelectorProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [celebrities, setCelebrities] = useState<CelebrityOption[]>([])
  const [loading, setLoading] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Fetch celebrities from admin API
  const fetchCelebrities = useCallback(async (q: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/celebrities?q=${encodeURIComponent(q)}`)
      if (!res.ok) throw new Error('Failed to fetch celebrities')
      const data = await res.json()
      setCelebrities(data.celebrities || [])
    } catch {
      setCelebrities([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => fetchCelebrities(query), 250)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [query, open, fetchCelebrities])

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery('')
    }
  }, [open])

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(celebrity: CelebrityOption) {
    onChange(celebrity)
    setOpen(false)
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(null)
  }

  function handleCelebrityCreated(celebrity: CelebrityOption) {
    setShowAddModal(false)
    onChange(celebrity)
    setCelebrities(prev => {
      if (prev.some(c => c.id === celebrity.id)) return prev
      return [celebrity, ...prev]
    })
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger container */}
      <div
        className={`flex h-11 w-full items-center gap-2 rounded-xl border px-3 text-sm transition ${
          open
            ? 'border-foreground/25 bg-background ring-4 ring-ring/10'
            : 'border-input bg-background hover:border-foreground/20'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left outline-none cursor-pointer"
        >
          {value ? (
            <>
              {value.thumbnail_url ? (
                <img
                  src={value.thumbnail_url}
                  alt={value.name}
                  className="size-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="grid size-6 place-items-center rounded-full bg-muted shrink-0">
                  <Sparkles className="size-3.5 text-muted-foreground" />
                </span>
              )}
              <span className="flex-1 text-left font-medium truncate">{value.name}</span>
            </>
          ) : (
            <>
              <Sparkles className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 text-left text-muted-foreground truncate">{placeholder}</span>
            </>
          )}
        </button>

        {value ? (
          <button
            type="button"
            onClick={handleClear}
            className="grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition cursor-pointer"
            aria-label="Clear celebrity selection"
          >
            <X className="size-3" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Open celebrity selection"
            tabIndex={-1}
            className="shrink-0 text-muted-foreground cursor-pointer"
          >
            <ChevronDown className={`size-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          {/* Search */}
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search celebrities..."
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
            />
            {loading && <Loader2 className="size-4 shrink-0 animate-spin text-muted-foreground" />}
          </div>

          {/* Results */}
          <ul className="max-h-56 overflow-y-auto py-1">
            {celebrities.length === 0 && !loading ? (
              <li className="px-4 py-3 text-sm text-muted-foreground">
                {query ? 'No celebrities found.' : 'No celebrities yet.'}
              </li>
            ) : (
              celebrities.map(celebrity => (
                <li key={celebrity.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(celebrity)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-muted ${
                      value?.id === celebrity.id ? 'bg-muted font-medium' : ''
                    }`}
                  >
                    {celebrity.thumbnail_url ? (
                      <img
                        src={celebrity.thumbnail_url}
                        alt={celebrity.name}
                        className="size-8 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <span className="grid size-8 place-items-center rounded-full bg-muted shrink-0">
                        <Sparkles className="size-4 text-muted-foreground" />
                      </span>
                    )}
                    <span className="truncate">{celebrity.name}</span>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Add new celebrity */}
          <div className="border-t border-border p-1">
            <button
              type="button"
              onClick={() => { setOpen(false); setShowAddModal(true) }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <Plus className="size-4 shrink-0" />
              Add new celebrity
            </button>
          </div>
        </div>
      )}

      {/* Add celebrity modal */}
      {showAddModal && (
        <AddCelebrityModal
          onClose={() => setShowAddModal(false)}
          onCreated={handleCelebrityCreated}
        />
      )}
    </div>
  )
}
