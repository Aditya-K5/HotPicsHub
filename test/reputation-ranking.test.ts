import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import {
  calculatePoints,
  getUserRank,
  getReputationBreakdown,
  REPUTATION_WEIGHTS,
  RANK_TIERS,
} from '../lib/reputation'

describe('reputation & ranking calculations', () => {
  test('calculatePoints correctly scores contributions according to defined weights', () => {
    const stats = {
      totalUploads: 4,      // 4 * 25 = 100
      totalLikes: 10,       // 10 * 5 = 50
      totalViews: 500,      // 500 / 50 = 10
      commentsGiven: 5,     // 5 * 2 = 10
      commentsReceived: 2,  // 2 * 3 = 6
    }

    const total = calculatePoints(stats)
    assert.equal(total, 176)

    const breakdown = getReputationBreakdown(stats)
    assert.equal(breakdown.uploadPoints, 100)
    assert.equal(breakdown.likePoints, 50)
    assert.equal(breakdown.viewPoints, 10)
    assert.equal(breakdown.commentGivenPoints, 10)
    assert.equal(breakdown.commentReceivedPoints, 6)
    assert.equal(breakdown.totalPoints, 176)
  })

  test('getUserRank places users into exact tiers according to point thresholds', () => {
    // Level 1: Novice (0 - 99)
    const rank0 = getUserRank(0)
    assert.equal(rank0.tier, 1)
    assert.equal(rank0.title, 'Novice Contributor')
    assert.equal(rank0.pointsToNext, 100)
    assert.equal(rank0.progressPercent, 0)

    const rank50 = getUserRank(50)
    assert.equal(rank50.tier, 1)
    assert.equal(rank50.pointsToNext, 50)
    assert.equal(rank50.progressPercent, 50)

    // Level 2: Bronze Uploader (100 - 299)
    const rank100 = getUserRank(100)
    assert.equal(rank100.tier, 2)
    assert.equal(rank100.title, 'Bronze Uploader')
    assert.equal(rank100.pointsToNext, 200) // Next is 300
    assert.equal(rank100.progressPercent, 0)

    // Level 3: Silver Uploader (300 - 999)
    const rank300 = getUserRank(300)
    assert.equal(rank300.tier, 3)
    assert.equal(rank300.title, 'Silver Uploader')

    // Level 4: Gold Creator (1,000 - 2,499)
    const rank1000 = getUserRank(1000)
    assert.equal(rank1000.tier, 4)
    assert.equal(rank1000.title, 'Gold Creator')

    // Level 5: Platinum VIP (2,500 - 4,999)
    const rank2500 = getUserRank(2500)
    assert.equal(rank2500.tier, 5)
    assert.equal(rank2500.title, 'Platinum VIP')

    // Level 6: Diamond Elite (5,000 - 9,999)
    const rank5000 = getUserRank(5000)
    assert.equal(rank5000.tier, 6)
    assert.equal(rank5000.title, 'Diamond Elite')

    // Level 7: Hall of Fame Legend (10,000+)
    const rank10000 = getUserRank(10000)
    assert.equal(rank10000.tier, 7)
    assert.equal(rank10000.title, 'Hall of Fame Legend')
    assert.equal(rank10000.nextTierTitle, null)
    assert.equal(rank10000.pointsToNext, 0)
    assert.equal(rank10000.progressPercent, 100)
  })

  test('handles zero and negative inputs gracefully without NaN or negative values', () => {
    const rankNegative = getUserRank(-10)
    assert.equal(rankNegative.tier, 1)
    assert.equal(rankNegative.points, 0)

    const statsNegative = {
      totalUploads: -5,
      totalViews: -100,
      totalLikes: -2,
    }
    const points = calculatePoints(statsNegative)
    assert.equal(points, 0)
  })
})
