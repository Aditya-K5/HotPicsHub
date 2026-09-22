// =============================================================================
// recommendation-test.mjs — unit checks for the recommendation system's
// pure functions (run: node recommendation-test.mjs)
//
// Requires Node >= 22.18 (native TypeScript type-stripping). The diversity
// module's only import is a type-only import, which is erased at runtime.
// =============================================================================
import { diversifyFeed } from './lib/recommendation/diversity.ts'

let failures = 0

function check(name, cond) {
  if (cond) {
    console.log(`  ✓ ${name}`)
  } else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function img(id, model, cat, score) {
  return {
    image_id: id,
    final_score: score,
    category_id: cat,
    model_id: model,
    title: id,
    image_url: id,
    width: 100,
    height: 100,
    category_name: cat,
    category_slug: cat,
    model_name_out: model,
    model_slug: model,
    favorites_count: 0,
  }
}

// ---------------------------------------------------------------------------
// 1. Consecutive model limit (≤ 3) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('m1', 'M', 'c1', 100),
    img('m2', 'M', 'c1', 99),
    img('m3', 'M', 'c2', 98),
    img('m4', 'M', 'c2', 97),
    img('a1', 'A', 'c3', 96),
    img('m5', 'M', 'c1', 95),
    img('m6', 'M', 'c2', 94),
    img('b1', 'B', 'c3', 93),
  ]
  const out = diversifyFeed(images, new Set(['c1', 'c2', 'c3']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].model_id === out[i - 1].model_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`model run limit ≤ 3 (got max run ${maxRun})`, maxRun <= 3)
  check(
    'permutation preserved (model test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 2. Consecutive category limit (≤ 4) — with alternatives available
// ---------------------------------------------------------------------------
{
  const images = [
    img('c1', 'm1', 'C', 100),
    img('c2', 'm2', 'C', 99),
    img('c3', 'm3', 'C', 98),
    img('c4', 'm4', 'C', 97),
    img('c5', 'm5', 'C', 96),
    img('x1', 'm6', 'X', 95),
    img('y1', 'm7', 'Y', 94),
  ]
  const out = diversifyFeed(images, new Set(['C', 'X', 'Y']))
  let maxRun = 1
  let run = 1
  for (let i = 1; i < out.length; i++) {
    run = out[i].category_id === out[i - 1].category_id ? run + 1 : 1
    maxRun = Math.max(maxRun, run)
  }
  check(`category run limit ≤ 4 (got max run ${maxRun})`, maxRun <= 4)
  check(
    'permutation preserved (category test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 3. Controlled exploration: one unexplored category is promoted into the
//    early feed, while the full candidate permutation is preserved.
// ---------------------------------------------------------------------------
{
  const images = []
  for (let i = 0; i < 8; i++) {
    images.push(img(`e${i}`, `me${i}`, i % 2 === 0 ? 'c1' : 'c2', 100 - i))
  }
  images.push(img('u0', 'mu0', 'unexplored', 10))
  images.push(img('u1', 'mu1', 'unexplored', 9))

  const out = diversifyFeed(images, new Set(['c1', 'c2']))
  const headUnexplored = out
    .slice(0, 8)
    .filter((o) => o.category_id === 'unexplored').length
  check(
    `controlled discovery reaches the early feed (head unexplored: ${headUnexplored})`,
    headUnexplored === 1
  )
  check(
    'permutation preserved (exploration test)',
    out.length === images.length &&
      new Set(out.map((o) => o.image_id)).size === images.length
  )
}

// ---------------------------------------------------------------------------
// 4. Determinism
// ---------------------------------------------------------------------------
{
  const images = [
    img('d1', 'M1', 'C1', 100),
    img('d2', 'M2', 'C2', 99),
    img('d3', 'M3', 'C3', 98),
    img('d4', 'M4', 'C4', 97),
    img('d5', 'M5', 'C5', 96),
  ]
  const out1 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  const out2 = diversifyFeed(images, new Set(['C1', 'C2', 'C3', 'C4', 'C5']))
  check(
    'deterministic output',
    JSON.stringify(out1.map((o) => o.image_id)) ===
      JSON.stringify(out2.map((o) => o.image_id))
  )
}

// ---------------------------------------------------------------------------
// 5. Edge cases
// ---------------------------------------------------------------------------
check('empty array passthrough', diversifyFeed([], new Set()).length === 0)
{
  const single = [img('s1', 'M', 'C', 100)]
  check(
    'single item passthrough',
    diversifyFeed(single, new Set(['C']))[0].image_id === 's1'
  )
}

// ---------------------------------------------------------------------------
if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
} else {
  console.log('\nAll recommendation checks passed')
}
