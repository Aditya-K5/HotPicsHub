import { chromium, devices } from 'playwright'
import fs from 'fs'

async function run() {
  console.log('--- Diagnosing Mobile Scroll Performance ---')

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
    console.log('1. Navigating to /pornstar ...')
    await page.goto('http://localhost:3000/pornstar', { waitUntil: 'domcontentloaded', timeout: 20000 })
    await page.waitForTimeout(2000)

    // Bypass age gate if present
    const enterBtn = page.locator('button:has-text("I am 18 or older"), button:has-text("Enter")')
    if (await enterBtn.count() > 0 && await enterBtn.first().isVisible()) {
      await enterBtn.first().click()
      await page.waitForTimeout(1000)
    }

    // Inspect elements and styles
    const cardsInfo = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('a[href^="/models/"]'))
      const bodyComputed = window.getComputedStyle(document.body)
      const htmlComputed = window.getComputedStyle(document.documentElement)

      const cardDetails = cards.slice(0, 10).map((card, idx) => {
        const computed = window.getComputedStyle(card)
        const blurs = Array.from(card.querySelectorAll('*')).filter(el => {
          const s = window.getComputedStyle(el)
          return (s.backdropFilter && s.backdropFilter !== 'none') || ((s as any).webkitBackdropFilter && (s as any).webkitBackdropFilter !== 'none')
        })
        const img = card.querySelector('img')
        return {
          idx,
          href: (card as HTMLAnchorElement).href,
          contentVisibility: (computed as any).contentVisibility,
          contain: computed.contain,
          transitionDuration: computed.transitionDuration,
          blurElementsCount: blurs.length,
          imgLoading: img?.getAttribute('loading'),
        }
      })

      return {
        cardCount: cards.length,
        bodyTouchAction: bodyComputed.touchAction,
        bodyOverflowScrolling: (bodyComputed as any).webkitOverflowScrolling,
        htmlTouchAction: htmlComputed.touchAction,
        cardDetails,
      }
    })

    console.log('Pornstars directory page analysis:', JSON.stringify(cardsInfo, null, 2))

    // Now test scrolling on mobile
    console.log('Testing scrolling on /pornstar...')
    const scrollResult = await page.evaluate(async () => {
      let frames = 0
      let longFrames = 0
      let lastTime = performance.now()

      for (let y = 0; y < 1500; y += 40) {
        window.scrollTo(0, y)
        const now = performance.now()
        const delta = now - lastTime
        frames++
        if (delta > 32) longFrames++
        lastTime = now
        await new Promise(r => setTimeout(r, 16))
      }

      return {
        frames,
        longFrames,
        finalScrollY: window.scrollY
      }
    })

    console.log('Scroll simulation metrics on /pornstar:', scrollResult)

    // Check /models/sweetie-fox
    if (cardsInfo.cardDetails.length > 0) {
      const firstHref = cardsInfo.cardDetails[0].href
      console.log('2. Navigating to model page:', firstHref)
      await page.goto(firstHref, { waitUntil: 'domcontentloaded', timeout: 20000 })
      await page.waitForTimeout(2000)

      const modelPageInfo = await page.evaluate(() => {
        const blurs = Array.from(document.querySelectorAll('*')).filter(el => {
          const s = window.getComputedStyle(el)
          return (s.backdropFilter && s.backdropFilter !== 'none') || ((s as any).webkitBackdropFilter && (s as any).webkitBackdropFilter !== 'none')
        })
        const masks = Array.from(document.querySelectorAll('*')).filter(el => {
          const s = window.getComputedStyle(el)
          return (s.maskImage && s.maskImage !== 'none') || (s.webkitMaskImage && s.webkitMaskImage !== 'none')
        })
        const articles = Array.from(document.querySelectorAll('article'))
        return {
          totalBlurElements: blurs.length,
          totalMaskElements: masks.length,
          totalArticles: articles.length,
          deferredArticles: articles.filter(a => a.classList.contains('gallery-card-deferred')).length,
        }
      })
      console.log('Model detail page analysis:', JSON.stringify(modelPageInfo, null, 2))

      console.log('Testing scrolling on model page...')
      const modelScrollResult = await page.evaluate(async () => {
        let frames = 0
        let longFrames = 0
        let lastTime = performance.now()

        for (let y = 0; y < 2000; y += 50) {
          window.scrollTo(0, y)
          const now = performance.now()
          const delta = now - lastTime
          frames++
          if (delta > 32) longFrames++
          lastTime = now
          await new Promise(r => setTimeout(r, 16))
        }

        return {
          frames,
          longFrames,
          finalScrollY: window.scrollY
        }
      })
      console.log('Scroll simulation metrics on model page:', modelScrollResult)
    }

  } catch (err) {
    console.error('Error during diagnosis:', err)
  } finally {
    await browser.close()
  }
}

run()
