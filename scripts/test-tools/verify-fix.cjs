// Minimal .env.local loader (avoids the dotenv dependency). Run with: node verify-fix.cjs
const fs = require('fs')
for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  if (line.trim().startsWith('#')) continue
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
  if (!m) continue
  if (!(m[1] in process.env)) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '')
}
// (dotenv removed — env is loaded above)
const { createClient } = require('@supabase/supabase-js')
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const UID = 'c5c76a1f-9fe7-4a03-a8c2-a850c4522454'
const IID = 'be4ced15-664b-44f9-9d9f-fc6e5340cd1c'
const EMAIL = 'aditya007.g1@gmail.com'

async function colCheck() {
  const a = await sb.from('favorites').select('*').eq('user_id', UID).limit(1)
  const b = await sb.from('favorites').select('*').eq('profile_id', UID).limit(1)
  console.log('1) favorites.user_id:', a.error ? 'MISSING (' + a.error.code + ')' : 'EXISTS')
  console.log('   favorites.profile_id:', b.error ? 'gone (renamed OK)' : 'STILL EXISTS?')
}

async function toggleTest() {
  let r = await sb.rpc('toggle_favorite', { p_user_id: UID, p_image_id: IID })
  console.log('2) toggle #1 (expect true):', r.error ? 'ERROR: ' + r.error.message : JSON.stringify(r.data))
  let f = await sb.from('favorites').select('*').eq('user_id', UID).eq('image_id', IID)
  console.log('   favorites rows after add:', f.error ? 'ERROR: ' + f.error.message : f.data.length)
  r = await sb.rpc('toggle_favorite', { p_user_id: UID, p_image_id: IID })
  console.log('3) toggle #2 (expect false):', r.error ? 'ERROR: ' + r.error.message : JSON.stringify(r.data))
  f = await sb.from('favorites').select('*').eq('user_id', UID).eq('image_id', IID)
  console.log('   favorites rows after remove:', f.error ? 'ERROR: ' + f.error.message : f.data.length)
}

async function authedReadTest() {
  try {
    const gl = await sb.auth.admin.generateLink({ type: 'magiclink', email: EMAIL })
    if (gl.error) { console.log('4) generateLink failed:', gl.error.message); return }
    const otp = gl.data.properties.email_otp
    const res = await fetch(URL + '/auth/v1/verify', {
      method: 'POST',
      headers: { apikey: ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'magiclink', email: EMAIL, token: otp })
    })
    if (!res.ok) { console.log('4) verify failed:', res.status, (await res.text()).slice(0, 200)); return }
    const session = await res.json()
    console.log('4) minted authenticated session for', session.user.email)
    const read = await fetch(URL + '/rest/v1/favorites?select=image_id&user_id=eq.' + session.user.id, {
      headers: { apikey: ANON, Authorization: 'Bearer ' + session.access_token }
    })
    const body = await read.json()
    console.log('   authed SELECT on favorites (RLS path):', read.ok ? 'OK, rows=' + (Array.isArray(body) ? body.length : JSON.stringify(body)) : 'BLOCKED: ' + JSON.stringify(body))
  } catch (e) {
    console.log('4) authed read test error:', e.message)
  }
}

;(async () => {
  await colCheck()
  await toggleTest()
  await authedReadTest()
  const res = await fetch(URL + '/rest/v1/', { headers: { apikey: ANON, Authorization: 'Bearer ' + ANON } })
  const spec = await res.json()
  const rpcs = Object.keys((spec && spec.paths) || {}).filter(p => p.startsWith('/rpc/')).map(p => p.slice(5))
  console.log('5) RPCs visible in schema cache:', rpcs.join(', ') || 'NONE (cache stale, but direct calls above prove they work)')
})()
