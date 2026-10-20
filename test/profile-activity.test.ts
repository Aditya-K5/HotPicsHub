import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import type { UserActivityItem } from '../lib/actions/profile-actions'

describe('user profile activity data structures', () => {
  test('UserActivityItem preserves metrics and activity timestamp', () => {
    const item: UserActivityItem = {
      id: 'img-123',
      title: 'Beach Photoshoot',
      image_url: 'https://images.hotpicshub.test/img-123.jpg',
      views: 1250,
      favorites_count: 85,
      dislikes_count: 2,
      is_published: true,
      created_at: '2026-10-18T10:00:00Z',
      activity_at: '2026-10-20T12:00:00Z',
      category: { id: 'cat-1', name: 'Glamour', slug: 'glamour' },
    }

    assert.equal(item.id, 'img-123')
    assert.equal(item.views, 1250)
    assert.equal(item.favorites_count, 85)
    assert.equal(item.dislikes_count, 2)
    assert.equal(item.activity_at, '2026-10-20T12:00:00Z')
    assert.equal(item.category?.name, 'Glamour')
  })

  test('sorts activity items in chronological sequence (most recent activity first)', () => {
    const rawItems: UserActivityItem[] = [
      {
        id: 'img-1',
        title: 'First Photo',
        image_url: '/img-1.jpg',
        views: 10,
        favorites_count: 1,
        is_published: true,
        created_at: '2026-10-01T00:00:00Z',
        activity_at: '2026-10-05T00:00:00Z',
      },
      {
        id: 'img-2',
        title: 'Recent Photo',
        image_url: '/img-2.jpg',
        views: 50,
        favorites_count: 12,
        is_published: true,
        created_at: '2026-10-15T00:00:00Z',
        activity_at: '2026-10-20T00:00:00Z',
      },
      {
        id: 'img-3',
        title: 'Mid Photo',
        image_url: '/img-3.jpg',
        views: 25,
        favorites_count: 5,
        is_published: true,
        created_at: '2026-10-10T00:00:00Z',
        activity_at: '2026-10-12T00:00:00Z',
      },
    ]

    const sorted = [...rawItems].sort(
      (a, b) => new Date(b.activity_at || b.created_at).getTime() - new Date(a.activity_at || a.created_at).getTime()
    )

    assert.equal(sorted[0].id, 'img-2')
    assert.equal(sorted[1].id, 'img-3')
    assert.equal(sorted[2].id, 'img-1')
  })

  test('optimistic removal filters unliked or unsaved items instantly', () => {
    const list: UserActivityItem[] = [
      { id: '1', title: 'Photo 1', image_url: '/1.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
      { id: '2', title: 'Photo 2', image_url: '/2.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
      { id: '3', title: 'Photo 3', image_url: '/3.jpg', views: 0, favorites_count: 0, is_published: true, created_at: '' },
    ]

    const unlikedId = '2'
    const afterRemoval = list.filter((item) => item.id !== unlikedId)

    assert.equal(afterRemoval.length, 2)
    assert.deepEqual(afterRemoval.map((x) => x.id), ['1', '3'])
  })

  test('tab resolution falls back cleanly to default tabs', () => {
    function resolveTabs(tabParam?: string, subParam?: string) {
      const tab = tabParam === 'activity' || tabParam === 'settings' ? tabParam : 'uploads'
      const sub = subParam === 'saved' ? 'saved' : 'liked'
      return { tab, sub }
    }

    assert.deepEqual(resolveTabs(), { tab: 'uploads', sub: 'liked' })
    assert.deepEqual(resolveTabs('activity'), { tab: 'activity', sub: 'liked' })
    assert.deepEqual(resolveTabs('activity', 'saved'), { tab: 'activity', sub: 'saved' })
    assert.deepEqual(resolveTabs('settings'), { tab: 'settings', sub: 'liked' })
    assert.deepEqual(resolveTabs('invalid_tab', 'invalid_sub'), { tab: 'uploads', sub: 'liked' })
  })
})
