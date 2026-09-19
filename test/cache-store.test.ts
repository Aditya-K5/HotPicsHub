import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { cacheKeys, CACHE_TAG } from '@/lib/cache/keys'
import { CACHE_TTL, MAX_CACHE_VALUE_BYTES } from '@/lib/cache/policy'
import { createCacheStore } from '@/lib/cache/store'
import { FakeRedis } from './fake-redis'

function makeStore(redis: FakeRedis | null) {
  return createCacheStore({
    getClient: () => redis,
    namespace: 'gallery:v1',
  })
}

const KEY = cacheKeys.modelsList()

describe('cache store — read path', () => {
  test('miss fetches from the source and stores the value', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['a'] }
    })

    assert.deepEqual(value, { models: ['a'] })
    assert.equal(fetches, 1)
    assert.equal(redis.has(KEY), true)
  })

  test('hit returns the cached value without touching the source', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ models: ['a'] }))

    let fetches = 0
    const second = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => {
      fetches += 1
      return { models: ['b'] }
    })

    assert.deepEqual(second, { models: ['a'] })
    assert.equal(fetches, 0, 'a hit must not call the fetcher')
  })

  test('entry expires after its TTL and is refetched', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({ page: 1 }))
    redis.advance(CACHE_TTL.imagesBrowse * 1000 + 1)

    const refreshed = await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => ({
      page: 2,
    }))
    assert.deepEqual(refreshed, { page: 2 })
  })

  test('a cached null survives a round trip and still counts as a hit', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => null)

    let fetches = 0
    const value = await store.getOrSet(KEY, CACHE_TTL.modelDetail, async () => {
      fetches += 1
      return { unexpected: true }
    })

    assert.equal(value, null)
    assert.equal(fetches, 0, 'negative results are cached, not refetched')
  })

  test('concurrent requests for one key share a single fetch', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    let fetches = 0

    const fetcher = async () => {
      fetches += 1
      return { models: ['a'] }
    }

    const [a, b, c] = await Promise.all([
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
      store.getOrSet(KEY, CACHE_TTL.modelsList, fetcher),
    ])

    assert.deepEqual(a, { models: ['a'] })
    assert.deepEqual(b, a)
    assert.deepEqual(c, a)
    assert.equal(fetches, 1, 'stampede protection should dedupe the fetch')
  })
})

describe('cache store — failure handling', () => {
  test('a Redis outage degrades to the fetcher and never throws', async () => {
    const redis = new FakeRedis()
    redis.failAll = true
    const store = makeStore(redis)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({
      models: ['fallback'],
    }))

    assert.deepEqual(value, { models: ['fallback'] })
  })

  test('an unconfigured Redis behaves exactly like a miss', async () => {
    const store = makeStore(null)

    const value = await store.getOrSet(KEY, CACHE_TTL.modelsList, async () => ({ ok: true }))
    assert.deepEqual(value, { ok: true })

    const invalidation = await store.invalidateTags([CACHE_TAG.images])
    assert.equal(invalidation, 0)
  })

  test('values larger than the ceiling are returned but not cached', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const huge = { blob: 'x'.repeat(MAX_CACHE_VALUE_BYTES + 100) }

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => huge)

    assert.equal(value.blob.length, huge.blob.length)
    assert.equal(redis.has(KEY), false, 'oversized payloads are skipped')
  })
})

describe('cache store — serialisation', () => {
  test('objects, arrays and pagination metadata round-trip intact', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const payload = {
      images: [{ id: '1', title: null, nested: { tags: ['a', 'b'] } }],
      pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
    }

    await store.getOrSet(KEY, CACHE_TTL.imagesBrowse, async () => payload)
    const cached = await store.read<typeof payload>(KEY)

    assert.equal(cached.hit, true)
    assert.deepEqual(cached.value, payload)
  })

  test('non-serialisable data is not cached and the request still succeeds', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const circular: Record<string, unknown> = { name: 'loop' }
    circular.self = circular

    const value = await store.getOrSet(KEY, CACHE_TTL.imagesList, async () => circular)

    assert.equal(value.name, 'loop')
    assert.equal(redis.has(KEY), false)
  })
})

describe('cache store — invalidation', () => {
  test('tagged keys are deleted together when the tag is invalidated', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const listKey = cacheKeys.imagesBrowse({ page: 1, limit: 20 })
    const otherKey = cacheKeys.modelsList()

    await store.getOrSet(listKey, CACHE_TTL.imagesBrowse, async () => ({ a: 1 }), {
      tags: [CACHE_TAG.images],
    })
    await store.getOrSet(otherKey, CACHE_TTL.modelsList, async () => ({ b: 2 }), {
      tags: [CACHE_TAG.models],
    })

    await store.invalidateTags([CACHE_TAG.images])

    assert.equal(redis.has(listKey), false, 'the images entry must be gone')
    assert.equal(redis.has(otherKey), true, 'unrelated entries must survive')
    assert.equal(redis.setMembers(cacheKeys.tagSet(CACHE_TAG.images)).length, 0)
  })

  test('scoped tags delete only their own model/category pages', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const alpha = cacheKeys.modelImages('alpha', 1, 24)
    const beta = cacheKeys.modelImages('beta', 1, 24)

    await store.getOrSet(alpha, CACHE_TTL.imagesList, async () => ({ slug: 'alpha' }), {
      tags: [CACHE_TAG.model('alpha')],
    })
    await store.getOrSet(beta, CACHE_TTL.imagesList, async () => ({ slug: 'beta' }), {
      tags: [CACHE_TAG.model('beta')],
    })

    await store.invalidateTags([CACHE_TAG.model('alpha')])

    assert.equal(redis.has(alpha), false)
    assert.equal(redis.has(beta), true)
  })

  test('deleteByPattern uses a bounded scan and reports what it removed', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)

    for (let page = 1; page <= 3; page += 1) {
      const key = cacheKeys.imagesBrowse({ page, limit: 20 })
      await store.write(key, { page }, CACHE_TTL.imagesBrowse)
    }
    await store.write(cacheKeys.modelsList(), { models: [] }, CACHE_TTL.modelsList)

    const deleted = await store.deleteByPattern('gallery:v1:images:*')
    assert.equal(deleted, 3)
    assert.equal(redis.commandCounts.get('scan'), 1)
    assert.equal(redis.has(cacheKeys.modelsList()), true)
  })

  test('counters are readable and bumpable', async () => {
    const redis = new FakeRedis()
    const store = makeStore(redis)
    const key = cacheKeys.searchVersion()

    assert.equal(await store.getCounter(key), 0)
    assert.equal(await store.incrementCounter(key), 1)
    assert.equal(await store.incrementCounter(key), 2)
    assert.equal(await store.getCounter(key), 2)
  })
})
