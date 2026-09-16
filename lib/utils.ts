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

