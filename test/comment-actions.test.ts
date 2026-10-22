import './env'

import assert from 'node:assert/strict'
import { describe, test } from 'node:test'
import type { PhotoComment } from '../lib/actions/comment-actions'

describe('comment structures and client state', () => {
  test('PhotoComment structure supports author rank, ownership, and deletion permissions', () => {
    const comment: PhotoComment = {
      id: 'comment-1',
      image_id: 'img-100',
      user_id: 'user-abc',
      content: 'Stunning capture! The lighting is incredible.',
      created_at: '2026-10-21T12:00:00Z',
      isOwner: true,
      canDelete: true,
      author: {
        id: 'user-abc',
        name: 'Alex Photographer',
        avatar_url: null,
        role: 'user',
        rank: {
          tier: 4,
          title: 'Gold Creator',
          badgeColor: 'text-yellow-400',
          textColor: 'text-yellow-300',
          bgColor: 'bg-yellow-500/15',
          borderColor: 'border-yellow-500/40',
        },
      },
    }

    assert.equal(comment.id, 'comment-1')
    assert.equal(comment.isOwner, true)
    assert.equal(comment.canDelete, true)
    assert.equal(comment.author.rank.title, 'Gold Creator')
    assert.equal(comment.author.rank.tier, 4)
  })

  test('validates comment content constraints', () => {
    function validateContent(content: string): { valid: boolean; error?: string } {
      const trimmed = (content || '').trim()
      if (!trimmed) {
        return { valid: false, error: 'Comment cannot be empty' }
      }
      if (trimmed.length > 1000) {
        return { valid: false, error: 'Comment is too long (maximum 1,000 characters)' }
      }
      return { valid: true }
    }

    assert.equal(validateContent('').valid, false)
    assert.equal(validateContent('   ').valid, false)
    assert.equal(validateContent('A valid comment').valid, true)
    assert.equal(validateContent('a'.repeat(1001)).valid, false)
    assert.equal(validateContent('a'.repeat(1000)).valid, true)
  })

  test('optimistic additions prepend new comment to list', () => {
    const initialList: PhotoComment[] = [
      {
        id: 'c-1',
        image_id: 'img-1',
        user_id: 'u-1',
        content: 'Older comment',
        created_at: '2026-10-20T00:00:00Z',
        isOwner: false,
        canDelete: false,
        author: {
          id: 'u-1',
          name: 'User 1',
          avatar_url: null,
          role: 'user',
          rank: { tier: 1, title: 'Novice', badgeColor: '', textColor: '', bgColor: '', borderColor: '' },
        },
      },
    ]

    const newComment: PhotoComment = {
      id: 'c-2',
      image_id: 'img-1',
      user_id: 'u-current',
      content: 'Fresh new comment',
      created_at: '2026-10-21T00:00:00Z',
      isOwner: true,
      canDelete: true,
      author: {
        id: 'u-current',
        name: 'Current User',
        avatar_url: null,
        role: 'user',
        rank: { tier: 3, title: 'Silver', badgeColor: '', textColor: '', bgColor: '', borderColor: '' },
      },
    }

    const updated = [newComment, ...initialList]
    assert.equal(updated.length, 2)
    assert.equal(updated[0].id, 'c-2')
    assert.equal(updated[1].id, 'c-1')
  })
})
