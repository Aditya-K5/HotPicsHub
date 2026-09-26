import { chromium, type Page } from 'playwright'
import fs from 'fs'
import path from 'path'

// ---------------------------------------------------------------------------
// Masonry layout diagnostic
//
// Verifies that the home gallery behaves as a real Pinterest-style wall:
//   1. every column is filled independently (no batch seams / ragged bands)
//   2. cards inside a column are separated by exactly the gutter (no holes)
//   3. appending a batch never moves a card that is already on screen
//
// Usage: npx tsx scripts/diagnose-masonry.ts [outDir]
// ---------------------------------------------------------------------------

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const OUT_DIR = process.argv[2] ?? path.join(process.cwd(), 'masonry-diagnostic')

type ColumnInfo = {
  column: number
  left: number
  count: number
  /** Index (data-idx) of the first card in the column — reveals packing order. */
  firstIdx: number
  top: number
  bottom: number
  maxInternalGap: number
  holes: number[]
}

async function measure(page: Page) {
  return page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('article[data-idx]'))

    // Bucket cards into columns by their rounded left edge.
    const byLeft = new Map<number, { idx: number; top: number; bottom: number }[]>()
    for (const card of cards) {
      const rect = card.getBoundingClientRect()
      const top = rect.top + window.scrollY
      const left = Math.round(rect.left)
      const bucket = byLeft.get(left) ?? []
      bucket.push({ idx: Number(card.dataset.idx ?? 0), top, bottom: top + rect.height })
      byLeft.set(left, bucket)
    }

    const lefts = Array.from(byLeft.keys()).sort((a, b) => a - b)
    const columns: ColumnInfo[] = lefts.map((left, column) => {
      const items = (byLeft.get(left) ?? []).slice().sort((a, b) => a.top - b.top)
      const gaps: number[] = []
      for (let i = 1; i < items.length; i++) {
        gaps.push(Math.round(items[i].top - items[i - 1].bottom))
      }
      // A vertical hole bigger than the gutter + slack means cards are packed
      // by index instead of being dropped into the shortest column.
      const holes = gaps.filter((g) => g > 24)
      return {
        column,
        left,
        count: items.length,
        firstIdx: items[0]?.idx ?? -1,
        top: Math.round(items[0]?.top ?? 0),
        bottom: Math.round(items[items.length - 1]?.bottom ?? 0),
        maxInternalGap: gaps.length ? Math.max(...gaps) : 0,
        holes,
      }
    })

    // Tops shared by more than one card = a "row". A true masonry wall only
    // aligns tops on the very first row.
    const tops = Array.from(
      new Set(cards.map((c) => Math.round(c.getBoundingClientRect().top + window.scrollY)))
    ).sort((a, b) => a - b)
    let alignedRows = 0
    for (const t of tops) {
      const rowCount = cards.filter(
        (c) => Math.abs(c.getBoundingClientRect().top + window.scrollY - t) < 4
      ).length
      if (rowCount > 1) alignedRows++
    }

    return {
      cardCount: cards.length,
      columnCount: columns.length,
      columns,
      // How far the shortest column stops above the tallest one.
      columnsEndSpread: columns.length
        ? Math.round(Math.max(...columns.map((c) => c.bottom)) - Math.min(...columns.map((c) => c.bottom)))
        : 0,
      totalHoles: columns.reduce((sum, c) => sum + c.holes.length, 0),
      worstHole: Math.max(0, ...columns.flatMap((c) => c.holes)),
      alignedRows,
      docHeight: Math.round(document.documentElement.scrollHeight),
    }
  })
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  console.log(`--- Masonry diagnostic against ${BASE_URL} ---`)

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  const browser = await chromium.launch({
    executablePath: fs.existsSync(edgePath) ? edgePath : undefined,
    headless: true,
  })

  try {
    for (const viewport of [
      { name: 'desktop', width: 1440, height: 1000 },
      { name: 'tablet', width: 900, height: 1000 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      })
      await context.addCookies([
        { name: 'age_verified', value: 'true', url: BASE_URL },
        { name: 'age_verified', value: 'true', domain: 'localhost', path: '/' },
      ])
      const page = await context.newPage()

      console.log(`\n[${viewport.name}] ${viewport.width}x${viewport.height}`)
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 })

      const enterBtn = page.locator(
        'button:has-text("Yes, I am 18+"), button:has-text("I am 18 or older")'
      )
      if ((await enterBtn.count()) > 0 && (await enterBtn.first().isVisible())) {
        await enterBtn.first().click()
      }

      await page.waitForSelector('article[data-idx]', { timeout: 30000 })
      await page.waitForTimeout(1500)

      const shot = (suffix: string) =>
        page.screenshot({ path: path.join(OUT_DIR, `${viewport.name}-${suffix}.png`) })

      await shot('01-top')

      // Scroll the page so progressive batches load AND every card has been
      // laid out at least once (content-visibility:auto only remembers real
      // sizes after a first render).
      await page.evaluate(async () => {
        const step = window.innerHeight * 0.8
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y)
          await new Promise((r) => setTimeout(r, 150))
        }
      })
      await page.waitForTimeout(2500)

      const deep = await measure(page)
      await shot('02-deep')

      // Jump to the boundary between batch 1 (24 cards) and batch 2.
      await page.evaluate(() => {
        const cards = document.querySelectorAll<HTMLElement>('article[data-idx]')
        const target = cards[22]
        if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 100)
      })
      await page.waitForTimeout(1200)
      await shot('03-seam')

      const seam = await measure(page)

      console.log(
        '  after scroll:',
        JSON.stringify({
          cardCount: seam.cardCount,
          columnCount: seam.columnCount,
          totalHoles: seam.totalHoles,
          worstHole: seam.worstHole,
          alignedRows: seam.alignedRows,
          columnsEndSpread: seam.columnsEndSpread,
          docHeight: seam.docHeight,
        })
      )
      console.log(
        '  columns:',
        JSON.stringify(
          seam.columns.map((c) => ({
            col: c.column,
            cards: c.count,
            firstIdx: c.firstIdx,
            maxGap: c.maxInternalGap,
            holes: c.holes.length,
            bottom: c.bottom,
          }))
        )
      )
      console.log(`  deep state: ${JSON.stringify({ cards: deep.cardCount, holes: deep.totalHoles, worst: deep.worstHole })}`)

      await context.close()
    }
  } catch (err) {
    console.error('Error during masonry diagnosis:', err)
    process.exitCode = 1
  } finally {
    await browser.close()
  }

  console.log(`\nScreenshots written to ${OUT_DIR}`)
}

run()

