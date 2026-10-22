import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { getUserRank, calculatePoints } from '../lib/reputation'

describe('leaderboard ranking & podium calculations', () => {
  it('correctly orders contributors by points and assigns 1-indexed ranks', () => {
    const rawUsers = [
      {
        id: 'u1',
        name: 'User 1',
        uploads: 5,
        views: 250,
        likes: 10,
        commentsGiven: 2,
      },
      {
        id: 'u2',
        name: 'User 2',
        uploads: 20,
        views: 5000,
        likes: 80,
        commentsGiven: 15,
      },
      {
        id: 'u3',
        name: 'User 3',
        uploads: 1,
        views: 50,
        likes: 2,
        commentsGiven: 0,
      },
    ]

    const scored = rawUsers.map((u) => {
      const rank = getUserRank({
        totalUploads: u.uploads,
        totalViews: u.views,
        totalLikes: u.likes,
        commentsGiven: u.commentsGiven,
      })
      return {
        ...u,
        points: rank.points,
        tier: rank.tier,
      }
    })

    scored.sort((a, b) => b.points - a.points)
    const ranked = scored.map((u, index) => ({ ...u, rankNumber: index + 1 }))

    assert.equal(ranked[0].id, 'u2')
    assert.equal(ranked[0].rankNumber, 1)
    assert.ok(ranked[0].points > ranked[1].points)

    assert.equal(ranked[1].id, 'u1')
    assert.equal(ranked[1].rankNumber, 2)

    assert.equal(ranked[2].id, 'u3')
    assert.equal(ranked[2].rankNumber, 3)
  })

  it('handles ties with secondary criteria (total uploads)', () => {
    const userA = {
      id: 'a',
      uploads: 10,
      points: 250,
    }
    const userB = {
      id: 'b',
      uploads: 5,
      points: 250,
    }

    const list = [userB, userA]
    list.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points
      return b.uploads - a.uploads
    })

    assert.equal(list[0].id, 'a')
    assert.equal(list[1].id, 'b')
  })
})
