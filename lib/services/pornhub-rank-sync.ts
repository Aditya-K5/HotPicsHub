/**
 * lib/services/pornhub-rank-sync.ts
 *
 * Core service for syncing performer rankings between Pornhub and HotPicsHub.
 * Supports:
 * - Direct HTTP scraping with realistic browser emulation
 * - Polite rate limiting (1.8s - 2.5s jittered delay between requests)
 * - USA proxy / VPN routing via undici ProxyAgent
 * - Static seed fallback (lib/data/pornhub-top100-seed.json)
 * - Supabase models table upsert and cache revalidation
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { ProxyAgent } from 'undici'
import seedBenchmark from '../data/pornhub-top100-seed.json'

export interface ScrapedPerformer {
  rank: number
  name: string
  slug: string
  views?: number
  viewsFormatted?: string
}

export interface SyncOptions {
  supabaseUrl?: string
  supabaseKey?: string
  proxyUrl?: string
  timeoutMs?: number
  forceBenchmark?: boolean
  maxPages?: number
}

export interface SyncResult {
  success: boolean
  source: 'live-scrape' | 'benchmark-snapshot'
  proxyUsed: string | null
  totalDbModels: number
  matchedCount: number
  updatedModels: Array<{
    id?: string
    name: string
    rank: number
    views?: number
    slug: string
  }>
  timestamp: string
  error?: string
}

// ---------------------------------------------------------------------------
// 1. Static Seed Fallback (Top 100+ Performer Leaderboard)
// ---------------------------------------------------------------------------
export const BENCHMARK_LEADERBOARD: ScrapedPerformer[] = seedBenchmark as ScrapedPerformer[]

// ---------------------------------------------------------------------------
// 2. Helpers: Normalization, Parsing & Polite Pacing
// ---------------------------------------------------------------------------
export function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim()
}

export function parseViewsString(str: string): number | undefined {
  if (!str) return undefined
  const cleaned = str.toUpperCase().trim()
  const num = parseFloat(cleaned.replace(/[^0-9.]/g, ''))
  if (isNaN(num)) return undefined

  if (cleaned.includes('B')) return Math.round(num * 1_000_000_000)
  if (cleaned.includes('M')) return Math.round(num * 1_000_000)
  if (cleaned.includes('K')) return Math.round(num * 1_000)
  return Math.round(num)
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Returns a polite delay with random jitter (default: 1.8s - 2.5s)
 * Prevents triggering Cloudflare rate limits and IP reputation penalties.
 */
export function getPoliteDelay(baseMs = 1800, jitterMs = 700): number {
  return baseMs + Math.floor(Math.random() * jitterMs)
}

const ROTATING_USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0',
]

// ---------------------------------------------------------------------------
// 3. Live Pornhub Page Scraper (with Proxy & Polite Pacing)
// ---------------------------------------------------------------------------
export async function scrapePornhubPage(
  pageNumber = 1,
  proxyUrl?: string,
  timeoutMs = 8000
): Promise<ScrapedPerformer[]> {
  const urls = [
    `https://www.pornhub.org/pornstars?page=${pageNumber}`,
    `https://www.pornhub.com/pornstars?page=${pageNumber}`,
  ]

  const userAgent =
    ROTATING_USER_AGENTS[Math.floor(Math.random() * ROTATING_USER_AGENTS.length)]

  const headers = {
    'User-Agent': userAgent,
    'Accept':
      'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Sec-Ch-Ua': '"Chromium";v="130", "Google Chrome";v="130"',
    'Sec-Ch-Ua-Mobile': '?0',
    'Sec-Ch-Ua-Platform': '"Windows"',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1',
  }

  const dispatcher = proxyUrl ? new ProxyAgent(proxyUrl) : undefined

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i]

    // Polite delay before secondary endpoint attempt
    if (i > 0) {
      await sleep(getPoliteDelay(1800, 700))
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), timeoutMs)

    try {
      const fetchOpts: any = {
        headers,
        signal: controller.signal,
        redirect: 'follow',
      }
      if (dispatcher) {
        fetchOpts.dispatcher = dispatcher
      }

      const res = await fetch(url, fetchOpts)
      clearTimeout(timeout)

      if (!res.ok) continue

      const html = await res.text()

      // Regex parse pornstar / model items from HTML
      const performerRegex = /<li[^>]*class="[^"]*pornstarItem[^"]*"[^>]*>([\s\S]*?)<\/li>/gi
      const performers: ScrapedPerformer[] = []
      let match: RegExpExecArray | null

      while ((match = performerRegex.exec(html)) !== null) {
        const block = match[1]

        // Extract rank
        const rankMatch =
          /class="[^"]*rank_number[^"]*"[^>]*>\s*#?(\d+)/i.exec(block) ||
          /class="[^"]*rank[^"]*"[^>]*>\s*#?(\d+)/i.exec(block)

        // Extract name & link (supports both /pornstar/ and /model/ URLs)
        const titleMatch =
          /<a[^>]*href="\/(?:pornstar|model)\/([^"?#]+)"[^>]*title="([^"]+)"/i.exec(block) ||
          /<a[^>]*href="\/(?:pornstar|model)\/([^"?#]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(block)

        // Extract views
        const viewsMatch = /class="[^"]*views[^"]*"[^>]*>([\s\S]*?)<\/span>/i.exec(block)

        if (rankMatch && titleMatch) {
          const rank = parseInt(rankMatch[1], 10)
          const slug = titleMatch[1].trim()
          const name = titleMatch[2].replace(/<[^>]+>/g, '').trim()
          const rawViews = viewsMatch ? viewsMatch[1].replace(/<[^>]+>/g, '').trim() : ''

          performers.push({
            rank,
            name,
            slug,
            views: parseViewsString(rawViews),
            viewsFormatted: rawViews,
          })
        }
      }

      if (performers.length > 0) {
        return performers
      }
    } catch {
      clearTimeout(timeout)
    }
  }

  throw new Error('All live endpoints unreachable (network block or anti-bot challenge active).')
}

// ---------------------------------------------------------------------------
// 4. Multi-Page Polite Scraper
// ---------------------------------------------------------------------------
export async function scrapeMultiPageLeaderboard(
  maxPages = 2,
  proxyUrl?: string,
  timeoutMs = 8000
): Promise<ScrapedPerformer[]> {
  const allPerformers: ScrapedPerformer[] = []

  for (let page = 1; page <= maxPages; page++) {
    if (page > 1) {
      // Polite delay between consecutive page fetches (1.8s - 2.5s with random jitter)
      await sleep(getPoliteDelay(1800, 700))
    }

    try {
      const pagePerformers = await scrapePornhubPage(page, proxyUrl, timeoutMs)
      allPerformers.push(...pagePerformers)
    } catch (err) {
      if (page === 1) throw err
      // If later pages fail, keep whatever earlier pages retrieved
      break
    }
  }

  return allPerformers
}

// ---------------------------------------------------------------------------
// 5. Main Service Function: syncPornhubRankings
// ---------------------------------------------------------------------------
export async function syncPornhubRankings(options: SyncOptions = {}): Promise<SyncResult> {
  const supabaseUrl =
    options.supabaseUrl ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL
  const supabaseKey =
    options.supabaseKey ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase URL and Key must be provided or configured in environment.')
  }

  const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  })

  // Detect proxy from options or environment
  const proxyUrl =
    options.proxyUrl ||
    process.env.PORNHUB_SYNC_PROXY ||
    process.env.HTTPS_PROXY ||
    process.env.HTTP_PROXY ||
    process.env.ALL_PROXY ||
    null

  // 1. Fetch current models from Supabase
  const { data: dbModels, error: dbError } = await supabase
    .from('models')
    .select('id, name, slug, pornhub_rank, pornhub_views')

  if (dbError) {
    throw new Error(`Failed to fetch models from Supabase: ${dbError.message}`)
  }

  // 2. Fetch Leaderboard (Live scrape or fallback benchmark)
  let leaderboard: ScrapedPerformer[] = []
  let source: 'live-scrape' | 'benchmark-snapshot' = 'live-scrape'

  if (options.forceBenchmark) {
    leaderboard = BENCHMARK_LEADERBOARD
    source = 'benchmark-snapshot'
  } else {
    try {
      const livePerformers = await scrapeMultiPageLeaderboard(
        options.maxPages || 1,
        proxyUrl || undefined,
        options.timeoutMs
      )
      if (livePerformers && livePerformers.length > 0) {
        leaderboard = livePerformers
        source = 'live-scrape'
      } else {
        throw new Error('Empty performer list returned from live scrape.')
      }
    } catch {
      // Graceful fallback to verified benchmark
      leaderboard = BENCHMARK_LEADERBOARD
      source = 'benchmark-snapshot'
    }
  }

  // 3. Match and Update Models in Supabase
  const now = new Date().toISOString()
  const updatedModels: Array<{ id?: string; name: string; rank: number; views?: number; slug: string }> = []

  for (const model of dbModels || []) {
    const normModelName = normalize(model.name)
    const normModelSlug = normalize(model.slug)

    const match = leaderboard.find((p) => {
      const normPName = normalize(p.name)
      const normPSlug = normalize(p.slug)
      return (
        normPName === normModelName ||
        normPSlug === normModelSlug ||
        normPName.includes(normModelName) ||
        normModelName.includes(normPName)
      )
    })

    if (match) {
      const updates = {
        pornhub_rank: match.rank,
        pornhub_views: match.views ?? model.pornhub_views,
        pornhub_slug: match.slug,
        rank_updated_at: now,
      }

      const { error: updateErr } = await supabase
        .from('models')
        .update(updates)
        .eq('id', model.id)

      if (!updateErr) {
        updatedModels.push({
          id: model.id,
          name: model.name,
          rank: match.rank,
          views: match.views,
          slug: match.slug,
        })
      }
    }
  }

  // Revalidate Next.js cache for /pornstar and related routes if running in server runtime
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/pornstar')
    revalidatePath('/models')
    revalidatePath('/admin/models')
    revalidatePath('/admin/pornstars')
    revalidatePath('/admin')
  } catch {
    // revalidatePath is a no-op outside Next.js request context
  }

  return {
    success: true,
    source,
    proxyUsed: proxyUrl,
    totalDbModels: dbModels?.length || 0,
    matchedCount: updatedModels.length,
    updatedModels,
    timestamp: now,
  }
}
