import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import { formatMetricCount } from '../lib/hooks/use-image-reactions'
import { formatFavoriteCount } from '../components/favorite-count-badge'

describe('likes, dislikes & views formatting', () => {
  test('formats numbers cleanly for human display', () => {
    assert.equal(formatMetricCount(0), '0')
    assert.equal(formatMetricCount(42), '42')
    assert.equal(formatMetricCount(999), '999')
    assert.equal(formatMetricCount(1000), '1K')
    assert.equal(formatMetricCount(1500), '1.5K')
    assert.equal(formatMetricCount(12400), '12.4K')
    assert.equal(formatMetricCount(100000), '100K')
    assert.equal(formatMetricCount(1000000), '1M')
    assert.equal(formatMetricCount(2500000), '2.5M')
  })

  test('formatFavoriteCount aligns with metric formatting', () => {
    assert.equal(formatFavoriteCount(0), '0')
    assert.equal(formatFavoriteCount(55), '55')
    assert.equal(formatFavoriteCount(2400), '2.4K')
    assert.equal(formatFavoriteCount(1000000), '1M')
  })
})

describe('reaction transition logic', () => {
  function computeNextVoteAndCounts(
    currentVote: 'like' | 'dislike' | null,
    action: 'like' | 'dislike',
    initialLikes: number,
    initialDislikes: number
  ) {
    const isCancelling = currentVote === action
    const nextVote = isCancelling ? null : action

    let nextLikes = initialLikes
    let nextDislikes = initialDislikes

    if (action === 'like') {
      if (isCancelling) {
        nextLikes = Math.max(0, nextLikes - 1)
      } else {
        nextLikes += 1
        if (currentVote === 'dislike') {
          nextDislikes = Math.max(0, nextDislikes - 1)
        }
      }
    } else {
      // action === 'dislike'
      if (isCancelling) {
        nextDislikes = Math.max(0, nextDislikes - 1)
      } else {
        nextDislikes += 1
        if (currentVote === 'like') {
          nextLikes = Math.max(0, nextLikes - 1)
        }
      }
    }

    return { nextVote, nextLikes, nextDislikes }
  }

  test('voting like when neutral increments likes', () => {
    const res = computeNextVoteAndCounts(null, 'like', 10, 2)
    assert.equal(res.nextVote, 'like')
    assert.equal(res.nextLikes, 11)
    assert.equal(res.nextDislikes, 2)
  })

  test('voting like when already liked toggles like off', () => {
    const res = computeNextVoteAndCounts('like', 'like', 11, 2)
    assert.equal(res.nextVote, null)
    assert.equal(res.nextLikes, 10)
    assert.equal(res.nextDislikes, 2)
  })

  test('switching from dislike to like decrements dislikes and increments likes', () => {
    const res = computeNextVoteAndCounts('dislike', 'like', 10, 5)
    assert.equal(res.nextVote, 'like')
    assert.equal(res.nextLikes, 11)
    assert.equal(res.nextDislikes, 4)
  })

  test('switching from like to dislike decrements likes and increments dislikes', () => {
    const res = computeNextVoteAndCounts('like', 'dislike', 15, 3)
    assert.equal(res.nextVote, 'dislike')
    assert.equal(res.nextLikes, 14)
    assert.equal(res.nextDislikes, 4)
  })

  test('voting dislike when already disliked toggles dislike off', () => {
    const res = computeNextVoteAndCounts('dislike', 'dislike', 14, 4)
    assert.equal(res.nextVote, null)
    assert.equal(res.nextLikes, 14)
    assert.equal(res.nextDislikes, 3)
  })
})
