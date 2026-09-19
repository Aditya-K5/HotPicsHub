import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import {
  buildPublicCacheControl,
  CACHE_TTL,
  HTTP_CACHE,
  MAX_CACHE_VALUE_BYTES,
  PRIVATE_NO_STORE,
} from '@/lib/cache/policy'
import { jsonPrivate, jsonPublic, jsonNoStore } from '@/lib/cache/http'
import { NextResponse } from 'next/server'

describe('cache TTLs follow the client cache policy', () => {
  test('models and categories are allowed to be stale for minutes', () => {
    for (const ttl of [
      CACHE_TTL.modelsList,
      CACHE_TTL.modelDetail,
      CACHE_TTL.categories,
    ]) {
      assert.ok(
        ttl >= 300 && ttl <= 900,
        `expected ${ttl}s to sit inside the 5-15 minute window`
      )
    }
  })

  test('image and search caches stay short so uploads surface quickly', () => {
    for (const ttl of [
      CACHE_TTL.imagesList,
      CACHE_TTL.imagesBrowse,
      CACHE_TTL.searchImages,
      CACHE_TTL.searchSuggestions,
    ]) {
      assert.ok(ttl >= 30 && ttl <= 120, `expected ${ttl}s to sit inside 30-120s`)
    }
  })

  test('related images live for about five minutes', () => {
    assert.ok(CACHE_TTL.relatedImages >= 240 && CACHE_TTL.relatedImages <= 360)
  })

  test('no cache value can approach the Upstash REST payload limit', () => {
    assert.ok(MAX_CACHE_VALUE_BYTES <= 900 * 1024)
  })
})

describe('HTTP cache-control headers', () => {
  test('public GET endpoints advertise s-maxage with stale-while-revalidate', () => {
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.models),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
    assert.equal(
      buildPublicCacheControl(HTTP_CACHE.searchSuggestions),
      'public, s-maxage=30, stale-while-revalidate=120'
    )
  })

  test('public endpoints are short-lived enough that admin edits surface fast', () => {
    for (const policy of Object.values(HTTP_CACHE)) {
      assert.ok(policy.sMaxAge <= 60, `s-maxage must be <= 60s (got ${policy.sMaxAge})`)
    }
  })

  test('private endpoints are never cached anywhere', () => {
    assert.equal(PRIVATE_NO_STORE, 'private, no-store')
  })

  test('jsonPublic stamps the public policy on the response', () => {
    const response = jsonPublic({ models: [] }, HTTP_CACHE.models)
    assert.equal(
      response.headers.get('Cache-Control'),
      'public, s-maxage=60, stale-while-revalidate=300'
    )
  })

  test('jsonPublic preserves explicit headers it was given', () => {
    const response = jsonPublic({ ok: true }, HTTP_CACHE.images, {
      headers: { 'X-Request-Id': 'abc' },
    })
    assert.equal(response.headers.get('X-Request-Id'), 'abc')
    assert.ok(response.headers.get('Cache-Control')?.startsWith('public'))
  })

  test('jsonPrivate and jsonNoStore are never cacheable', () => {
    assert.equal(jsonPrivate({ error: 'Unauthorized' }, { status: 401 }).headers.get('Cache-Control'), 'private, no-store')
    assert.equal(jsonNoStore({ ok: true }).headers.get('Cache-Control'), 'private, no-store')
  })

  test('an existing NextResponse can be re-stamped safely', () => {
    const response = NextResponse.json({ ok: true })
    assert.ok(jsonNoStore(response) instanceof NextResponse)
    assert.equal(
      NextResponse.json({ ok: true }).headers.get('Cache-Control'),
      null,
      'a bare NextResponse has no cache header, matching current behaviour'
    )
  })
})