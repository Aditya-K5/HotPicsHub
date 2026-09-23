// Unit checks for anonymous browser-local recommendation behavior.
// Run: node guest-recommendation-test.mjs
import {
  personalizeGuestFeed,
  recordGuestInteraction,
} from './lib/recommendation/guest-profile.ts'

let failures = 0
function check(name, condition) {
  if (condition) console.log(`  ✓ ${name}`)
  else {
    console.error(`  ✗ ${name}`)
    failures++
  }
}

function image(id, category, model) {
  return { id, category, category_slug: category, model_name: model, model_slug: model }
}

const empty = {
  categories: {},
  models: {},
  seen: [],
  interactions: 0,
  updatedAt: Date.now(),
}
const portrait = image('portrait-1', 'portraits', 'model-a')
const landscape = image('landscape-1', 'landscapes', 'model-b')

const afterView = recordGuestInteraction(portrait, 'view', empty)
const profile = recordGuestInteraction(portrait, 'download', afterView)

check('strong action outweighs ordinary view', profile.models['model-a'] > 0.8)
check('multiple dimensions are retained', profile.categories.portraits > 0)
check('recently viewed ids are stored without duplication', profile.seen.length === 1)

const feed = [
  portrait,
  landscape,
  image('portrait-2', 'portraits', 'model-a'),
  image('other-1', 'abstract', 'model-c'),
  image('portrait-3', 'portraits', 'model-a'),
  image('other-2', 'nature', 'model-d'),
]
const ranked = personalizeGuestFeed(feed, profile)
check('known interests move toward the front', ranked[0].id === 'portrait-2')
check(
  'seen content is penalized relative to unseen matches',
  ranked.findIndex((item) => item.id === portrait.id) > ranked.findIndex((item) => item.id === 'portrait-2')
)
check(
  'guest ranking preserves every image exactly once',
  ranked.length === feed.length && new Set(ranked.map((item) => item.id)).size === feed.length
)
check(
  'controlled exploration remains present',
  ranked.some((item) => item.category_slug === 'abstract' || item.category_slug === 'nature')
)

// ---------------------------------------------------------------------------
// 4:1 Interleaving Test with at least 8 relevant items and sufficient discovery
// ---------------------------------------------------------------------------
const eightRelevantFourDiscovery = [
  ...Array.from({ length: 8 }, (_, i) => image(`rel-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 4 }, (_, i) => image(`disc-${i + 1}`, 'unexplored-cat', `unexplored-mod-${i}`)),
]
const ranked8x4 = personalizeGuestFeed(eightRelevantFourDiscovery, profile)

check(
  '4:1 interleaving: feed length preserved',
  ranked8x4.length === 12 && new Set(ranked8x4.map((img) => img.id)).size === 12
)
check(
  '4:1 interleaving: first discovery item is at index 4',
  ranked8x4[4].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 0-3 are relevant',
  ranked8x4.slice(0, 4).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: second discovery item is at index 9',
  ranked8x4[9].id.startsWith('disc-')
)
check(
  '4:1 interleaving: items 5-8 are relevant',
  ranked8x4.slice(5, 9).every((img) => img.id.startsWith('rel-'))
)
check(
  '4:1 interleaving: remaining discovery items appended at tail',
  ranked8x4[10].id.startsWith('disc-') && ranked8x4[11].id.startsWith('disc-')
)

// ---------------------------------------------------------------------------
// Small Feed Tests: Ensure no out-of-range, NaN, or unexpected insertion
// ---------------------------------------------------------------------------
// Case A: 3 relevant (< 4) + 2 discovery -> discovery appended at end
const smallFeedA = [
  ...Array.from({ length: 3 }, (_, i) => image(`rel-s-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-s-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallA = personalizeGuestFeed(smallFeedA, profile)
check(
  'small feed (< 4 relevant): all 3 relevant first, then discovery',
  rankedSmallA.slice(0, 3).every((img) => img.id.startsWith('rel-s-')) &&
  rankedSmallA.slice(3).every((img) => img.id.startsWith('disc-s-')) &&
  rankedSmallA.length === 5
)

// Case B: 5 relevant + 2 discovery -> slot 4 is discovery, slot 5 is 5th relevant, slot 6 is discovery
const smallFeedB = [
  ...Array.from({ length: 5 }, (_, i) => image(`rel-b-${i + 1}`, 'portraits', 'model-a')),
  ...Array.from({ length: 2 }, (_, i) => image(`disc-b-${i + 1}`, 'unexplored-cat', `mod-${i}`)),
]
const rankedSmallB = personalizeGuestFeed(smallFeedB, profile)
check(
  'small feed (5 relevant): discovery at slot 4 and slot 6',
  rankedSmallB[4].id.startsWith('disc-b-') &&
  rankedSmallB[5].id.startsWith('rel-b-') &&
  rankedSmallB[6].id.startsWith('disc-b-') &&
  rankedSmallB.length === 7
)

// Case C: 0 relevant + 4 discovery -> preserved as-is
const smallFeedC = Array.from({ length: 4 }, (_, i) => image(`disc-c-${i + 1}`, 'unexplored-cat', `mod-${i}`))
const rankedSmallC = personalizeGuestFeed(smallFeedC, profile)
check(
  'small feed (0 relevant): discovery items preserved in order',
  rankedSmallC.length === 4 && rankedSmallC.every((img, i) => img.id === `disc-c-${i + 1}`)
)

if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll guest recommendation checks passed')
