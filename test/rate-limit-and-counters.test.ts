import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  checkRateLimit,
  incrementTemporaryCounter,
  getTemporaryCounter,
  getAndResetTemporaryCounter,
  flushCounterToDatabase,
  incrementImageViews,
  getRollingImageViews,
  incrementSearchTerm,
  getRollingSearchFrequency,
} from '@/lib/cache'

describe('distributed rate limiting & fallback', () => {
  test('allows requests within limit and tracks remaining', async () => {
    const id = `test-user-${Date.now()}`
    const res1 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res1.success, true)
    assert.equal(res1.remaining, 2)

    const res2 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res2.success, true)
    assert.equal(res2.remaining, 1)

    const res3 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res3.success, true)
    assert.equal(res3.remaining, 0)

    const res4 = await checkRateLimit(id, { limit: 3, windowSeconds: 10 })
    assert.equal(res4.success, false)
    assert.equal(res4.remaining, 0)
  })
})

describe('temporary counters', () => {
  test('increments, reads, and resets temporary counters', async () => {
    const key = `test-counter-${Date.now()}`

    const count1 = await incrementTemporaryCounter(key, 60, 1)
    assert.equal(count1, 1)

    const count2 = await incrementTemporaryCounter(key, 60, 4)
    assert.equal(count2, 5)

    const current = await getTemporaryCounter(key)
    assert.equal(current, 5)

    const reset = await getAndResetTemporaryCounter(key)
    assert.equal(reset, 5)

    const afterReset = await getTemporaryCounter(key)
    assert.equal(afterReset, 0)
  })

  test('increments high-level helper counters', async () => {
    const imgId = `img-test-${Date.now()}`
    const views = await incrementImageViews(imgId)
    assert.ok(views >= 1)

    const rollingViews = await getRollingImageViews(imgId)
    assert.equal(rollingViews, views)

    const searchCount = await incrementSearchTerm('blonde model')
    assert.ok(searchCount >= 1)

    const rollingSearch = await getRollingSearchFrequency('blonde model')
    assert.equal(rollingSearch, searchCount)
  })

  test('flushCounterToDatabase flushes delta to database and restores on error', async () => {
    const counterKey = `sync-test-${Date.now()}`
    await incrementTemporaryCounter(counterKey, 60, 42)

    let persistedDelta = 0
    // Successful persist
    const ok = await flushCounterToDatabase(counterKey, async (delta) => {
      persistedDelta = delta
    })

    assert.equal(ok, true)
    assert.equal(persistedDelta, 42)
    assert.equal(await getTemporaryCounter(counterKey), 0, 'counter should be 0 after successful flush')

    // Failed persist (compensating rollback test)
    await incrementTemporaryCounter(counterKey, 60, 15)
    const failedOk = await flushCounterToDatabase(counterKey, async () => {
      throw new Error('Supabase network error')
    })

    assert.equal(failedOk, false)
    assert.equal(
      await getTemporaryCounter(counterKey),
      15,
      'counter must be restored to Redis on database failure so counts are not lost'
    )
  })
})

describe('redis configuration — canonical vs fallback detection', () => {
  const originalEnv = { ...process.env }

  test('prefers canonical UPSTASH_REDIS_REST_URL and TOKEN', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    process.env.UPSTASH_REDIS_REST_URL = 'https://canonical.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'canonical-token'
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = 'marketplace-token'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'canonical')
    assert.equal(creds?.url, 'https://canonical.upstash.io')
    assert.equal(creds?.token, 'canonical-token')

    process.env = { ...originalEnv }
  })

  test('falls back to Vercel Marketplace UPSTASH_KV_REST_API_* when canonical is missing', async () => {
    const { getRedisCredentials } = await import('@/lib/cache/redis')

    delete process.env.UPSTASH_REDIS_REST_URL
    delete process.env.UPSTASH_REDIS_REST_TOKEN
    delete process.env.KV_REST_API_URL
    delete process.env.KV_REST_API_TOKEN
    process.env.UPSTASH_KV_REST_API_URL = 'https://marketplace.upstash.io'
    process.env.UPSTASH_KV_REST_API_TOKEN = 'marketplace-token'

    const creds = getRedisCredentials()
    assert.equal(creds?.source, 'vercel-marketplace')
    assert.equal(creds?.url, 'https://marketplace.upstash.io')
    assert.equal(creds?.token, 'marketplace-token')

    process.env = { ...originalEnv }
  })
})

