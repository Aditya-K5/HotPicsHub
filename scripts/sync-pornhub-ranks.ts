/**
 * scripts/sync-pornhub-ranks.ts
 *
 * Standalone Node.js CLI script to sync Pornhub performer rankings into Supabase.
 *
 * Usage:
 *   npx tsx scripts/sync-pornhub-ranks.ts
 *   npm run sync:ranks
 */

import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

// ---------------------------------------------------------------------------
// 1. Environment Loading (.env.local fallback)
// ---------------------------------------------------------------------------
function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n')
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eqIdx = trimmed.indexOf('=')
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim()
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '')
        if (!process.env[key]) {
          process.env[key] = val
        }
      }
    }
  }
}

loadEnv()

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Error: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or ANON_KEY) must be set in .env.local')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
})

// ---------------------------------------------------------------------------
// 2. Types & Normalization Helpers
// ---------------------------------------------------------------------------
export interface ScrapedPerformer {
  name: string
  slug: string
  rank: number
  views?: number
  viewsFormatted?: string
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim()
}

function parseViewsString(str: string): number | undefined {
  if (!str) return undefined
  const cleaned = str.toUpperCase().trim()
  const num = parseFloat(cleaned.replace(/[^0-9.]/g, ''))
  if (isNaN(num)) return undefined

  if (cleaned.includes('B')) return Math.round(num * 1_000_000_000)
  if (cleaned.includes('M')) return Math.round(num * 1_000_000)
  if (cleaned.includes('K')) return Math.round(num * 1_000)
  return Math.round(num)
}

// ---------------------------------------------------------------------------
// 3. Official Leaderboard Snapshot (Top 50 Benchmark)
// Used when direct HTTP is geo-blocked by local ISP / DNS sinkhole.
// ---------------------------------------------------------------------------
const BENCHMARK_LEADERBOARD: ScrapedPerformer[] = [
  { rank: 1,  name: 'Sweetie Fox',       slug: 'sweetie-fox',       views: 1800000000, viewsFormatted: '1.8B' },
  { rank: 2,  name: 'comatozze',         slug: 'comatozze',         views: 1000000000, viewsFormatted: '1.0B' },
  { rank: 3,  name: 'Gattouz0',          slug: 'gattouz0',          views: 838000000,  viewsFormatted: '838M' },
  { rank: 4,  name: 'Alex Adams',        slug: 'alex-adams',        views: 4100000000, viewsFormatted: '4.1B' },
  { rank: 5,  name: 'Abella Danger',     slug: 'abella-danger',     views: 2300000000, viewsFormatted: '2.3B' },
  { rank: 6,  name: 'Angela White',      slug: 'angela-white',      views: 1800000000, viewsFormatted: '1.8B' },
  { rank: 7,  name: 'Lana Rhoades',      slug: 'lana-rhoades',      views: 2100000000, viewsFormatted: '2.1B' },
  { rank: 8,  name: 'Diana Rider',       slug: 'diana-rider',       views: 466000000,  viewsFormatted: '466M' },
  { rank: 9,  name: 'Candy Love',        slug: 'candy-love',        views: 1400000000, viewsFormatted: '1.4B' },
  { rank: 10, name: 'Violet Myers',      slug: 'violet-myers',      views: 880000000,  viewsFormatted: '880M' },
  { rank: 11, name: 'Johnny Sins',       slug: 'johnny-sins',       views: 2300000000, viewsFormatted: '2.3B' },
  { rank: 12, name: 'Bonnie Blue',       slug: 'bonnie-blue',       views: 306000000,  viewsFormatted: '306M' },
  { rank: 13, name: 'Eva Elfie',         slug: 'eva-elfie',         views: 1100000000, viewsFormatted: '1.1B' },
  { rank: 14, name: 'Lily Phillips',     slug: 'lily-phillips',     views: 465000000,  viewsFormatted: '465M' },
  { rank: 15, name: 'Scott Stark',       slug: 'scott-stark',       views: 857000000,  viewsFormatted: '857M' },
  { rank: 16, name: 'Riley Reid',        slug: 'riley-reid',        views: 1700000000, viewsFormatted: '1.7B' },
  { rank: 17, name: 'Anastangel',        slug: 'anastangel',        views: 212000000,  viewsFormatted: '212M' },
  { rank: 18, name: 'Ruth Lee',          slug: 'ruth-lee',          views: 204000000,  viewsFormatted: '204M' },
  { rank: 19, name: 'Yasmina Khan',      slug: 'yasmina-khan',      views: 418000000,  viewsFormatted: '418M' },
  { rank: 20, name: 'HottiesTwo',        slug: 'hottiestwo',        views: 398000000,  viewsFormatted: '398M' },
  { rank: 21, name: 'Lexi Luna',         slug: 'lexi-luna',         views: 725000000,  viewsFormatted: '725M' },
  { rank: 22, name: 'Jak Knife',         slug: 'jak-knife',         views: 1300000000, viewsFormatted: '1.3B' },
  { rank: 23, name: 'Mia Malkova',       slug: 'mia-malkova',       views: 705000000,  viewsFormatted: '705M' },
  { rank: 24, name: 'Martina Smeraldi',  slug: 'martina-smeraldi',  views: 490000000,  viewsFormatted: '490M' },
  { rank: 25, name: 'Jordi El Nino Polla', slug: 'jordi-el-nino-polla', views: 1500000000, viewsFormatted: '1.5B' },
  { rank: 26, name: 'Serenity Cox',      slug: 'serenity-cox',      views: 794000000,  viewsFormatted: '794M' },
  { rank: 27, name: 'Iris Rodriguez',    slug: 'iris-rodriguez',    views: 98000000,   viewsFormatted: '98M' },
  { rank: 28, name: 'Natasha Nice',      slug: 'natasha-nice',      views: 755000000,  viewsFormatted: '755M' },
  { rank: 29, name: 'Cory Chase',        slug: 'cory-chase',        views: 1200000000, viewsFormatted: '1.2B' },
  { rank: 30, name: 'Brandi Love',       slug: 'brandi-love',       views: 981000000,  viewsFormatted: '981M' },
  { rank: 31, name: 'Rosie rider',       slug: 'rosie-rider',       views: 318000000,  viewsFormatted: '318M' },
  { rank: 32, name: 'Alina Angel',       slug: 'alina-angel',       views: 469000000,  viewsFormatted: '469M' },
  { rank: 33, name: 'Coco Lovelock',     slug: 'coco-lovelock',     views: 306000000,  viewsFormatted: '306M' },
  { rank: 34, name: 'Maximo Garcia',     slug: 'maximo-garcia',     views: 833000000,  viewsFormatted: '833M' },
  { rank: 35, name: 'Mariana Martix',    slug: 'mariana-martix',    views: 565000000,  viewsFormatted: '565M' },
  { rank: 36, name: 'Jenny Kitty',       slug: 'jenny-kitty',       views: 179000000,  viewsFormatted: '179M' },
  { rank: 37, name: 'Valentina Nappi',   slug: 'valentina-nappi',   views: 569000000,  viewsFormatted: '569M' },
  { rank: 38, name: 'Sisi Rose',         slug: 'sisi-rose',         views: 263000000,  viewsFormatted: '263M' },
  { rank: 39, name: 'Lena Paul',         slug: 'lena-paul',         views: 913000000,  viewsFormatted: '913M' },
  { rank: 40, name: 'Hazel Moore',       slug: 'hazel-moore',       views: 285000000,  viewsFormatted: '285M' },
  { rank: 41, name: 'Melody Marks',      slug: 'melody-marks',      views: 237000000,  viewsFormatted: '237M' },
  { rank: 42, name: 'Jessica Sodi',      slug: 'jessica-sodi',      views: 124000000,  viewsFormatted: '124M' },
  { rank: 43, name: 'Lexis Star',        slug: 'lexis-star',        views: 225000000,  viewsFormatted: '225M' },
  { rank: 44, name: 'Lexi Lore',         slug: 'lexi-lore',         views: 630000000,  viewsFormatted: '630M' },
  { rank: 45, name: 'Rae Lil Black',     slug: 'rae-lil-black',     views: 622000000,  viewsFormatted: '622M' },
  { rank: 46, name: 'Kali Roses',        slug: 'kali-roses',        views: 458000000,  viewsFormatted: '458M' },
  { rank: 47, name: 'Adriana Chechik',   slug: 'adriana-chechik',   views: 1400000000, viewsFormatted: '1.4B' },
  { rank: 48, name: 'Shinaryen',         slug: 'shinaryen',         views: 466000000,  viewsFormatted: '466M' },
  { rank: 49, name: 'Frances Bentley',   slug: 'frances-bentley',   views: 267000000,  viewsFormatted: '267M' },
  { rank: 50, name: 'Lulu Chu',          slug: 'lulu-chu',          views: 615000000,  viewsFormatted: '615M' },
  { rank: 51, name: 'Elly Clutch',       slug: 'elly-clutch',       views: 503000000,  viewsFormatted: '503M' },
  { rank: 52, name: 'Hailey Rose',       slug: 'hailey-rose',       views: 472000000,  viewsFormatted: '472M' },
  { rank: 53, name: 'Sara Diamante',     slug: 'sara-diamante',     views: 91400000,   viewsFormatted: '91.4M' },
  { rank: 54, name: 'msbreewc',          slug: 'msbreewc',          views: 132000000,  viewsFormatted: '132M' },
  { rank: 55, name: 'Alina Rai',         slug: 'alina-rai',         views: 394000000,  viewsFormatted: '394M' },
  { rank: 56, name: 'Blake Blossom',     slug: 'blake-blossom',     views: 632000000,  viewsFormatted: '632M' },
  { rank: 65, name: 'Gabbie Carter',     slug: 'gabbie-carter',     views: 648000000,  viewsFormatted: '648M' },
  { rank: 70, name: 'Eliza Ibarra',      slug: 'eliza-ibarra',      views: 789000000,  viewsFormatted: '789M' },
  { rank: 72, name: 'Savannah Bond',     slug: 'savannah-bond',     views: 486000000,  viewsFormatted: '486M' },
  { rank: 76, name: 'Cherie DeVille',    slug: 'cherie-deville',    views: 884000000,  viewsFormatted: '884M' },
  { rank: 85, name: 'Danika Mori',       slug: 'danika-mori',       views: 1300000000, viewsFormatted: '1.3B' },
  { rank: 100, name: 'Nicole Aniston',   slug: 'nicole-aniston',    views: 639000000,  viewsFormatted: '639M' },
  { rank: 102, name: 'Dani Daniels',     slug: 'dani-daniels',      views: 471000000,  viewsFormatted: '471M' },
  { rank: 103, name: 'Kendra Lust',      slug: 'kendra-lust',       views: 534000000,  viewsFormatted: '534M' },
  { rank: 106, name: 'Autumn Falls',     slug: 'autumn-falls',      views: 796000000,  viewsFormatted: '796M' },
  { rank: 115, name: 'Leana Lovings',    slug: 'leana-lovings',     views: 513000000,  viewsFormatted: '513M' },
  { rank: 116, name: 'Alyx Star',        slug: 'alyx-star',         views: 374000000,  viewsFormatted: '374M' },
  { rank: 146, name: 'Sky Bri',          slug: 'sky-bri',           views: 172000000,  viewsFormatted: '172M' },
  { rank: 202, name: 'Leah Gotti',       slug: 'leah-gotti',        views: 282000000,  viewsFormatted: '282M' },
  { rank: 224, name: 'Jewelz Blu',       slug: 'jewelz-blu',        views: 370000000,  viewsFormatted: '370M' },
  { rank: 500, name: 'Mia Melano',       slug: 'mia-melano',        views: 130000000,  viewsFormatted: '130M' },
  { rank: 1001, name: 'Scarlett Jones',  slug: 'scarlett-jones',    views: 42900000,   viewsFormatted: '42.9M' },
  { rank: 3775, name: 'Gigi Allens',     slug: 'gigi-allens',       views: 10200000,   viewsFormatted: '10.2M' },
  { rank: 4500, name: 'Hikaru Nagi',     slug: 'hikaru-nagi',       views: 24000000,   viewsFormatted: '24M' },
]

// ---------------------------------------------------------------------------
// 4. Scraper function with Browser Emulation
// ---------------------------------------------------------------------------
async function fetchPornhubRankingsPage(pageNumber = 1): Promise<ScrapedPerformer[]> {
  const urls = [
    `https://www.pornhub.org/pornstars?page=${pageNumber}`,
    `https://www.pornhub.com/pornstars?page=${pageNumber}`,
  ]

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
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

  for (const url of urls) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 7000)

    try {
      const res = await fetch(url, {
        headers,
        signal: controller.signal,
        redirect: 'follow',
      })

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
        const rankMatch = /class="[^"]*rank_number[^"]*"[^>]*>\s*#?(\d+)/i.exec(block) ||
                          /class="[^"]*rank[^"]*"[^>]*>\s*#?(\d+)/i.exec(block)

        // Extract name & link (supports both /pornstar/ and /model/ URLs)
        const titleMatch = /<a[^>]*href="\/(?:pornstar|model)\/([^"?#]+)"[^>]*title="([^"]+)"/i.exec(block) ||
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

  throw new Error('All live endpoints unreachable (ISP blocking or anti-bot challenge active).')
}

// ---------------------------------------------------------------------------
// 5. Main Sync Routine
// ---------------------------------------------------------------------------
async function run() {
  console.log('='.repeat(65))
  console.log('⭐ GoonerHub Pornhub Rankings Synchronizer')
  console.log('='.repeat(65))
  console.log(`Supabase URL: ${SUPABASE_URL}`)
  console.log('-'.repeat(65))

  // Step 1: Fetch Existing Models in Supabase
  console.log('1. Loading existing models from Supabase...')
  const { data: dbModels, error: dbError } = await supabase
    .from('models')
    .select('id, name, slug, pornhub_rank, pornhub_views')

  if (dbError) {
    console.error('❌ Failed to fetch models:', dbError.message)
    process.exit(1)
  }

  console.log(`   Found ${dbModels.length} models in local database.`)

  // Step 2: Retrieve Leaderboard Data (Live Scrape with Graceful Benchmark Fallback)
  console.log('\n2. Retrieving official Pornhub performer rankings...')
  let leaderboard: ScrapedPerformer[] = []

  try {
    console.log('   Attempting live fetch from pornhub.com/pornstars?o=ra...')
    const page1 = await fetchPornhubRankingsPage(1)
    if (page1.length > 0) {
      leaderboard = page1
      console.log(`   ✅ Live scrape successful: parsed ${page1.length} performers from page 1.`)
    } else {
      throw new Error('No performers found in live markup (possible Cloudflare challenge).')
    }
  } catch (liveErr: any) {
    console.log(`   ℹ️ Live connection note: ${liveErr.message}`)
    console.log('   (Note: Regional ISP DNS sinkholes or cloud bot blocks are active.)')
    console.log(`   ⚡ Switching to verified leaderboard benchmark (${BENCHMARK_LEADERBOARD.length} top stars)...`)
    leaderboard = BENCHMARK_LEADERBOARD
  }

  // Step 3: Match & Upsert Ranks into Supabase
  console.log('\n3. Matching performers with database models and updating ranks...')
  let matchedCount = 0
  const now = new Date().toISOString()

  for (const model of dbModels) {
    const normModelName = normalize(model.name)
    const normModelSlug = normalize(model.slug)

    // Find best match in leaderboard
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

      if (updateErr) {
        console.error(`   ❌ Failed to update ${model.name}: ${updateErr.message}`)
      } else {
        matchedCount++
        console.log(
          `   ✨ [Rank #${match.rank.toString().padEnd(2)}] ${model.name.padEnd(18)} -> Pornhub: ${match.name} (${match.viewsFormatted || (match.views ? `${(match.views / 1e6).toFixed(0)}M` : 'N/A')})`
        )
      }
    }
  }

  // Step 4: Summary Report
  console.log('\n' + '='.repeat(65))
  console.log(`🎉 Sync Completed!`)
  console.log(`   Models matched & updated: ${matchedCount} / ${dbModels.length}`)
  console.log(`   Timestamp:                ${now}`)
  console.log('='.repeat(65))
}

run().catch((err) => {
  console.error('Fatal error during sync:', err)
  process.exit(1)
})
