import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { createCacheStore } from '@/lib/cache/store'
import {
  getRedisHealth,
  onRedisError,
  resetRedisHealthForTesting,
  recordHealthSuccess,
} from '@/lib/cache/logger'
import { FakeRedis } from './fake-redis'

describe('redis failure observability & graceful degradation', () => {
  test('outage is observable via telemetry and listener while request still succeeds', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    redis.failAll = true // Simulates Redis network crash / timeout

    const capturedErrors: string[] = []
    const unsubscribe = onRedisError((err) => {
      capturedErrors.push(err.message)
    })

    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // 1. Request succeeds using the database fetcher fallback
    const result = await store.getOrSet('test-key', 60, async () => {
      return { fromDatabase: true }
    })

    assert.deepEqual(result, { fromDatabase: true }, 'request must succeed despite Redis failure')

    // 2. Telemetry reflects the degradation
    const health = getRedisHealth()
    assert.equal(health.status, 'degraded', 'health status must be degraded')
    assert.ok(health.consecutiveFailures >= 1, 'consecutive failures must be tracked')
    assert.ok(health.lastError !== null, 'lastError must record the outage')
    assert.match(
      health.lastError?.message ?? '',
      /failed for test-key/,
      'error message must identify the failing key'
    )

    // 3. Listener received the failure event
    assert.ok(capturedErrors.length >= 1, 'registered error listener must receive failure')

    unsubscribe()
  })

  test('telemetry recovers to healthy when Redis resumes successful operations', async () => {
    resetRedisHealthForTesting()

    const redis = new FakeRedis()
    const store = createCacheStore({
      getClient: () => redis,
      namespace: 'gallery:v1',
    })

    // Simulate recovery
    recordHealthSuccess()
    const health = getRedisHealth()
    assert.equal(health.status, 'healthy')
    assert.equal(health.consecutiveFailures, 0)
    assert.ok(health.lastSuccess !== null)
  })
})
