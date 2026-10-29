/**
 * scripts/sync-iafd-data.ts
 *
 * Standalone Node.js CLI script to fetch and sync performer metadata from www.iafd.com.
 *
 * Usage:
 *   npx tsx scripts/sync-iafd-data.ts "Dylan Vox"
 *   npx tsx scripts/sync-iafd-data.ts "Angela White" --update-db
 *   npx tsx scripts/sync-iafd-data.ts --sync-all
 */

import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { searchIafd, fetchPerformerBio, syncAllIafdModels } from '../lib/services/iafd-service'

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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

function getSupabase() {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Supabase URL or Service Key missing in environment.')
  }
  return createClient(supabaseUrl, supabaseServiceKey)
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}

async function main() {
  const args = process.argv.slice(2)
  const isSyncAll = args.includes('--sync-all')
  const shouldUpdateDb = args.includes('--update-db') || isSyncAll
  const queryArgs = args.filter((a) => !a.startsWith('--'))
  const query = queryArgs.join(' ').trim()

  console.log('='.repeat(65))
  console.log('🌟 IAFD Performer Metadata Sync Tool')
  console.log('='.repeat(65))

  if (!query && !isSyncAll) {
    console.log(`
Usage:
  npx tsx scripts/sync-iafd-data.ts "<Performer Name>" [--update-db]
  npx tsx scripts/sync-iafd-data.ts --sync-all

Examples:
  npx tsx scripts/sync-iafd-data.ts "Dylan Vox"
  npx tsx scripts/sync-iafd-data.ts "Angela White" --update-db
  npx tsx scripts/sync-iafd-data.ts --sync-all
`)
    process.exit(0)
  }

  if (isSyncAll) {
    const forceAll = args.includes('--force') || args.includes('--force-all')
    console.log(`\nFetching models and syncing from IAFD (forceAll: ${forceAll})...\n`)

    const res = await syncAllIafdModels({
      forceAll,
      supabaseUrl,
      supabaseKey: supabaseServiceKey,
      onProgress: (msg) => console.log(`   ${msg}`),
    })

    console.log(`\n🎉 Sync complete! Total: ${res.totalModels}, Updated: ${res.updatedCount}, Already Up-to-Date: ${res.skippedCount}, Failed: ${res.failedCount}`)
    return
  }

  // Single query mode
  console.log(`\nSearching IAFD for: "${query}"...`)
  const results = await searchIafd(query)

  if (!results || results.length === 0) {
    console.log(`\n❌ No performer results found on IAFD for "${query}".`)
    return
  }

  console.log(`\nFound ${results.length} results:`)
  results.forEach((r, idx) => {
    console.log(
      `  [${idx + 1}] ${r.name} (${r.gender.toUpperCase()}, ${r.titlesCount} titles)${
        r.aka ? ` - AKA: ${r.aka}` : ''
      }`
    )
    console.log(`      ${r.url}`)
  })

  const top = results[0]
  console.log(`\nFetching bio for top match: ${top.name}...`)
  const bio = await fetchPerformerBio(top.url)

  if (!bio) {
    console.log('\n❌ Failed to extract performer bio.')
    return
  }

  console.log('\n' + '='.repeat(65))
  console.log(`✨ EXTRACTED IAFD METADATA FOR: ${bio.name}`)
  console.log('='.repeat(65))
  console.log(`Aliases          : ${bio.aliases.join(', ') || 'None'}`)
  console.log(`Gender           : ${bio.gender}`)
  console.log(`Country of birth : ${bio.countryOfBirth || 'Unknown'}`)
  console.log(`Ethnicity        : ${bio.ethnicity || 'Unknown'}`)
  console.log(`Nationality      : ${bio.nationality || 'Unknown'}`)
  console.log(`Birthday         : ${bio.birthday || 'Unknown'}`)
  console.log(`Height           : ${bio.height || 'Unknown'}`)
  console.log(`Weight           : ${bio.weight || 'Unknown'}`)
  console.log(`Hair color       : ${bio.hairColor || 'Unknown'}`)
  console.log(`Tattoos          : ${bio.tattoos}`)
  console.log(`Breast size      : ${bio.breastSize || 'Unknown'}`)
  console.log(`Breast type      : ${bio.breastType || 'Unknown'}`)
  if (bio.links && bio.links.length > 0) {
    console.log(`Links            :\n  ${bio.links.join('\n  ')}`)
  }
  if (bio.headshotUrl) {
    console.log(`Headshot URL     : ${bio.headshotUrl}`)
  }

  console.log('\n' + '='.repeat(65))
  console.log('📋 FORMATTED BIO TEMPLATE:')
  console.log('='.repeat(65))
  console.log(bio.formattedDescription)

  if (shouldUpdateDb) {
    const supabase = getSupabase()
    console.log(`\nChecking database for model matching "${query}" or "${top.name}"...`)
    const { data: dbModels } = await supabase
      .from('models')
      .select('id, name, slug')
      .or(`name.ilike.%${query}%,name.ilike.%${top.name}%`)
      .limit(5)

    if (dbModels && dbModels.length > 0) {
      const target = dbModels[0]
      console.log(`Found model in DB: "${target.name}" (${target.id})`)
      const { error: updErr } = await supabase
        .from('models')
        .update({
          description: bio.formattedDescription,
          updated_at: new Date().toISOString(),
        })
        .eq('id', target.id)

      if (updErr) {
        console.error(`❌ DB update failed: ${updErr.message}`)
      } else {
        console.log(`✅ Model "${target.name}" successfully updated with IAFD bio!`)
      }
    } else {
      console.log(`ℹ️  No matching model found in DB to update. Run with specific model name.`)
    }
  }
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
