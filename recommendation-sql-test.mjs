// Static migration contract checks. These do not replace executing the SQL
// against Supabase, but they catch accidental removal of core safety/ranking
// invariants without requiring a database fixture.
import { readFileSync } from 'node:fs'

const sql = readFileSync(new URL('./recommendation-migration.sql', import.meta.url), 'utf8')
const checks = [
  ['retry-safe event key', /unique \(user_id, event_key\)/i],
  ['actual impression event', /'skip', 'impression'/],
  ['short-term category profile', /'short_categories'/],
  ['long-term category profile', /'long_categories'/],
  ['per-interest candidate quota', /partition by tm\.id/],
  ['visible exposure suppression', /event_type = 'impression'/],
  ['collaborative candidate source', /'collaborative'::text/],
  ['confidence ramp for light users', /ln\(count\(\*\)::float \+ 1\.0\) \/ ln\(21\.0\)/],
  ['RPCs revoked from public', /revoke execute on function public\.rank_candidates[\s\S]*from anon, authenticated, public/i],
  ['profile self-update policy removed', /drop policy if exists "Users can update their own profile"/],
  ['retention aligned with 180-day profile window', /delete from public\.user_events\s+where created_at < now\(\) - interval '180 days'/i],
  ['fail-fast schema upgrade (no silent exception catch)', (s) => !/raise warning 'user_events dedup upgrade skipped/i.test(s)],
  ['postcondition check: event_key column', /raise exception 'Postcondition failed: public\.user_events missing event_key column'/i],
  ['postcondition check: event_key constraint', /raise exception 'Postcondition failed: public\.user_events missing user_events_event_key_unique constraint'/i],
]

let failures = 0
for (const [name, pattern] of checks) {
  const passed = typeof pattern === 'function' ? pattern(sql) : pattern.test(sql)
  if (passed) console.log(`  ✓ ${name}`)
  else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

if (failures > 0) {
  console.error(`\n${failures} SQL contract check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll recommendation SQL contract checks passed')
