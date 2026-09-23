import 'server-only'

import {
  getCategoriesWithCounts,
  getModelsWithCounts,
  getCelebritiesWithCounts,
  getCreatorsWithCounts,
  getTagsWithCounts,
  getGalleryImages,
} from '@/lib/data/public-gallery'

export const INDEXNOW_KEY = process.env.INDEXNOW_API_KEY || '45243ed2d3724744a0417a0c31bd4f04'
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

/**
 * Normalizes host to domain name without protocol or port.
 */
export function getIndexNowHost(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hotpicshub.online'
  try {
    const url = new URL(siteUrl)
    return url.host
  } catch {
    return 'www.hotpicshub.online'
  }
}

/**
 * Returns the public URL where the IndexNow verification key file is located.
 */
export function getIndexNowKeyLocation(): string {
  const host = getIndexNowHost()
  return `https://${host}/${INDEXNOW_KEY}.txt`
}

export interface IndexNowResponse {
  success: boolean
  status: number
  submittedCount: number
  message: string
  urls?: string[]
  error?: string
}

/**
 * Submits a list of absolute or relative URLs to IndexNow.
 * Automatically ensures all URLs have the correct host prefix and validates format.
 */
export async function submitUrlsToIndexNow(rawUrls: string[]): Promise<IndexNowResponse> {
  const host = getIndexNowHost()
  const baseUrl = `https://${host}`

  // Normalize URLs to fully qualified https URLs on this host
  const cleanedUrls = Array.from(
    new Set(
      rawUrls
        .map((u) => u.trim())
        .filter(Boolean)
        .map((u) => {
          if (u.startsWith('http://') || u.startsWith('https://')) {
            try {
              const parsed = new URL(u)
              // Ensure it belongs to this host
              return `${baseUrl}${parsed.pathname}${parsed.search}`
            } catch {
              return null
            }
          }
          const cleanPath = u.startsWith('/') ? u : `/${u}`
          return `${baseUrl}${cleanPath}`
        })
        .filter((u): u is string => u !== null)
    )
  )

  if (cleanedUrls.length === 0) {
    return {
      success: true,
      status: 200,
      submittedCount: 0,
      message: 'No valid URLs to submit.',
    }
  }

  // IndexNow accepts up to 10,000 URLs per request
  const batch = cleanedUrls.slice(0, 10000)
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: getIndexNowKeyLocation(),
    urlList: batch,
  }

  const endpoints = [
    { name: 'IndexNow Global', url: 'https://api.indexnow.org/indexnow' },
    { name: 'Yandex IndexNow Gateway', url: 'https://yandex.com/indexnow' },
  ]

  let lastError = ''
  let lastStatus = 500

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify(payload),
      })

      const isSuccess = response.status === 200 || response.status === 202

      let responseBody = ''
      try {
        responseBody = await response.text()
      } catch {
        // Ignore text read error
      }

      if (isSuccess) {
        console.log(`[IndexNow] Successfully submitted ${batch.length} URLs via ${endpoint.name} (status ${response.status})`)
        return {
          success: true,
          status: response.status,
          submittedCount: batch.length,
          message:
            response.status === 200
              ? `Successfully submitted ${batch.length} URLs to IndexNow via ${endpoint.name}.`
              : `Accepted by IndexNow via ${endpoint.name} (${batch.length} URLs queued for indexing across Bing, Yandex & Seznam).`,
          urls: batch,
        }
      } else {
        console.warn(`[IndexNow] ${endpoint.name} returned status ${response.status}: ${responseBody}`)
        lastStatus = response.status
        lastError = responseBody
      }
    } catch (err: any) {
      console.error(`[IndexNow] ${endpoint.name} submission failed:`, err)
      lastError = err?.message || 'Network error'
    }
  }

  return {
    success: false,
    status: lastStatus,
    submittedCount: 0,
    message: `IndexNow returned status ${lastStatus}: ${lastError || 'Submission rejected'}`,
    error: lastError,
    urls: batch,
  }
}

export interface SiteUrlsReport {
  success: boolean
  status: number
  totalUrls: number
  breakdown: {
    static: number
    categories: number
    models: number
    tags: number
    photos: number
  }
  urls: string[]
  message: string
  error?: string
}

/**
 * Gathers ALL live URLs across the application (Static pages, Categories,
 * Models, active Tags, and Photo permalinks) and submits them in batch to IndexNow.
 */
export async function submitAllSiteUrlsToIndexNow(): Promise<SiteUrlsReport> {
  const host = getIndexNowHost()
  const baseUrl = `https://${host}`

  // Fetch all taxonomy and published photos in parallel
  const [categories, models, celebrities, creators, tags, allImages] = await Promise.all([
    getCategoriesWithCounts().catch((err) => {
      console.error('[IndexNow] Failed to fetch categories:', err)
      return []
    }),
    getModelsWithCounts().catch((err) => {
      console.error('[IndexNow] Failed to fetch models:', err)
      return []
    }),
    getCelebritiesWithCounts().catch((err) => {
      console.error('[IndexNow] Failed to fetch celebrities:', err)
      return []
    }),
    getCreatorsWithCounts().catch((err) => {
      console.error('[IndexNow] Failed to fetch creators:', err)
      return []
    }),
    getTagsWithCounts().catch((err) => {
      console.error('[IndexNow] Failed to fetch tags:', err)
      return []
    }),
    getGalleryImages().catch((err) => {
      console.error('[IndexNow] Failed to fetch images:', err)
      return []
    }),
  ])

  const staticUrls = [
    `${baseUrl}/`,
    `${baseUrl}/categories`,
    `${baseUrl}/pornstar`,
    `${baseUrl}/celebrity`,
    `${baseUrl}/creator`,
    `${baseUrl}/tags`,
  ]

  const categoryUrls = (categories || []).map((cat) => `${baseUrl}/categories/${cat.slug}`)
  const modelUrls = (models || []).map((model) => `${baseUrl}/models/${model.slug}`)
  const celebrityUrls = (celebrities || []).map((c) => `${baseUrl}/celebrity/${c.slug}`)
  const creatorUrls = (creators || []).map((c) => `${baseUrl}/creator/${c.slug}`)
  const tagUrls = (tags || [])
    .filter((t) => t.image_count > 0)
    .map((tag) => `${baseUrl}/tags/${tag.slug}`)
  const photoUrls = (allImages || [])
    .filter((img) => Boolean(img.id))
    .map((img) => `${baseUrl}/photo/${img.id}`)

  const allUrls = [
    ...staticUrls,
    ...categoryUrls,
    ...modelUrls,
    ...celebrityUrls,
    ...creatorUrls,
    ...tagUrls,
    ...photoUrls,
  ]

  const breakdown = {
    static: staticUrls.length,
    categories: categoryUrls.length,
    models: modelUrls.length,
    celebrities: celebrityUrls.length,
    creators: creatorUrls.length,
    tags: tagUrls.length,
    photos: photoUrls.length,
  }

  const result = await submitUrlsToIndexNow(allUrls)

  return {
    success: result.success,
    status: result.status,
    totalUrls: allUrls.length,
    breakdown,
    urls: allUrls,
    message: result.message,
    error: result.error,
  }
}
