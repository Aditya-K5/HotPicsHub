import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

/**
 * GET /api/admin/models/proxy-image?url=<encoded_image_url>
 *
 * Proxies remote image binaries for the admin crop & zoom tool
 * to prevent tainted HTML5 Canvas issues when cropping images from external CDNs/IAFD.
 */
export async function GET(request: Request) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const imageUrl = searchParams.get('url')
  if (!imageUrl) {
    return NextResponse.json({ error: 'Missing "url" parameter' }, { status: 400 })
  }

  try {
    const res = await fetch(imageUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
        Referer: imageUrl.includes('pornpics.com')
          ? 'https://www.pornpics.com/'
          : imageUrl.includes('iafd.com')
            ? 'https://www.iafd.com/'
            : '',
      },
    })

    if (!res.ok) {
      return NextResponse.json(
        { error: `Failed to fetch image: ${res.statusText}` },
        { status: res.status }
      )
    }

    const contentType = res.headers.get('content-type') || 'image/jpeg'
    const arrayBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to proxy image' },
      { status: 500 }
    )
  }
}
