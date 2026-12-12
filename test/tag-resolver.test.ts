import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import type { SupabaseClient } from '@supabase/supabase-js'
import { resolveAndAttachImageTags } from '../lib/services/tag-resolver'

describe('resolveAndAttachImageTags (batch tag resolution)', () => {
  it('resolves UUIDs, existing slugs, and missing slugs in batch queries without N+1 loops', async () => {
    const queryCalls: string[] = []
    let insertedPayloads: Array<{ name: string; slug: string }> = []
    let upsertedLinks: Array<{ image_id: string; tag_id: string }> = []

    const mockSupabase = {
      from: (table: string) => {
        queryCalls.push(table)
        if (table === 'tags') {
          return {
            select: () => ({
              in: async (_col: string, slugs: string[]) => ({
                data: slugs.includes('existing-tag')
                  ? [{ id: 'tag-existing-1', slug: 'existing-tag' }]
                  : [],
              }),
            }),
            insert: (payloads: Array<{ name: string; slug: string }>) => {
              insertedPayloads = payloads
              return {
                select: async () => ({
                  data: payloads.map((_, idx) => ({ id: `tag-new-${idx + 1}` })),
                  error: null,
                }),
              }
            },
          }
        }
        if (table === 'image_tags') {
          return {
            upsert: async (records: Array<{ image_id: string; tag_id: string }>) => {
              upsertedLinks = records
              return { error: null }
            },
          }
        }
        throw new Error(`Unexpected table: ${table}`)
      },
    } as unknown as SupabaseClient

    const existingUuid = '123e4567-e89b-12d3-a456-426614174000'
    const res = await resolveAndAttachImageTags({
      supabaseAdmin: mockSupabase,
      imageId: 'img-42',
      rawTags: [existingUuid, 'Existing Tag', 'New Tag!', 'existing-tag'],
    })

    assert.equal(res.hadNewTag, true)
    assert.deepEqual(insertedPayloads, [{ name: 'new tag!', slug: 'new-tag' }])
    assert.equal(upsertedLinks.length, 3)
    assert.deepEqual(
      upsertedLinks.map((r) => r.tag_id).sort(),
      [existingUuid, 'tag-existing-1', 'tag-new-1'].sort()
    )
    assert.deepEqual(queryCalls, ['tags', 'tags', 'image_tags'])
  })

  it('returns hadNewTag=false immediately when rawTags is empty', async () => {
    const mockSupabase = {
      from: () => {
        throw new Error('Should not query DB when no tags provided')
      },
    } as unknown as SupabaseClient

    const res = await resolveAndAttachImageTags({
      supabaseAdmin: mockSupabase,
      imageId: 'img-1',
      rawTags: [],
    })

    assert.equal(res.hadNewTag, false)
  })
})
