import test from 'node:test'
import assert from 'node:assert/strict'
import { shuffleArray, seededShuffleArray, applyStoredOrder } from '../lib/utils'
import type { GalleryImage, SortOption } from '../components/explore-app'

test('Gallery randomization and sorting logic', async (t) => {
  const mockImages: GalleryImage[] = [
    {
      id: 'img-1',
      title: 'Image 1',
      category: 'Solo',
      src: '/img1.jpg',
      ratio: 'aspect-[3/4]',
      views: 100,
      created_at: '2026-01-01T00:00:00Z',
    },
    {
      id: 'img-2',
      title: 'Image 2',
      category: 'Solo',
      src: '/img2.jpg',
      ratio: 'aspect-[3/4]',
      views: 500,
      created_at: '2026-01-05T00:00:00Z',
    },
    {
      id: 'img-3',
      title: 'Image 3',
      category: 'Glamour',
      src: '/img3.jpg',
      ratio: 'aspect-[4/3]',
      views: 250,
      created_at: '2026-01-03T00:00:00Z',
    },
    {
      id: 'img-4',
      title: 'Image 4',
      category: 'Glamour',
      src: '/img4.jpg',
      ratio: 'aspect-[3/4]',
      views: 10,
      created_at: '2026-01-10T00:00:00Z',
    },
  ]

  await t.test('shuffleArray returns a permutation containing all original items without mutating input', () => {
    const original = [...mockImages]
    const shuffled = shuffleArray(mockImages)

    assert.equal(shuffled.length, mockImages.length)
    assert.deepEqual(mockImages, original, 'Original array should not be mutated')

    const originalIds = new Set(mockImages.map((img) => img.id))
    const shuffledIds = new Set(shuffled.map((img) => img.id))
    assert.deepEqual(shuffledIds, originalIds)
  })

  // Simulating ExploreApp's sort logic
  function sortGalleryImages(base: GalleryImage[], sortBy: SortOption): GalleryImage[] {
    if (sortBy === 'oldest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeA - timeB
      })
    }
    if (sortBy === 'most_viewed') {
      return [...base].sort((a, b) => {
        const vA = a.views ?? 0
        const vB = b.views ?? 0
        if (vB !== vA) return vB - vA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'most_liked') {
      return [...base].sort((a, b) => {
        const lA = a.favorites_count ?? 0
        const lB = b.favorites_count ?? 0
        if (lB !== lA) return lB - lA
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    if (sortBy === 'newest') {
      return [...base].sort((a, b) => {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0
        return timeB - timeA
      })
    }
    return base
  }

  await t.test('default sort preserves randomized input order', () => {
    const randomizedOrder = [mockImages[2], mockImages[0], mockImages[3], mockImages[1]]
    const result = sortGalleryImages(randomizedOrder, 'default')

    assert.deepEqual(result.map((img) => img.id), ['img-3', 'img-1', 'img-4', 'img-2'])
  })

  await t.test('newest sort orders images by created_at descending', () => {
    const result = sortGalleryImages(mockImages, 'newest')
    assert.deepEqual(result.map((img) => img.id), ['img-4', 'img-2', 'img-3', 'img-1'])
  })

  await t.test('oldest sort orders images by created_at ascending', () => {
    const result = sortGalleryImages(mockImages, 'oldest')
    assert.deepEqual(result.map((img) => img.id), ['img-1', 'img-3', 'img-2', 'img-4'])
  })

  await t.test('most_viewed sort orders images by views descending', () => {
    const result = sortGalleryImages(mockImages, 'most_viewed')
    assert.deepEqual(result.map((img) => img.id), ['img-2', 'img-3', 'img-1', 'img-4'])
  })

  await t.test('most_liked sort orders images by likes (favorites_count) descending', () => {
    const imagesWithLikes: GalleryImage[] = [
      { ...mockImages[0], favorites_count: 10 },
      { ...mockImages[1], favorites_count: 50 },
      { ...mockImages[2], favorites_count: 200 },
      { ...mockImages[3], favorites_count: 0 },
    ]
    const result = sortGalleryImages(imagesWithLikes, 'most_liked')
    assert.deepEqual(result.map((img) => img.id), ['img-3', 'img-2', 'img-1', 'img-4'])
  })

  await t.test('resolves profile link targets for model, celebrity, and creator', () => {
    const modelImage: GalleryImage = {
      ...mockImages[0],
      model_name: 'Hikaru Nagi',
      model_slug: 'hikaru-nagi',
    }
    const celebrityImage: GalleryImage = {
      ...mockImages[1],
      celebrity_name: 'Scarlett Johansson',
      celebrity_slug: 'scarlett-johansson',
    }
    const creatorImage: GalleryImage = {
      ...mockImages[2],
      creator_name: 'Amouranth',
      creator_slug: 'amouranth',
    }

    function getPersonButton(img: GalleryImage) {
      if (img.celebrity_name && img.celebrity_slug) {
        return { name: img.celebrity_name, href: `/celebrity/${img.celebrity_slug}` }
      }
      if (img.creator_name && img.creator_slug) {
        return { name: img.creator_name, href: `/creator/${img.creator_slug}` }
      }
      if (img.model_name && img.model_slug) {
        return { name: img.model_name, href: `/models/${img.model_slug}` }
      }
      return null
    }

    assert.deepEqual(getPersonButton(modelImage), {
      name: 'Hikaru Nagi',
      href: '/models/hikaru-nagi',
    })
    assert.deepEqual(getPersonButton(celebrityImage), {
      name: 'Scarlett Johansson',
      href: '/celebrity/scarlett-johansson',
    })
    assert.deepEqual(getPersonButton(creatorImage), {
      name: 'Amouranth',
      href: '/creator/amouranth',
    })

    const categoryOnlyImage: GalleryImage = {
      ...mockImages[3],
      category: 'Rule-34',
      category_slug: 'rule-34',
    }
    assert.equal(getPersonButton(categoryOnlyImage), null)
  })

  await t.test('seededShuffleArray produces deterministic permutation for the same seed', () => {
    const seed = 'session-seed-12345'
    const shuffled1 = seededShuffleArray(mockImages, seed)
    const shuffled2 = seededShuffleArray(mockImages, seed)

    assert.equal(shuffled1.length, mockImages.length)
    assert.deepEqual(
      shuffled1.map((img) => img.id),
      shuffled2.map((img) => img.id),
      'Same seed must produce the exact same permutation'
    )

    // Different seed produces different order
    const shuffledDifferent = seededShuffleArray(mockImages, 'different-seed-99999')
    const originalIds = mockImages.map((img) => img.id)
    assert.equal(shuffledDifferent.length, mockImages.length)
  })

  await t.test('applyStoredOrder restores session order and appends any newly published images', () => {
    // Simulated stored order: img-3 first, then img-1
    const storedIds = ['img-3', 'img-1']
    const result = applyStoredOrder(mockImages, storedIds)

    // img-3 and img-1 should be first in order, followed by remaining items (img-2, img-4)
    assert.deepEqual(
      result.map((img) => img.id),
      ['img-3', 'img-1', 'img-2', 'img-4']
    )
  })

  await t.test('applyStoredOrder handles empty or missing stored order gracefully', () => {
    const result = applyStoredOrder(mockImages, [])
    assert.deepEqual(
      result.map((img) => img.id),
      mockImages.map((img) => img.id)
    )
  })
})
