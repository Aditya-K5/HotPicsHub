import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  rankSearchDocuments,
  rankSearchSuggestions,
  type SearchRankingDocument,
} from '@/lib/services/search-ranking'
import type { RecommendationProfile } from '@/lib/recommendation/types'

const NOW = Date.parse('2026-09-22T12:00:00.000Z')

function document(
  id: string,
  overrides: Partial<SearchRankingDocument<string>> = {}
): SearchRankingDocument<string> {
  return {
    value: id,
    id,
    title: 'Portrait',
    description: '',
    categoryId: null,
    categoryName: '',
    modelId: null,
    modelName: '',
    tagIds: [],
    tagNames: [],
    favoritesCount: 0,
    views: 0,
    createdAt: '2026-09-01T00:00:00.000Z',
    ...overrides,
  }
}

describe('YouTube-style search ranking', () => {
  test('exact titles dominate popularity and partial matches', () => {
    const ranked = rankSearchDocuments([
      document('popular-partial', {
        title: 'Best blonde portrait collection',
        favoritesCount: 1_000_000,
        views: 20_000_000,
      }),
      document('exact', { title: 'Blonde' }),
    ], 'blonde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['exact', 'popular-partial'])
  })

  test('matches hidden tags, model names, and category names', () => {
    const ranked = rankSearchDocuments([
      document('tag', { tagIds: ['tag-1'], tagNames: ['anime style'] }),
      document('model', { modelId: 'model-1', modelName: 'Anime Star' }),
      document('category', { categoryId: 'cat-1', categoryName: 'Anime' }),
      document('unrelated'),
    ], 'anime', null, NOW)

    assert.deepEqual(new Set(ranked.map(({ value }) => value)), new Set(['tag', 'model', 'category']))
  })

  test('recovers a one-character typo but rejects broad seed noise', () => {
    const ranked = rankSearchDocuments([
      document('typo-match', { title: 'Blonde portrait' }),
      document('seed-noise', { title: 'Blue landscape' }),
    ], 'blnde', null, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['typo-match'])
  })

  test('uses popularity and freshness as secondary ranking signals', () => {
    const ranked = rankSearchDocuments([
      document('old', { title: 'Nature', createdAt: '2020-01-01T00:00:00.000Z' }),
      document('popular', { title: 'Nature', favoritesCount: 50, views: 5_000 }),
      document('fresh', { title: 'Nature', createdAt: '2026-09-22T00:00:00.000Z' }),
    ], 'nature', null, NOW)

    assert.equal(ranked[0].value, 'popular')
    assert.ok(ranked.findIndex(({ value }) => value === 'fresh') < ranked.findIndex(({ value }) => value === 'old'))
  })

  test('personalizes equally relevant results without overwhelming relevance', () => {
    const profile: RecommendationProfile = {
      categories: {},
      tags: {},
      models: { preferred: 1 },
      short_categories: {},
      short_tags: {},
      short_models: {},
      long_categories: {},
      long_tags: {},
      long_models: {},
      short_term_tags: {},
      seen_images: [],
      computed_at: new Date(NOW).toISOString(),
    }
    const ranked = rankSearchDocuments([
      document('other', { title: 'Studio portrait', modelId: 'other' }),
      document('preferred', { title: 'Studio portrait', modelId: 'preferred' }),
    ], 'studio', profile, NOW)

    assert.deepEqual(ranked.map(({ value }) => value), ['preferred', 'other'])
  })
})

describe('search suggestions', () => {
  test('ranks prefix matches, includes taxonomy, and deduplicates labels', () => {
    const suggestions = rankSearchSuggestions([
      { label: 'Anime', source: 'tag' },
      { label: 'anime', source: 'category' },
      { label: 'Anime Star', source: 'model', popularity: 5_000 },
      { label: 'Best anime portrait', source: 'title', popularity: 50_000 },
    ], 'ani', 8, NOW)

    assert.equal(suggestions.filter((label) => label.toLowerCase() === 'anime').length, 1)
    assert.equal(suggestions[0], 'Anime Star')
    assert.ok(suggestions.includes('Best anime portrait'))
  })

  test('offers typo-tolerant suggestions', () => {
    assert.deepEqual(
      rankSearchSuggestions([{ label: 'Blonde', source: 'model' }], 'blnde', 8, NOW),
      ['Blonde']
    )
  })
})
