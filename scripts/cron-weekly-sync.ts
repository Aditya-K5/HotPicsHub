/**
 * scripts/cron-weekly-sync.ts
 *
 * Standalone background daemon to run Pornhub rankings sync automatically
 * every 1 week (7 days) on local machines or long-running VPS instances.
 *
 * Usage:
 *   npm run sync:ranks:daemon
 *   npx tsx scripts/cron-weekly-sync.ts
 */

import { spawn } from 'node:child_process'
import path from 'node:path'

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds

function formatTimestamp(d = new Date()): string {
  return d.toISOString().replace('T', ' ').substring(0, 19)
}

function runSyncTask(): Promise<number> {
  return new Promise((resolve) => {
    const scriptPath = path.resolve(__dirname, 'sync-pornhub-ranks.ts')
    console.log(`\n[${formatTimestamp()}] 🚀 Launching Pornhub ranking sync...`)

    const child = spawn(process.execPath, ['--import', 'tsx', scriptPath], {
      stdio: 'inherit',
      env: process.env,
      shell: true,
    })

    child.on('close', (code) => {
      if (code === 0) {
        console.log(`[${formatTimestamp()}] ✅ Sync cycle finished successfully.`)
      } else {
        console.error(`[${formatTimestamp()}] ⚠️ Sync cycle exited with code ${code}.`)
      }
      resolve(code ?? 1)
    })

    child.on('error', (err) => {
      console.error(`[${formatTimestamp()}] ❌ Failed to start sync child process:`, err)
      resolve(1)
    })
  })
}

async function main() {
  console.log('='.repeat(65))
  console.log('🔄 GoonerHub Automated Weekly Sync Daemon')
  console.log('='.repeat(65))
  console.log('Interval: Every 7 days (1 week)')
  console.log('PID     :', process.pid)
  console.log('-'.repeat(65))

  // Run immediately on launch
  await runSyncTask()

  const nextRun = new Date(Date.now() + ONE_WEEK_MS)
  console.log(`\n💤 Sleeping until next weekly cycle at: ${formatTimestamp(nextRun)} UTC`)

  // Schedule recurring 1-week interval
  setInterval(async () => {
    await runSyncTask()
    const scheduled = new Date(Date.now() + ONE_WEEK_MS)
    console.log(`\n💤 Sleeping until next weekly cycle at: ${formatTimestamp(scheduled)} UTC`)
  }, ONE_WEEK_MS)
}

main().catch((err) => {
  console.error('Fatal daemon error:', err)
  process.exit(1)
})
