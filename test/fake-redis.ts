import type { CacheStoreClient } from '@/lib/cache/store'

// ---------------------------------------------------------------------------
// In-memory stand-in for Upstash Redis, used by the cache unit tests.
//
// It mimics the parts of the Redis API the cache engine depends on, including
// JSON round-tripping (so non-serialisable values fail loudly), TTL expiry on a
// virtual clock, sets, counters, a simple SCAN and an "everything fails" switch
// used to prove the Supabase fallback path (phase 18).
// ---------------------------------------------------------------------------

interface Entry {
  value: unknown
  expiresAt: number | null
}

function jsonRoundTrip(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value))
}

export class FakeRedis implements CacheStoreClient {
  private readonly store = new Map<string, Entry>()
  private readonly sets = new Map<string, Set<string>>()
  private clock = 1_700_000_000_000

  /** When true every command rejects, simulating a Redis outage. */
  failAll = false

  /** Number of times each command was issued (for assertions). */
  readonly commandCounts = new Map<string, number>()

  advance(ms: number): void {
    this.clock += ms
  }

  get size(): number {
    return this.store.size
  }

  has(key: string): boolean {
    return this.getEntry(key) !== undefined
  }

  keysPresent(): string[] {
    return [...this.store.keys()].filter((key) => this.getEntry(key) !== undefined)
  }

  setMembers(key: string): string[] {
    return [...(this.sets.get(key) ?? [])]
  }

  private record(command: string): void {
    this.commandCounts.set(command, (this.commandCounts.get(command) ?? 0) + 1)
    if (this.failAll) throw new Error('redis unavailable')
  }

  private getEntry(key: string): Entry | undefined {
    const entry = this.store.get(key)
    if (!entry) return undefined
    if (entry.expiresAt !== null && entry.expiresAt <= this.clock) {
      this.store.delete(key)
      return undefined
    }
    return entry
  }

  async get<TData = unknown>(key: string): Promise<TData | null> {
    this.record('get')
    const entry = this.getEntry(key)
    if (!entry) return null
    return jsonRoundTrip(entry.value) as TData
  }

  async set(key: string, value: unknown, opts?: { ex?: number }): Promise<unknown> {
    this.record('set')
    const ttl = opts?.ex
    this.store.set(key, {
      value: jsonRoundTrip(value),
      expiresAt: typeof ttl === 'number' && ttl > 0 ? this.clock + ttl * 1000 : null,
    })
    return 'OK'
  }

  async del(...keys: string[]): Promise<unknown> {
    this.record('del')
    let removed = 0
    for (const key of keys) {
      if (this.store.delete(key)) removed += 1
      this.sets.delete(key)
    }
    return removed
  }

  async sadd(key: string, member: string, ...members: string[]): Promise<unknown> {
    this.record('sadd')
    const set = this.sets.get(key) ?? new Set<string>()
    for (const value of [member, ...members]) set.add(value)
    this.sets.set(key, set)
    return set.size
  }

  async expire(key: string, seconds: number): Promise<unknown> {
    this.record('expire')
    const entry = this.store.get(key)
    if (entry) entry.expiresAt = this.clock + seconds * 1000
    return 1
  }

  async smembers(key: string): Promise<string[]> {
    this.record('smembers')
    return [...(this.sets.get(key) ?? [])]
  }

  async incr(key: string): Promise<number> {
    this.record('incr')
    const entry = this.getEntry(key)
    const current =
      entry && typeof entry.value === 'number'
        ? entry.value
        : entry && typeof entry.value === 'string'
          ? Number.parseInt(entry.value, 10) || 0
          : 0
    const next = current + 1
    this.store.set(key, { value: next, expiresAt: null })
    return next
  }

  async scan(
    cursor: string | number,
    opts: { match: string; count?: number }
  ): Promise<[string, string[]]> {
    this.record('scan')
    const pattern = new RegExp(
      `^${opts.match.replace(/[.+?^${}()|[\]\\]/g, '\\$&').split('*').join('.*')}$`
    )
    const all = this.keysPresent().filter((key) => pattern.test(key)).sort()
    const pageSize = opts.count ?? 100
    const start = Number.parseInt(String(cursor), 10) || 0
    const page = all.slice(start, start + pageSize)
    const nextCursor = start + pageSize >= all.length ? '0' : String(start + pageSize)
    return [nextCursor, page]
  }
}