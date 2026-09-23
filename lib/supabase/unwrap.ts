/**
 * Utility to unwrap relations returned from Supabase joins, which can return
 * either a single object, an array of length 1, or null/undefined.
 */
export function unwrapJoin<T>(val: T | T[] | null | undefined): T | null {
  if (!val) return null
  return Array.isArray(val) ? (val[0] ?? null) : val
}
