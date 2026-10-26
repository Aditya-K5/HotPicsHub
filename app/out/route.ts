import { NextRequest, NextResponse } from 'next/server'

// EffectiveCash (NATS) affiliate tracking endpoints for Affiliate ID: 1193
const SPONSOR_TARGETS: Record<string, string> = {
  vip4k: 'https://vip4k.com/track/MTE5My4xLjEzLjE3LjAuMC4wLjAuMA',
  mature4k: 'https://mature4k.com/track/MTE5My4xLjIxLjI1LjAuMC4wLjAuMA',
  black4k: 'https://black4k.com/track/MTE5My4xLjIuNC4wLjAuMC4wLjA',
  stuck4k: 'https://stuck4k.com/track/MTE5My4xLjIwLjI0LjAuMC4wLjAuMA',
  debt4k: 'https://debt4k.com/track/MTE5My4xLjE0LjE4LjAuMC4wLjAuMA',
  mommy4k: 'https://mommy4k.com/track/MTE5My4xLjI4LjMzLjAuMC4wLjAuMA',
  sisporn: 'https://sis.porn/track/MTE5My4xLjE2LjIwLjAuMC4wLjAuMA',
  tutor4k: 'https://tutor4k.com/track/MTE5My4xLjE4LjIyLjAuMC4wLjAuMA',
  bride4k: 'https://bride4k.com/track/MTE5My4xLjI2LjMxLjAuMC4wLjAuMA',
  cuck4k: 'https://cuck4k.com/track/MTE5My4xLjI0LjI5LjAuMC4wLjAuMA',
  daddy4k: 'https://daddy4k.com/track/MTE5My4xLjQuNy4wLjAuMC4wLjA',
  default: 'https://vip4k.com/track/MTE5My4xLjEzLjE3LjAuMC4wLjAuMA',
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const targetKey = (searchParams.get('to') || 'default').toLowerCase()
  const source = searchParams.get('source') || 'hotpicshub'

  const baseTrackUrl =
    process.env.EFFECTIVECASH_DEFAULT_URL ||
    SPONSOR_TARGETS[targetKey] ||
    SPONSOR_TARGETS.default

  const destination = new URL(baseTrackUrl)
  if (source) {
    destination.searchParams.set('subid', source)
  }

  // Use 307 temporary redirect with explicit robot protection
  return NextResponse.redirect(destination.toString(), {
    status: 307,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
