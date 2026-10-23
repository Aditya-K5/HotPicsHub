'use client'

import { useMemo, useRef, useState } from 'react'
import { Loader2, Plus, X } from 'lucide-react'
import { toast } from 'sonner'
import { createTag } from '@/lib/actions/taxonomy-actions'

export type TagItem = { id: string; name: string }

interface TagComboboxProps {
  /** Full pool of known tags (controlled by the parent). */
  allTags: TagItem[]
  /** Currently selected tags (controlled by the parent). */
  selected: TagItem[]
  /** Called whenever the selection changes. */
  onChange: (tags: TagItem[]) => void
  /** Called when a brand-new tag is created so the parent can grow its pool. */
  onTagCreated?: (tag: TagItem) => void
  placeholder?: string
  inputId?: string
}

/**
 * Reusable tag selector/combobox shared by the Upload form and the
 * Edit-image modal. Supports search, multi-select, chip removal, and
 * creating brand-new tags directly from the input.
 *
 * Tag creation goes through the single `createTag` server action so both
 * forms share the exact same dedupe/race-condition logic.
 */
export function TagCombobox({
  allTags,
  selected,
  onChange,
  onTagCreated,
  placeholder = 'Search or add tags...',
  inputId,
}: TagComboboxProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const selectedIds = useMemo(() => new Set(selected.map(t => t.id)), [selected])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allTags.filter(
      t => !selectedIds.has(t.id) && (!q || t.name.toLowerCase().includes(q))
    )
  }, [allTags, query, selectedIds])

  // Case-insensitive exact match — reuses the existing tag instead of creating
  // a duplicate like "Photography" / "photography" / "PHOTOGRAPHY".
  const exactMatch = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return undefined
    return allTags.find(t => t.name.trim().toLowerCase() === q)
  }, [allTags, query])

  const canCreate = query.trim().length > 0 && !exactMatch

  function selectTag(tag: TagItem) {
    if (selectedIds.has(tag.id)) {
      setQuery('')
      setActiveIndex(0)
      setOpen(false)
      return
    }
    onChange([...selected, tag])
    setQuery('')
    setActiveIndex(0)
    setOpen(false)
  }

  async function handleCreate(customName?: string) {
    const name = (customName ?? query).trim().replace(/^#+/, '')
    if (!name || creating) return

    // If a case-insensitive match already exists in the pool, select it
    // instead of failing (also covers duplicates created by other admins).
    const existing = allTags.find(t => t.name.trim().toLowerCase() === name.toLowerCase())
    if (existing) {
      selectTag(existing)
      return
    }

    setCreating(true)
    const res = await createTag(name)
    setCreating(false)
    if (res.error || !res.tag) {
      toast.error(res.error || 'Failed to create tag')
      return
    }
    onTagCreated?.(res.tag)
    onChange([...selected, res.tag])
    setQuery('')
    setActiveIndex(0)
    setOpen(false)
    inputRef.current?.focus()
  }

  function commitTag(rawName?: string) {
    const name = (rawName ?? query).trim().replace(/^#+/, '')
    if (!name) return

    // 1. If an exact case-insensitive match exists in known pool
    const exact = allTags.find(t => t.name.trim().toLowerCase() === name.toLowerCase())
    if (exact) {
      selectTag(exact)
      return
    }

    // 2. If dropdown is open and user navigated with arrow keys to a filtered item
    if (open && filtered[activeIndex]) {
      selectTag(filtered[activeIndex])
      return
    }

    // 3. If filtered results exist, select top match
    if (filtered.length > 0 && !rawName) {
      selectTag(filtered[0])
      return
    }

    // 4. Otherwise create brand-new tag
    handleCreate(name)
  }

  function removeTag(tag: TagItem) {
    onChange(selected.filter(t => t.id !== tag.id))
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex(i => Math.min(i + 1, Math.max(filtered.length - 1, 0)))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(i => Math.max(i - 1, 0))
    } else if (event.key === 'Enter' || event.keyCode === 13 || event.key === ',') {
      event.preventDefault()
      commitTag()
    } else if (event.key === 'Escape') {
      setOpen(false)
    } else if (event.key === 'Backspace' && !query && selected.length > 0) {
      onChange(selected.slice(0, -1))
    }
  }

  function handleInputChange(val: string) {
    if (val.includes(',')) {
      const parts = val.split(',')
      for (const part of parts) {
        if (part.trim()) {
          commitTag(part.trim())
        }
      }
      return
    }
    setQuery(val)
    setOpen(true)
    setActiveIndex(0)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <input
          ref={inputRef}
          id={inputId}
          value={query}
          onChange={e => handleInputChange(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = setTimeout(() => setOpen(false), 200)
          }}
          onKeyDown={handleKeyDown}
          disabled={creating}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
          className="w-full h-11 rounded-xl border border-input bg-background px-3 outline-none focus:ring-4 focus:ring-ring/10 disabled:opacity-60"
          placeholder={placeholder}
          aria-label={placeholder}
          aria-autocomplete="list"
          role="combobox"
          aria-expanded={open}
        />
        {creating && (
          <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground" aria-hidden="true" />
        )}

        {open && (query.trim() || filtered.length > 0) && (
          <div className="absolute top-full left-0 z-30 mt-1 w-full overflow-hidden rounded-xl border border-border bg-popover shadow-md">
            <div className="max-h-60 overflow-y-auto p-1" role="listbox" aria-label="Tag options">
              {filtered.map((tag, index) => (
                <button
                  key={tag.id}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectTag(tag)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${index === activeIndex ? 'bg-muted' : 'hover:bg-muted'}`}
                >
                  {tag.name}
                </button>
              ))}
              {canCreate && (
                <button
                  type="button"
                  onClick={() => handleCreate()}
                  disabled={creating}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-primary hover:bg-primary/10 flex items-center gap-2 transition disabled:opacity-60"
                >
                  {creating ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
                  Create &quot;{query.trim()}&quot;
                </button>
              )}
              {filtered.length === 0 && !canCreate && (
                <div className="px-3 py-2 text-sm text-muted-foreground">No matching tags found.</div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Selected tag chips */}
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2" role="list" aria-label="Selected tags">
          {selected.map(tag => (
            <span
              key={tag.id}
              role="listitem"
              className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-primary/10 pl-3 pr-1 py-1 text-xs font-medium text-primary"
            >
              <span className="truncate">{tag.name}</span>
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove tag ${tag.name}`}
                className="grid size-4 shrink-0 place-items-center rounded-full hover:bg-primary/20 transition"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
