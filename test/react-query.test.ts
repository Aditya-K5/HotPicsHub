import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { queryKeys } from '@/lib/queries/keys'
import { normalizeSearchTerm } from '@/lib/normalize'

describe('React Query keys — centralization & determinism (Phase 2)', () => {
  test('related images key contains imageId and limit', () => {
    const key = queryKeys.relatedImages('image-abc', 48)
    assert.deepEqual(key, ['related-images', 'anonymous', 'image-abc', 48])
    assert.deepEqual(queryKeys.relatedImages('image-abc', 48, 'user-1'), ['related-images', 'user-1', 'image-abc', 48])
  })

  test('search suggestions key normalizes terms identically to server Redis keys', () => {
    const key1 = queryKeys.searchSuggestions(' Pink Hair ')
    const key2 = queryKeys.searchSuggestions('pink   hair')
    const key3 = queryKeys.searchSuggestions('PINK HAIR')
    assert.deepEqual(key1, ['search-suggestions', 'pink hair'])
    assert.deepEqual(key1, key2)
    assert.deepEqual(key2, key3)
  })

  test('model key trims and lowercases slug', () => {
    assert.deepEqual(queryKeys.model('  Gal-Gadot  '), ['model', 'gal-gadot'])
  })

  test('categories key is stable', () => {
    assert.deepEqual(queryKeys.categories(), ['categories'])
  })

  test('images key sorts and normalizes filters deterministically', () => {
    const keyA = queryKeys.images({ page: 1, limit: 20, category: 'curvy' })
    const keyB = queryKeys.images({ limit: 20, category: 'curvy', page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'category=curvy&limit=20&page=1'])
  })

  test('images key ignores empty or null filter values', () => {
    const keyA = queryKeys.images({ page: 1, q: '', category: null })
    const keyB = queryKeys.images({ page: 1 })
    assert.deepEqual(keyA, keyB)
    assert.deepEqual(keyA, ['images', 'page=1'])
  })

  test('recommendations key includes limit and is distinct from public keys', () => {
    const key = queryKeys.recommendations(12)
    assert.deepEqual(key, ['recommendations', 'anonymous', 12])
    assert.deepEqual(queryKeys.recommendations(12, 'user-1'), ['recommendations', 'user-1', 12])
  })
})
