import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Unbiased Fisher–Yates shuffle. Returns a NEW array; the input is not mutated.
 *
 * Used to randomize the gallery image order on every page load. The shuffled
 * order is ephemeral by design — it is never persisted (no localStorage, no
 * database) so each fresh page load can produce a different order. Call it
 * AFTER any filtering/query so filters apply first, then the matching results
 * are randomized.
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
 * Relative height of a card, expressed as `height / width`. This is only used
 * to decide *which column* a card belongs to — the browser still sizes the
 * real card from the image's own `width`/`height`, so the two never disagree.
 */
export function heightRatio(image: AspectRatioInput): number {
  if (image.width && image.height && image.width > 0 && image.height > 0) {
    return image.height / image.width
  }
  if (image.ratio === 'aspect-[4/3]') return LANDSCAPE_HEIGHT_RATIO
  return PORTRAIT_HEIGHT_RATIO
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


