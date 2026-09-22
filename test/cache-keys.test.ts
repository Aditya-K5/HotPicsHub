import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_NAMESPACE,
  CACHE_TAG,
  categoryChangeTags,
  cacheKeys,
  hashFilters,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  stableStringify,
  taxonomyChangeTags,
} from '@/lib/cache/keys'
import { isCacheLoggingEnabled, maskKeyForLog } from '@/lib/cache/logger'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('cache keys — namespace', () => {
  test('every key lives under the versioned namespace', () => {
    const keys = [
      cacheKeys.modelsList(),
      cacheKeys.modelDetail('gal-gadot'),
      cacheKeys.modelImages('gal-gadot', 2, 24),
      cacheKeys.categoriesList(),
      cacheKeys.categoriesWithCounts(),
      cacheKeys.imagesHome(),
      cacheKeys.imagesForModel('model-id'),
      cacheKeys.imagesForCategory('category-id'),
      cacheKeys.imagesBrowse({ page: 1, limit: 20 }),
      cacheKeys.searchImages(3, { q: 'pink hair', page: 1 }),
      cacheKeys.personalizedSearchImages(3, 'user-id', { q: 'pink hair', page: 1 }),
      cacheKeys.searchSuggestions(3, 'pink hair'),
      cacheKeys.relatedImages('image-id', 48),
      cacheKeys.trendingImages(20),
      cacheKeys.searchVersion(),
      cacheKeys.tagSet(CACHE_TAG.images),
    ]

    for (const key of keys) {
      assert.ok(
        key.startsWith(`${CACHE_NAMESPACE}:`),
        `expected ${key} to start with the cache namespace`
      )
    }
  })

  test('a namespace bump invalidates everything by construction', () => {
    assert.equal(CACHE_NAMESPACE, 'gallery:v1')
    assert.match(cacheKeys.searchImages(7, { page: 1 }), /:search:v7:images:/)
  })
})

describe('cache keys — deterministic filters', () => {
  test('property order does not change the hash', () => {
    const a = hashFilters({ page: 1, category: 'curvy', limit: 20 })
    const b = hashFilters({ limit: 20, category: 'curvy', page: 1 })
    assert.equal(a, b)
  })

  test('empty and undefined values are ignored', () => {
    const withEmpty = hashFilters({ page: 1, category: undefined, q: '', limit: 20 })
    const withoutThem = hashFilters({ page: 1, limit: 20 })
    assert.equal(withEmpty, withoutThem)
    assert.equal(stableStringify({ page: 1, q: null }), 'page=1')
  })

  test('different filters produce different hashes', () => {
    assert.notEqual(
      hashFilters({ page: 1, limit: 20 }),
      hashFilters({ page: 2, limit: 20 })
    )
    assert.notEqual(
      hashFilters({ category: 'curvy' }),
      hashFilters({ category: 'petite' })
    )
  })

  test('a query string parses to the same key regardless of parameter order', () => {
    const first = new URLSearchParams('page=1&category=curvy&limit=20')
    const second = new URLSearchParams('limit=20&category=curvy&page=1')
    const toFilters = (params: URLSearchParams) => ({
      page: params.get('page'),
      category: params.get('category'),
      limit: params.get('limit'),
    })
    assert.equal(hashFilters(toFilters(first)), hashFilters(toFilters(second)))
  })
})

describe('search term normalisation', () => {
  test('trim, case and repeated whitespace collapse to one key', () => {
    const expected = normalizeSearchTerm('pink hair')
    for (const variant of [' Pink Hair ', 'pink hair', 'PINK   HAIR', 'pink\thair']) {
      assert.equal(normalizeSearchTerm(variant), expected)
    }
  })

  test('empty input normalises to an empty key', () => {
    assert.equal(normalizeSearchTerm('   '), '')
    assert.equal(normalizeSearchTerm(null), '')
  })

  test('meaningful multi-word phrases are preserved', () => {
    assert.equal(normalizeSearchTerm('Gal Gadot'), 'gal gadot')
    assert.equal(normalizeSearchTerm('curvy'), 'curvy')
  })
})

describe('private data never shares a public key', () => {
  test('personalized search keys are scoped per user', () => {
    const filters = { q: 'pink hair', page: 1 }
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.personalizedSearchImages(2, 'user-b', filters)
    )
    assert.notEqual(
      cacheKeys.personalizedSearchImages(2, 'user-a', filters),
      cacheKeys.searchImages(2, filters)
    )
  })

  test('the suggestions key is redacted before logging', () => {
    const key = cacheKeys.searchSuggestions(2, 'pink hair')
    assert.equal(key.endsWith('pink hair'), true)
    assert.equal(maskKeyForLog(key).includes('pink hair'), false)
  })

  test('non-search keys are logged as-is (they only contain ids/slugs)', () => {
    const key = cacheKeys.modelDetail('gal-gadot')
    assert.equal(maskKeyForLog(key), key)
    assert.equal(isCacheLoggingEnabled(), false, 'test env silences the logger')
  })
})
