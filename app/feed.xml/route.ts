import { NextResponse } from 'next/server'
import { getGalleryImages } from '@/lib/data/public-gallery'
import { formatImageAltText } from '@/lib/seo/image-seo'

export const revalidate = 3600 // Cache feed for 1 hour

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online').replace(/\/+$/, '')
  const images = await getGalleryImages().catch((err) => {
    console.error('[RSS Feed] Error fetching images:', err)
    return []
  })

  // Take the latest 50 images for the RSS feed
  const feedItems = images.slice(0, 50)
  const buildDate = new Date().toUTCString()

  const itemsXml = feedItems
    .map((img) => {
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      const modelName = mdl?.name ? `${mdl.name} - ` : ''
      const categoryName = cat?.name || 'Adult'
      const title = img.title ? escapeXml(img.title) : escapeXml(`${modelName}${categoryName} High-Resolution Photo`)
      const link = `${baseUrl}/photo/${img.id}`
      const pubDate = img.created_at ? new Date(img.created_at).toUTCString() : buildDate
      const description = img.description
        ? escapeXml(img.description)
        : escapeXml(`View and download ${modelName}${categoryName} full-size HD nude picture on HotPicsHub.`)
      const imageUrl = img.image_url ? escapeXml(img.image_url) : ''
      const richAltText = formatImageAltText({
        altText: img.alt_text,
        title: img.title,
        modelName: mdl?.name,
        categoryName: cat?.name,
        celebrityName: (img as any).celebrity_name,
        creatorName: (img as any).creator_name,
        id: img.id,
      })
      const escapedAlt = escapeXml(richAltText)

      return `    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[<p><a href="${link}"><img src="${img.image_url}" alt="${escapedAlt}" width="600" /></a></p><p>${description}</p>]]></description>
      ${imageUrl ? `<enclosure url="${imageUrl}" type="image/jpeg" length="0" />` : ''}
      ${imageUrl ? `<media:content url="${imageUrl}" medium="image" type="image/jpeg">
        <media:title>${title}</media:title>
        <media:description>${escapedAlt}</media:description>
      </media:content>` : ''}
      ${imageUrl ? `<media:thumbnail url="${imageUrl}" />` : ''}
      <category>${escapeXml(categoryName)}</category>
    </item>`
    })
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>HotPicsHub - Latest High-Resolution Porn Pics &amp; Model Galleries</title>
    <link>${baseUrl}</link>
    <description>Latest adult photo galleries, high-definition sex photos, and uncensored nude model pictures updated daily on HotPicsHub.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${baseUrl}/icon.png</url>
      <title>HotPicsHub</title>
      <link>${baseUrl}</link>
    </image>
${itemsXml}
  </channel>
</rss>`

  return new NextResponse(rssXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
