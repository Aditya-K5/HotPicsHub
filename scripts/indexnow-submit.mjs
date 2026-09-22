/**
 * Standalone IndexNow submission CLI script.
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs
 */

const INDEXNOW_KEY = process.env.INDEXNOW_API_KEY || '3e25a933780c41c1b84ffa40e20ff6f2'
const HOST = 'www.hotpicshub.online'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

async function run() {
  console.log('='.repeat(60))
  console.log('🌐 IndexNow Instant Search Engine Indexing (Bing, Yandex, Seznam)')
  console.log('='.repeat(60))
  console.log(`Host:         ${HOST}`)
  console.log(`API Key:      ${INDEXNOW_KEY}`)
  console.log(`Key File:     ${KEY_LOCATION}`)
  console.log('-'.repeat(60))

  // 1. Check live verification file
  console.log('1. Checking live key file verification on production...')
  try {
    const keyRes = await fetch(KEY_LOCATION)
    const keyText = (await keyRes.text()).trim()
    if (keyRes.status === 200 && keyText === INDEXNOW_KEY) {
      console.log('   ✅ Verification file is LIVE and matches API key perfectly!')
    } else {
      console.log(`   ⚠️ Production status: ${keyRes.status}.`)
      console.log('   (Note: Deploy the latest commit to Vercel so the key file goes live).')
    }
  } catch (err) {
    console.log(`   ⚠️ Could not reach production file: ${err.message}`)
  }

  // 2. Query local or sitemap URLs
  console.log('\n2. Gathering site URLs...')
  let urlList = [
    `https://${HOST}/`,
    `https://${HOST}/categories`,
    `https://${HOST}/models`,
    `https://${HOST}/tags`,
  ]

  try {
    const sitemapRes = await fetch(`https://${HOST}/sitemap.xml`)
    if (sitemapRes.ok) {
      const xml = await sitemapRes.text()
      const matches = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1])
      if (matches.length > 0) {
        urlList = Array.from(new Set([...urlList, ...matches]))
        console.log(`   Found ${urlList.length} URLs from production sitemap.`)
      }
    }
  } catch (err) {
    console.log(`   Fallback to core URLs: ${err.message}`)
  }

  console.log(`\n3. Submitting ${urlList.length} URLs to IndexNow network...`)
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList.slice(0, 10000),
  }

  const endpoints = [
    { name: 'IndexNow Global (api.indexnow.org)', url: 'https://api.indexnow.org/indexnow' },
    { name: 'Yandex IndexNow Gateway (yandex.com)', url: 'https://yandex.com/indexnow' },
  ]

  for (const ep of endpoints) {
    try {
      console.log(`\n   Attempting ${ep.name}...`)
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify(payload),
      })

      const bodyText = await res.text()
      console.log(`   HTTP Status: ${res.status}`)
      if (res.status === 200 || res.status === 202) {
        console.log(`   ✅ Success! URLs successfully accepted by ${ep.name}.`)
        console.log(`   (IndexNow network shares submissions with Bing, Yandex, Seznam, and Naver).`)
        break
      } else {
        console.log(`   Response: ${bodyText}`)
      }
    } catch (err) {
      console.error(`   ❌ Failed: ${err.message}`)
    }
  }

  console.log('='.repeat(60))
}

run()
