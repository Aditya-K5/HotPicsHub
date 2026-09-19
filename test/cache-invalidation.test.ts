import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  CACHE_TAG,
  categoryChangeTags,
  imageChangeTags,
  modelChangeTags,
  shouldBumpSearchVersion,
  taxonomyChangeTags,
} from '@/lib/cache/keys'

describe('image mutations invalidate the right caches', () => {
  test('a new image drops image lists and both scoped pages', () => {
    const tags = new Set(
      imageChangeTags({
        categorySlugs: ['curvy'],
        modelSlugs: ['gal-gadot'],
        relatedChanged: false,
        searchChanged: true,
      })
    )

    assert.equal(tags.has(CACHE_TAG.images), true)
    assert.equal(tags.has(CACHE_TAG.category('curvy')), true)
    assert.equal(tags.has(CACHE_TAG.model('gal-gadot')), true)
    assert.equal(tags.has(CACHE_TAG.related), false, 'similarity graph did not change')
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
  })

  test('changing an image category drops BOTH categories', () => {
    const tags = imageChangeTags({
      categorySlugs: ['curvy', 'petite'],
      modelSlugs: [null, undefined, ''],
      relatedChanged: true,
      searchChanged: true,
    })

    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
    assert.ok(tags.includes(CACHE_TAG.category('petite')))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.equal(tags.some((tag) => tag.startsWith('model:')), false)
  })

  test('metadata-only edits do not churn related-image caches', () => {
    const tags = imageChangeTags({ searchChanged: true })
    assert.deepEqual(tags, [CACHE_TAG.images])
    assert.equal(shouldBumpSearchVersion({ searchChanged: true }), true)
    assert.equal(shouldBumpSearchVersion({ searchChanged: false }), false)
    assert.equal(shouldBumpSearchVersion({}), false)
  })

  test('publishing or unpublishing invalidates the list cache', () => {
    assert.deepEqual(imageChangeTags({}), [CACHE_TAG.images])
  })
})

describe('taxonomy and model mutations', () => {
  test('renaming a model drops the models, images and both model memo keys', () => {
    const tags = modelChangeTags(['old-slug', 'new-slug'], { relatedChanged: true })
    assert.ok(tags.includes(CACHE_TAG.models))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.related))
    assert.ok(tags.includes(CACHE_TAG.model('old-slug')))
    assert.ok(tags.includes(CACHE_TAG.model('new-slug')))
  })

  test('renaming a category drops the categories list and the category pages', () => {
    const tags = categoryChangeTags(['curvy'])
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.category('curvy')))
  })

  test('tag changes only affect search-visible payloads', () => {
    const tags = taxonomyChangeTags()
    assert.ok(tags.includes(CACHE_TAG.images))
    assert.ok(tags.includes(CACHE_TAG.categories))
    assert.equal(tags.includes(CACHE_TAG.related), false)
  })

  test('empty slug values are never turned into tags', () => {
    const tags = imageChangeTags({ categorySlugs: [null, '', undefined] })
    assert.deepEqual(tags, [CACHE_TAG.images])
  })
})