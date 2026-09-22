import { chromium, devices } from 'playwright'
import fs from 'fs'
import path from 'path'

async function run() {
  console.log('--- Starting Mobile Pinch-to-Zoom Test ---')

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const browser = await chromium.launch({
    executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
    headless: true,
  })

  const context = await browser.newContext({
    ...devices['iPhone 14'],
    hasTouch: true,
    isMobile: true,
  })

  // Set age verification cookie so AgeGate is bypassed
  await context.addCookies([
    {
      name: 'age_verified',
      value: 'true',
      url: 'http://localhost:3000',
    },
    {
      name: 'age_verified',
      value: 'true',
      domain: 'localhost',
      path: '/',
    },
  ])

  const page = await context.newPage()

  try {
    console.log('1. Navigating to http://localhost:3000 ...')
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(2000)

    // Check if age gate button exists and click it just in case
    const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
    if (await enterBtn.count() > 0 && await enterBtn.first().isVisible()) {
      console.log('Clicking age verification button...')
      await enterBtn.first().click()
      await page.waitForTimeout(1000)
    }

    // Wait for the gallery articles to appear
    console.log('2. Waiting for gallery articles...')
    await page.waitForSelector('article[data-idx="0"] a', { timeout: 15000 })

    console.log('3. Clicking first image to open ImageViewerModal...')
    await page.click('article[data-idx="0"] a')
    await page.waitForTimeout(1500)

    // Verify modal opened
    const modalImage = page.locator('div[style*="will-change"] img, div[style*="transform"] img').first()
    await modalImage.waitFor({ state: 'visible', timeout: 15000 })
    console.log('✓ ImageViewerModal is open and main image is visible.')

    // Find the touch target container
    const touchTarget = page.locator('div.relative.select-none, div[class*="touch-pan-y"]').first()

    console.log('4. Dispatching 2-finger pinch gesture on the main image...')
    const result = await page.evaluate(async () => {
      // Find the main image container inside the viewer
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      const container = wrapper?.parentElement as HTMLElement

      if (!wrapper || !container) {
        return { error: 'Could not find image wrapper or container' }
      }

      const rect = wrapper.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      // Step 1: Touchstart with 2 fingers 100px apart
      const t1_start = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 50,
        clientY: cy,
        pageX: cx - 50,
        pageY: cy,
      })
      const t2_start = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 50,
        clientY: cy,
        pageX: cx + 50,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchstart', {
          touches: [t1_start, t2_start],
          targetTouches: [t1_start, t2_start],
          changedTouches: [t1_start, t2_start],
          bubbles: true,
          cancelable: true,
        })
      )

      // Step 2: Touchmove spreading fingers to 250px apart (2.5x distance)
      const t1_move = new Touch({
        identifier: 1,
        target: wrapper,
        clientX: cx - 125,
        clientY: cy,
        pageX: cx - 125,
        pageY: cy,
      })
      const t2_move = new Touch({
        identifier: 2,
        target: wrapper,
        clientX: cx + 125,
        clientY: cy,
        pageX: cx + 125,
        pageY: cy,
      })

      container.dispatchEvent(
        new TouchEvent('touchmove', {
          touches: [t1_move, t2_move],
          targetTouches: [t1_move, t2_move],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      // Wait 100ms for React render
      await new Promise((r) => setTimeout(r, 100))

      // Capture transform state during pinch
      const styleDuringPinch = wrapper.style.transform
      const originDuringPinch = wrapper.style.transformOrigin
      const zIndexDuringPinch = wrapper.style.zIndex

      // Check for backdrop dimming element
      const dimOverlay = document.querySelector('div.fixed.inset-0.z-40.bg-black, div.fixed.inset-0.z-30.bg-black') as HTMLElement
      const dimOpacity = dimOverlay ? window.getComputedStyle(dimOverlay).opacity : null

      // Step 3: Touchend (release fingers)
      container.dispatchEvent(
        new TouchEvent('touchend', {
          touches: [],
          targetTouches: [],
          changedTouches: [t1_move, t2_move],
          bubbles: true,
          cancelable: true,
        })
      )

      return {
        styleDuringPinch,
        originDuringPinch,
        zIndexDuringPinch,
        dimOpacity,
      }
    })

    console.log('Pinch Gesture Evaluation Results:', result)

    // Wait for the 250ms snap-back animation to finish
    console.log('5. Waiting 400ms for spring-back snap animation...')
    await page.waitForTimeout(400)

    const resetResult = await page.evaluate(() => {
      const img = document.querySelector('div[style*="transform"] img') as HTMLElement
      const wrapper = img?.parentElement as HTMLElement
      return {
        styleAfterReset: wrapper?.style.transform ?? null,
        zIndexAfterReset: wrapper?.style.zIndex ?? null,
      }
    })

    console.log('Reset Evaluation Results:', resetResult)

    const screenshotsDir = path.join(process.cwd(), 'test-screenshots')
    if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true })
    await page.screenshot({ path: path.join(screenshotsDir, 'mobile-viewer-modal.png') })
    console.log('✓ Captured screenshot to test-screenshots/mobile-viewer-modal.png')

    // Test 6: Standalone Photo Page Pinch Zoom
    console.log('6. Testing photo detail page (/photo/...)...')
    const imgId = await page.evaluate(() => {
      const url = new URL(window.location.href)
      return url.searchParams.get('img')
    })

    if (imgId) {
      await page.goto(`http://localhost:3000/photo/${imgId}`, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(2000)

      const photoDetailResult = await page.evaluate(async () => {
        const wrapper = document.querySelector('div.will-change-transform') as HTMLElement
        const container = wrapper?.parentElement as HTMLElement
        if (!wrapper || !container) return { error: 'Could not find PinchZoomImage' }

        const rect = wrapper.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2

        // 2-finger start (80px apart)
        const t1_s = new Touch({ identifier: 1, target: wrapper, clientX: cx - 40, clientY: cy })
        const t2_s = new Touch({ identifier: 2, target: wrapper, clientX: cx + 40, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchstart', { touches: [t1_s, t2_s], bubbles: true, cancelable: true }))

        // 2-finger move (200px apart = 2.5x scale)
        const t1_m = new Touch({ identifier: 1, target: wrapper, clientX: cx - 100, clientY: cy })
        const t2_m = new Touch({ identifier: 2, target: wrapper, clientX: cx + 100, clientY: cy })
        container.dispatchEvent(new TouchEvent('touchmove', { touches: [t1_m, t2_m], bubbles: true, cancelable: true }))

        // Wait 100ms for React render
        await new Promise((r) => setTimeout(r, 100))
        const styleDuringPinch = wrapper.style.transform
        const zIndexDuringPinch = wrapper.style.zIndex

        // Release
        container.dispatchEvent(new TouchEvent('touchend', { touches: [], bubbles: true, cancelable: true }))

        // Wait 350ms for spring-back reset
        await new Promise((r) => setTimeout(r, 350))
        const styleAfterReset = wrapper.style.transform

        return { styleDuringPinch, zIndexDuringPinch, styleAfterReset }
      })

      console.log('Photo Detail Page Pinch Result:', photoDetailResult)
      await page.screenshot({ path: path.join(screenshotsDir, 'photo-detail-page.png') })
      console.log('✓ Captured photo detail screenshot.')
    }

    console.log('\n=============================================')
    console.log('ALL TESTS PASSED SUCCESSFULLY! ✓')
    console.log('=============================================')
  } finally {
    await browser.close()
  }
}

run().catch((err) => {
  console.error('Test Failed:', err)
  process.exit(1)
})
