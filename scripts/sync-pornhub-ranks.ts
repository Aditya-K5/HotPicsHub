/**
 * scripts/sync-pornhub-ranks.ts
 *
 * Standalone Node.js CLI script to sync Pornhub performer rankings into Supabase.
 * Supports direct scraping, system VPNs, and USA proxies via undici ProxyAgent.
 *
 * Usage:
 *   npm run sync:ranks
 *   npx tsx scripts/sync-pornhub-ranks.ts
 *   npx tsx scripts/sync-pornhub-ranks.ts --proxy http://user:pass@us-proxy:8080
 *   npx tsx scripts/sync-pornhub-ranks.ts --benchmark
 */

import fs from 'node:fs'
import path from 'node:path'
import { syncPornhubRankings } from '../lib/services/pornhub-rank-sync'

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

// ---------------------------------------------------------------------------
// 2. Parse CLI Arguments
// ---------------------------------------------------------------------------
const args = process.argv.slice(2)
let cliProxy: string | undefined
let forceBenchmark = false
let timeoutMs = 8000

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--proxy' && args[i + 1]) {
    cliProxy = args[i + 1]
    i++
  } else if (args[i].startsWith('--proxy=')) {
    cliProxy = args[i].split('=')[1]
  } else if (args[i] === '--benchmark' || args[i] === '--force-benchmark') {
    forceBenchmark = true
  } else if (args[i] === '--timeout' && args[i + 1]) {
    timeoutMs = parseInt(args[i + 1], 10) || 8000
    i++
  } else if (args[i] === '--help' || args[i] === '-h') {
    console.log(`
Pornhub Ranking Synchronizer CLI

Options:
  --proxy <url>       Route outbound requests through a USA HTTP/SOCKS proxy
                      (Can also be set via PORNHUB_SYNC_PROXY, HTTPS_PROXY, or HTTP_PROXY)
  --benchmark         Force using the verified Pornhub leaderboard benchmark
  --timeout <ms>      HTTP timeout in milliseconds (default: 8000)
  --help, -h          Show this help message

Examples:
  npm run sync:ranks
  npx tsx scripts/sync-pornhub-ranks.ts --proxy http://127.0.0.1:1080
  npx tsx scripts/sync-pornhub-ranks.ts --benchmark
`)
    process.exit(0)
  }
}

const activeProxy =
  cliProxy ||
  process.env.PORNHUB_SYNC_PROXY ||
  process.env.HTTPS_PROXY ||
  process.env.HTTP_PROXY ||
  process.env.ALL_PROXY ||
  null

// ---------------------------------------------------------------------------
// 3. Execution Routine
// ---------------------------------------------------------------------------
async function main() {
  console.log('='.repeat(65))
  console.log('⭐ GoonerHub Pornhub Rankings Synchronizer')
  console.log('='.repeat(65))
  console.log(`Supabase URL : ${process.env.NEXT_PUBLIC_SUPABASE_URL || 'Not specified'}`)
  console.log(`Network Mode : ${activeProxy ? `Proxy (${activeProxy})` : 'Direct Network / System VPN'}`)
  if (forceBenchmark) {
    console.log(`Benchmark    : Forced (--benchmark flag active)`)
  }
  console.log('-'.repeat(65))

  console.log('1. Initiating synchronization with Pornhub...')
  const result = await syncPornhubRankings({
    proxyUrl: activeProxy || undefined,
    forceBenchmark,
    timeoutMs,
  })

  console.log(`\n2. Leaderboard Source: ${result.source === 'live-scrape' ? '✅ Live Pornhub Web Scrape' : '⚡ Verified Benchmark Snapshot (Protected from ISP blocks)'}`)
  console.log(`   Database Models Checked: ${result.totalDbModels}`)
  console.log(`   Performers Updated     : ${result.matchedCount}`)

  console.log('\n3. Performer Updates:')
  for (const m of result.updatedModels) {
    const formattedViews = m.views ? `${(m.views / 1e6).toFixed(0)}M views` : 'N/A'
    console.log(
      `   ✨ [Rank #${m.rank.toString().padEnd(2)}] ${m.name.padEnd(18)} -> Pornhub: ${m.slug} (${formattedViews})`
    )
  }

  console.log('\n' + '='.repeat(65))
  console.log(`🎉 Sync Completed Successfully!`)
  console.log(`   Timestamp: ${result.timestamp}`)
  console.log('='.repeat(65))
}

main().catch((err) => {
  console.error('\n❌ Fatal error during sync:', err instanceof Error ? err.message : err)
  process.exit(1)
})
