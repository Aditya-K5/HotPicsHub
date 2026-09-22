import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { personalizeGuestFeed, recordGuestInteraction, type GuestProfile, type GuestImage } from '../lib/recommendation/guest-profile'

describe('guest image-viewer race condition prevention', () => {
  function makeImage(id: string, category: string, model: string): GuestImage {
    return { id, category, category_slug: category, model_name: model, model_slug: model }
  }

  it('preserves the active image and navigation when guest profile causes feed re-ordering', () => {
    // Initial feed of images
    const img0 = makeImage('img-0', 'nature', 'model-x')
    const img1 = makeImage('img-1', 'portraits', 'model-a')
    const img2 = makeImage('img-2', 'portraits', 'model-a')
    const img3 = makeImage('img-3', 'landscapes', 'model-b')

    let displayed = [img0, img1, img2, img3]

    // State simulation corresponding to explore-app.tsx
    let viewerIndex: number | null = null
    let viewerImages: GuestImage[] = []
    let viewerImageId: string | null = null
    let guestProfile: GuestProfile = {
      categories: {},
      models: {},
      seen: [],
      interactions: 0,
      updatedAt: Date.now(),
    }

    // Step 1: User opens img-0 (which is currently at index 0)
    function openImage(selected: GuestImage) {
      const snapshot = [...displayed]
      viewerImages = snapshot
      viewerImageId = selected.id
      const idx = snapshot.findIndex((img) => img.id === selected.id)
      viewerIndex = idx >= 0 ? idx : 0

      // Simulate guest interaction that updates guestProfile
      guestProfile = recordGuestInteraction(selected, 'view', guestProfile)
      // Re-run recommendation personalized feed in background
      displayed = personalizeGuestFeed([...displayed], guestProfile)
    }

    // Open image 1 (portrait model-a)
    openImage(img1)

    // Verify snapshot was frozen
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[viewerIndex!].id, 'img-1')

    // Simulate another strong engagement (e.g. download or favorite of img-1)
    guestProfile = recordGuestInteraction(img1, 'download', guestProfile)
    guestProfile = recordGuestInteraction(img2, 'view', guestProfile)
    displayed = personalizeGuestFeed([...displayed], guestProfile)

    // Note: In displayed, img-1 has now moved from index 1 to index 0 due to personalization!
    // And index 1 in displayed is now img-2!
    assert.equal(displayed[0].id, 'img-1', 'img-1 moved to index 0 in displayed')
    assert.equal(displayed[1].id, 'img-2', 'displayed at index 1 is now a DIFFERENT image (img-2)')

    // BUT the modal's frozen viewerImages and viewerIndex still show img-1 at index 1:
    assert.equal(viewerImages[viewerIndex!].id, 'img-1', 'Frozen snapshot prevents active image from switching!')
    assert.equal(viewerImageId, 'img-1')

    // Step 2: Navigate to next image
    function navigate(newIdx: number) {
      viewerIndex = newIdx
      const active = viewerImages[newIdx]
      if (active) viewerImageId = active.id
    }

    // Navigating forward in the frozen snapshot
    navigate(viewerIndex! + 1) // index 2
    assert.equal(viewerIndex, 2)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerImages[viewerIndex].id, 'img-2')

    // Navigating back
    navigate(viewerIndex - 1) // index 1
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImageId, 'img-1')
    assert.equal(viewerImages[viewerIndex].id, 'img-1')

    // Step 3: Close viewer
    function closeViewer() {
      viewerIndex = null
      viewerImageId = null
      viewerImages = []
    }
    closeViewer()
    assert.equal(viewerIndex, null)
    assert.equal(viewerImageId, null)
    assert.equal(viewerImages.length, 0)

    // Step 4: Reopen another image from the updated displayed feed
    const newSelected = displayed[1] // img-2
    openImage(newSelected)
    assert.equal(viewerImageId, 'img-2')
    assert.equal(viewerIndex, 1)
    assert.equal(viewerImages[1].id, 'img-2')
  })
})
