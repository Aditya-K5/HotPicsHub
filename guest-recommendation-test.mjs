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

if (failures > 0) {
  console.error(`\n${failures} check(s) FAILED`)
  process.exit(1)
}
console.log('\nAll guest recommendation checks passed')
