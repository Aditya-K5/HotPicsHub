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

  interface GroupedPage {
    pageUrl: string
    lastMod: string
    changefreq: string
    priority: string
    images: Array<{
      loc: string
      title: string
      caption: string
    }>
  }

  const pageGroups = new Map<string, GroupedPage>()

  for (const img of allImages) {
    if (!img.id || !img.image_url) continue

    const cat = Array.isArray(img.category) ? img.category[0] : img.category
    const mdl = Array.isArray(img.model) ? img.model[0] : img.model
    const celeb = Array.isArray(img.celebrity) ? img.celebrity[0] : img.celebrity
    const creator = Array.isArray(img.creator) ? img.creator[0] : img.creator

    const catName = cat?.name || 'Adult'
    const modelName = mdl?.name || ''
    const celebrityName = celeb?.name || ''
    const creatorName = creator?.name || ''
    const personName = celebrityName || modelName || creatorName

    const isCelebrity = Boolean(
      celebrityName ||
      ['bollywood', 'hollywood', 'celebrity'].includes(catName.toLowerCase())
    )

    // Attribute image to its primary parent gallery page
    let pageUrl: string
    let priority = '0.7'
    let changefreq = 'weekly'

    if (celeb?.slug) {
      pageUrl = `${baseUrl}/celebrity/${celeb.slug}`
      priority = '0.9'
    } else if (mdl?.slug) {
      pageUrl = `${baseUrl}/models/${mdl.slug}`
      priority = '0.8'
    } else if (creator?.slug) {
      pageUrl = `${baseUrl}/creator/${creator.slug}`
      priority = '0.7'
    } else if (cat?.slug) {
      pageUrl = `${baseUrl}/categories/${cat.slug}`
      priority = '0.7'
    } else {
      pageUrl = `${baseUrl}/`
      priority = '0.7'
    }

    const imgDate = img.created_at ? new Date(img.created_at).toISOString() : currentDate

    const descriptiveAlt = formatImageAltText({
      altText: img.alt_text,
      title: img.title,
      modelName,
      categoryName: catName,
      celebrityName,
      creatorName,
      id: img.id,
    })

    const hasCustomTitle = Boolean(img.title && img.title.trim())
    const cleanCustomTitle = hasCustomTitle ? img.title.trim() : ''

    let imageTitle: string
    if (hasCustomTitle) {
      const lower = cleanCustomTitle.toLowerCase()
      const hasHot = lower.includes('hot') || lower.includes('sexy')
      const hasPhotoWord = lower.includes('photo') || lower.includes('pic')
      let base = cleanCustomTitle
      if (personName && !lower.includes(personName.toLowerCase())) {
        base = `${personName} - ${cleanCustomTitle}`
      }
      if (!hasHot && !hasPhotoWord) {
        base = `${base} Hot & Sexy Photo`
      } else if (!hasPhotoWord) {
        base = `${base} Photo`
      }
      imageTitle = `${base} | HotPicsHub`
    } else if (personName) {
      imageTitle = isCelebrity
        ? `${personName} Hot Pic - ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}HD Sexy Celebrity Photo | HotPicsHub`
        : `${personName} Hot ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo | HotPicsHub`
    } else {
      imageTitle = `Hot ${catName !== 'Uncategorized' && catName.toLowerCase() !== 'photos' ? catName + ' ' : ''}Photo | HotPicsHub`
    }

    const imageCaption = isCelebrity
      ? `${personName || 'Celebrity'} hot photo, sexy pics & high-resolution HD wallpaper. ${descriptiveAlt} - HotPicsHub`
      : `${descriptiveAlt}. High-resolution HD photo on HotPicsHub.`

    const existing = pageGroups.get(pageUrl)
    if (existing) {
      if (imgDate > existing.lastMod) {
        existing.lastMod = imgDate
      }
      existing.images.push({
        loc: img.image_url,
        title: imageTitle,
        caption: imageCaption,
      })
    } else {
      pageGroups.set(pageUrl, {
        pageUrl,
        lastMod: imgDate,
        changefreq,
        priority,
        images: [
          {
            loc: img.image_url,
            title: imageTitle,
            caption: imageCaption,
          },
        ],
      })
    }
  }

  const urlsXml = Array.from(pageGroups.values())
    .map((group) => {
      const imagesXml = group.images
        .slice(0, 1000) // Google sitemap allows up to 1,000 images per URL
        .map(
          (img) => `    <image:image>
      <image:loc>${xmlEscape(img.loc)}</image:loc>
      <image:title>${xmlEscape(img.title)}</image:title>
      <image:caption>${xmlEscape(img.caption)}</image:caption>
    </image:image>`
        )
        .join('\n')

      return `  <url>
    <loc>${xmlEscape(group.pageUrl)}</loc>
    <lastmod>${group.lastMod}</lastmod>
    <changefreq>${group.changefreq}</changefreq>
    <priority>${group.priority}</priority>
${imagesXml}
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
