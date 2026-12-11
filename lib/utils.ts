import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Unbiased Fisher–Yates shuffle. Returns a NEW array; the input is not mutated.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

/**
 * Pseudo-random generator (Mulberry32) for deterministic seeding.
 */
function createSeededRandom(seed: number | string) {
  let s = typeof seed === 'number' ? seed : 0
  if (typeof seed === 'string') {
    for (let i = 0; i < seed.length; i++) {
      s = ((s << 5) - s + seed.charCodeAt(i)) | 0
    }
  }
  return function () {
    let t = (s += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Deterministic Fisher–Yates shuffle using a seed.
 * Given the same seed and items, produces the exact same permutation.
 * Preserves session consistency across back/forward and multi-page navigation.
 */
export function seededShuffleArray<T>(items: readonly T[], seed: number | string): T[] {
  const random = createSeededRandom(seed)
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

/**
 * Restores an image array according to a stored ID order (e.g. from sessionStorage).
 * Any newly added items not present in storedIds are appended at the end.
 */
export function applyStoredOrder<T extends { id: string }>(
  items: readonly T[],
  storedIds: readonly string[]
): T[] {
  if (!storedIds || storedIds.length === 0) return [...items]
  const map = new Map<string, T>()
  for (const item of items) {
    map.set(item.id, item)
  }
  const ordered: T[] = []
  for (const id of storedIds) {
    const item = map.get(id)
    if (item) {
      ordered.push(item)
      map.delete(id)
    }
  }
  for (const remaining of map.values()) {
    ordered.push(remaining)
  }
  return ordered
}

// ---------------------------------------------------------------------------
// Masonry packing
// ---------------------------------------------------------------------------

/** The aspect information a masonry card needs to be placed. */
export type AspectRatioInput = {
  width?: number | null
  height?: number | null
  /** Legacy ratio bucket used when the real pixel size is unknown. */
  ratio?: string | null
}

/** Height ÷ width for a portrait (3:4) card — also the safe default. */
export const PORTRAIT_HEIGHT_RATIO = 4 / 3
/** Height ÷ width for a landscape (4:3) card. */
export const LANDSCAPE_HEIGHT_RATIO = 3 / 4

/**
 * Compute rendered card aspect ratio (`width / height`).
 * Horizontal (landscape) cards are given a slightly taller frame so they
 * feel balanced next to vertical cards without squishing overlay badges.
 */
export function getGalleryCardAspect(image: AspectRatioInput): {
  ratio: number
  isHorizontal: boolean
} {
  if (image.width && image.height && image.width > 0 && image.height > 0) {
    const natural = image.width / image.height
    if (natural > 1.02) {
      // Make width slightly wider relative to height for horizontal cards (e.g. 4:3 -> ~1.46, 3:2 -> ~1.65)
      const adjusted = Math.min(1.9, Math.max(1.4, natural * 1.1))
      return { ratio: adjusted, isHorizontal: true }
    }
    return { ratio: natural, isHorizontal: false }
  }
  if (image.ratio === 'aspect-[4/3]') {
    return { ratio: 1.48, isHorizontal: true }
  }
  return { ratio: 0.75, isHorizontal: false }
}

/**
 * Relative height of a card, expressed as `height / width`. This is only used
 * to decide *which column* a card belongs to — the browser still sizes the
 * real card from the image's own `width`/`height`, so the two never disagree.
 */
export function heightRatio(image: AspectRatioInput): number {
  return 1 / getGalleryCardAspect(image).ratio
}

/** Vertical gutter cost in the same units as `heightRatio` (≈16px / 320px). */
const GUTTER_UNIT = 0.05

export type MasonryColumn<T> = Array<{ item: T; index: number }>

/**
 * Packs `items` into `columnCount` balanced columns the way Pinterest does:
 * every card is appended to whichever column is currently the shortest.
 *
 * Two properties matter for an infinite-scroll gallery:
 *
 *  1. **Prefix stable.** A card's column depends only on the cards before it,
 *     so appending the next page of results never moves a card that is already
 *     on screen — the reader keeps their place while scrolling.
 *  2. **Nothing is skipped.** Cards fill leftover space at the bottom of a
 *     short column instead of waiting for the next row, which is what removes
 *     the vertical holes a CSS multi-column (`columns-*`) grid produces.
 *
 * `index` is the card's position in the input array, so callers can keep using
 * it for `data-idx`, viewer order and impression tracking.
 */
export function distributeIntoColumns<T>(
  items: readonly T[],
  columnCount: number,
  measure: (item: T) => number = () => 1
): MasonryColumn<T>[] {
  const count = Math.max(1, Math.floor(columnCount) || 1)
  const columns: MasonryColumn<T>[] = Array.from({ length: count }, () => [])
  const heights = new Array<number>(count).fill(0)

  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    let shortest = 0
    for (let c = 1; c < count; c++) {
      // `- 1e-6` keeps ties going to the left-most column.
      if (heights[c] < heights[shortest] - 1e-6) shortest = c
    }
    heights[shortest] += Math.max(measure(item), 0.01) + GUTTER_UNIT
    columns[shortest].push({ item, index })
  }

  return columns
}

export type MasonryState<T> = {
  columnCount: number
  columns: MasonryColumn<T>[]
  heights: number[]
  itemCount: number
}

/**
 * Incremental masonry packing: reuses existing column assignments and heights
 * when items are appended, avoiding full O(N) recalculation and preserving
 * object identity for already-rendered items so React can skip virtual DOM diffing.
 */
export function distributeIntoColumnsIncremental<T>(
  items: readonly T[],
  columnCount: number,
  measure: (item: T) => number = () => 1,
  prevState?: MasonryState<T> | null
): { columns: MasonryColumn<T>[]; state: MasonryState<T> } {
  const count = Math.max(1, Math.floor(columnCount) || 1)

  // Re-use previous state if column count is unchanged and new items are merely appended
  if (
    prevState &&
    prevState.columnCount === count &&
    prevState.itemCount <= items.length &&
    prevState.columns.length === count
  ) {
    const columns: MasonryColumn<T>[] = prevState.columns.map((col) => [...col])
    const heights = [...prevState.heights]

    for (let index = prevState.itemCount; index < items.length; index++) {
      const item = items[index]
      let shortest = 0
      for (let c = 1; c < count; c++) {
        if (heights[c] < heights[shortest] - 1e-6) shortest = c
      }
      heights[shortest] += Math.max(measure(item), 0.01) + GUTTER_UNIT
      columns[shortest].push({ item, index })
    }

    const state: MasonryState<T> = {
      columnCount: count,
      columns,
      heights,
      itemCount: items.length,
    }
    return { columns, state }
  }

  // Full recalculation if column count changed or items were replaced/reordered
  const columns: MasonryColumn<T>[] = Array.from({ length: count }, () => [])
  const heights = new Array<number>(count).fill(0)

  for (let index = 0; index < items.length; index++) {
    const item = items[index]
    let shortest = 0
    for (let c = 1; c < count; c++) {
      if (heights[c] < heights[shortest] - 1e-6) shortest = c
    }
    heights[shortest] += Math.max(measure(item), 0.01) + GUTTER_UNIT
    columns[shortest].push({ item, index })
  }

  const state: MasonryState<T> = {
    columnCount: count,
    columns,
    heights,
    itemCount: items.length,
  }

  return { columns, state }
}


