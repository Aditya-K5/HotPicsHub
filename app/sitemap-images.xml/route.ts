import { getGalleryImages } from '@/lib/data/public-gallery'
import { formatImageAltText } from '@/lib/seo/image-seo'

export const dynamic = 'force-dynamic'
export const revalidate = 3600 // Cache for 1 hour

function xmlEscape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online').replace(/\/+$/, '')
  const currentDate = new Date().toISOString()

  let allImages: any[] = []
  try {
    allImages = await getGalleryImages()
  } catch (err) {
    console.error('[sitemap-images] Failed to load images:', err)
  }

  const urlsXml = allImages
    .filter((img) => Boolean(img.id && img.image_url))
    .map((img) => {
      const cat = Array.isArray(img.category) ? img.category[0] : img.category
      const mdl = Array.isArray(img.model) ? img.model[0] : img.model
      const celeb = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
      const creator = Array.isArray(img.creator) ? img.creator[0] : img.creator

      const catName = cat?.name || 'Adult'
      const modelName = mdl?.name || ''
      const celebrityName = celeb?.name || ''
      const creatorName = creator?.name || ''
      const personName = modelName || celebrityName || creatorName

      const pageUrl = `${baseUrl}/photo/${img.id}`
      const lastMod = img.created_at ? new Date(img.created_at).toISOString() : currentDate

      const descriptiveAlt = formatImageAltText({
        altText: img.alt_text,
        title: img.title,
        modelName,
        categoryName: catName,
        celebrityName,
        creatorName,
        id: img.id,
      })

      const isCelebrity = Boolean(
        celebrityName ||
        ['bollywood', 'hollywood', 'celebrity'].includes(catName.toLowerCase())
      )

      const imageTitle = (img.title && img.title.trim())
        ? img.title.trim()
        : personName
        ? `${personName} ${catName !== 'Uncategorized' ? catName : ''} ${isCelebrity ? 'Hot & Sexy HD Photo' : 'HD Photo'} - HotPicsHub`
        : `${catName} HD Sexy Photo - HotPicsHub`

      const imageCaption = isCelebrity
        ? `${descriptiveAlt}. High-resolution HD celebrity photo & wallpaper on HotPicsHub.`
        : `${descriptiveAlt}. High-resolution HD photo on HotPicsHub.`

      return `  <url>
    <loc>${xmlEscape(pageUrl)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <image:image>
      <image:loc>${xmlEscape(img.image_url)}</image:loc>
      <image:title>${xmlEscape(imageTitle)}</image:title>
      <image:caption>${xmlEscape(imageCaption)}</image:caption>
    </image:image>
  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml}
</urlset>`

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
