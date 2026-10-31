/**
 * lib/services/pornpics.ts
 *
 * Core service for querying pornpics.com:
 * - Search endpoint (JSON)
 * - Gallery details and high-resolution image scraper (HTML parsing)
 * - Performer/pornstar galleries and profile
 * - Built-in TLS session renegotiation support for Angie web server
 */

import { ProxyAgent, fetch as undiciFetch } from 'undici';

export interface PornpicsSearchItem {
  id: string;
  galleryUrl: string;
  title: string;
  cover300: string;
  cover460: string;
  height: number;
}

export interface PornpicsGalleryImage {
  id: string;
  highResUrl: string; // 1280px full image
  thumbnailUrl: string; // 460px thumbnail
  width: number;
  height: number;
  alt: string;
}

export interface PornpicsGallery {
  id: string;
  url: string;
  title: string;
  channel?: {
    name: string;
    url: string;
  };
  models: Array<{
    name: string;
    slug: string;
    url: string;
  }>;
  categories: Array<{
    name: string;
    url: string;
  }>;
  tags: Array<{
    name: string;
    slug: string;
    url: string;
  }>;
  stats: {
    views?: string;
    rating?: string;
  };
  imageCount: number;
  images: PornpicsGalleryImage[];
}

export interface PornpicsPornstarProfile {
  name: string;
  slug: string;
  url: string;
  avatarUrl?: string;
  bio?: Record<string, string>;
  galleryCount?: number;
  galleries: PornpicsSearchItem[];
}

export interface PornpicsChannel {
  name: string;
  slug: string;
  url: string;
  logoUrl?: string;
  description?: string;
  galleryCount: number;
  galleries: PornpicsSearchItem[];
}

export interface PornpicsDirectoryPornstar {
  id: string;
  name: string;
  slug: string;
  url: string;
  image: string;
  galleryCount: number;
  country?: string;
}

const ROTATING_USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0',
];

// ---------------------------------------------------------------------------
// In-Memory Cache & Polite Request Serialization
// ---------------------------------------------------------------------------
const memoryCache = new Map<string, { data: any; expiresAt: number }>();
const inFlightRequests = new Map<string, Promise<any>>();
let lastOutboundTime = 0;

async function waitForPoliteInterval(minIntervalMs = 1200): Promise<void> {
  const now = Date.now();
  const elapsed = now - lastOutboundTime;
  if (elapsed < minIntervalMs) {
    await new Promise((resolve) => setTimeout(resolve, minIntervalMs - elapsed));
  }
  lastOutboundTime = Date.now();
}

function getProxyDispatcher(): ProxyAgent | undefined {
  const proxyUrl =
    process.env.PORNPICS_PROXY ||
    process.env.SCRAPER_PROXY ||
    process.env.HTTPS_PROXY ||
    process.env.HTTP_PROXY ||
    process.env.ALL_PROXY ||
    null;

  if (proxyUrl) {
    try {
      return new ProxyAgent(proxyUrl);
    } catch (e) {
      console.warn('[Pornpics Service] Failed to initialize ProxyAgent:', e);
    }
  }
  return undefined;
}

/**
 * Validates that an external URL strictly targets the official Pornpics domain
 * and uses the https protocol to prevent SSRF and internal network probing.
 */
export function validatePornpicsUrl(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Invalid Pornpics URL');
  }

  const hostname = parsed.hostname.toLowerCase();
  const isAllowedHost = hostname === 'pornpics.com' || hostname.endsWith('.pornpics.com');
  if (!isAllowedHost || parsed.protocol !== 'https:') {
    throw new Error('Forbidden host: requests must strictly target https://*.pornpics.com');
  }

  return parsed.toString();
}

/**
 * Resilient fetch helper using modern undici/fetch with rotating headers,
 * proxy support, and auto-retry.
 */
export async function fetchPornpicsText(url: string, retries = 2): Promise<string> {
  const safeUrl = validatePornpicsUrl(url);
  await waitForPoliteInterval();

  const userAgent = ROTATING_USER_AGENTS[Math.floor(Math.random() * ROTATING_USER_AGENTS.length)];
  const dispatcher = getProxyDispatcher();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    // 1. Support ScraperAPI if configured (popular Cloudflare/Datacenter bypass)
    if (process.env.SCRAPERAPI_KEY) {
      const scraperUrl = `https://api.scraperapi.com?api_key=${encodeURIComponent(process.env.SCRAPERAPI_KEY)}&url=${encodeURIComponent(safeUrl)}&country_code=us`;
      const res = await undiciFetch(scraperUrl, { signal: controller.signal as any });
      clearTimeout(timeoutId);
      if (res.ok) return await res.text();
    }

    // 2. Support ZenRows if configured
    if (process.env.ZENROWS_API_KEY) {
      const zenUrl = `https://api.zenrows.com/v1/?apikey=${encodeURIComponent(process.env.ZENROWS_API_KEY)}&url=${encodeURIComponent(safeUrl)}&antibot=true`;
      const res = await undiciFetch(zenUrl, { signal: controller.signal as any });
      clearTimeout(timeoutId);
      if (res.ok) return await res.text();
    }

    // 3. Support ScrapingBee if configured
    if (process.env.SCRAPINGBEE_API_KEY) {
      const beeUrl = `https://app.scrapingbee.com/api/v1/?api_key=${encodeURIComponent(process.env.SCRAPINGBEE_API_KEY)}&url=${encodeURIComponent(safeUrl)}`;
      const res = await undiciFetch(beeUrl, { signal: controller.signal as any });
      clearTimeout(timeoutId);
      if (res.ok) return await res.text();
    }

    const fetchOptions: any = {
      method: 'GET',
      headers: {
        'User-Agent': userAgent,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://www.pornpics.com/',
        'Cache-Control': 'no-cache',
      },
      redirect: 'manual',
      signal: controller.signal,
    };

    if (dispatcher) {
      fetchOptions.dispatcher = dispatcher;
    }

    // Use undiciFetch so proxy dispatcher works in Next.js Server Components
    let res = await undiciFetch(safeUrl, fetchOptions);

    // Handle safe redirects within Pornpics domain only
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location');
      if (location) {
        const nextUrl = new URL(location, safeUrl).toString();
        const safeNextUrl = validatePornpicsUrl(nextUrl);
        res = await undiciFetch(safeNextUrl, fetchOptions);
      }
    }

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Pornpics request failed with status: ${res.status} ${res.statusText}`);
    }

    return await res.text();
  } catch (err: any) {
    clearTimeout(timeoutId);

    // Fallback: Use curl if available (cross-platform Linux/Windows)
    try {
      const { execFile } = await import('node:child_process');
      const curlBin = process.platform === 'win32' ? 'curl.exe' : 'curl';
      const stdout = await new Promise<string>((resolve, reject) => {
        execFile(
          curlBin,
          ['-s', '--compressed', '-H', 'Referer: https://www.pornpics.com/', safeUrl],
          { maxBuffer: 25 * 1024 * 1024, timeout: 15000 },
          (cErr, cOut) => {
            if (cErr) reject(cErr);
            else resolve(cOut);
          }
        );
      });
      if (stdout && stdout.trim().length > 0) {
        return stdout;
      }
    } catch {
      // Ignore curl failure and proceed with retry
    }

    if (retries > 0) {
      await new Promise((r) => setTimeout(r, 1000));
      return fetchPornpicsText(url, retries - 1);
    }

    const causeMsg = err?.cause ? ` (${err.cause.code || err.cause.message || err.cause})` : '';
    const isCloudDatacenterError =
      err?.message === 'fetch failed' ||
      err?.code === 'ECONNRESET' ||
      err?.code === 'ETIMEDOUT' ||
      err?.cause?.code === 'UND_ERR_CONNECT_TIMEOUT' ||
      err?.cause?.code === 'ECONNRESET' ||
      err?.cause?.code === 'ETIMEDOUT';

    if (isCloudDatacenterError && !dispatcher && !process.env.SCRAPERAPI_KEY) {
      throw new Error(
        `Pornpics blocked cloud connection (Datacenter IP block: ${err.message}${causeMsg}). Pornpics blocks direct AWS/Vercel server IPs. Fix: Add PORNPICS_PROXY or SCRAPERAPI_KEY in Vercel environment variables, or use the "Paste HTML Source" tab to import instantly without a proxy.`
      );
    }

    throw new Error(`Pornpics network request failed: ${err.message || String(err)}${causeMsg}`);
  }
}

/**
 * Searches Pornpics using their native JSON search API.
 */
export async function searchPornpics(
  query: string,
  options: { limit?: number; offset?: number } = {}
): Promise<PornpicsSearchItem[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const limit = options.limit ?? 60;
  const offset = options.offset ?? 0;
  const cacheKey = `search:${trimmed.toLowerCase()}:${limit}:${offset}`;

  // Check cache
  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  // Deduplicate in-flight requests
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey)!;
  }

  const fetchPromise = (async () => {
    const searchUrl = `https://www.pornpics.com/search/srch.php?q=${encodeURIComponent(trimmed)}&lang=en&limit=${limit}&offset=${offset}`;
    const responseText = await fetchPornpicsText(searchUrl);
    let parsed: any[];

    try {
      parsed = JSON.parse(responseText);
    } catch (err) {
      throw new Error(`Failed to parse Pornpics search JSON: ${err instanceof Error ? err.message : String(err)}`);
    }

    if (!Array.isArray(parsed)) return [];

    const results = parsed.map((item) => ({
      id: String(item.gid || ''),
      galleryUrl: item.g_url || '',
      title: (item.desc || '').replace(/&amp;/g, '&').replace(/&#039;/g, "'"),
      cover300: item.t_url || '',
      cover460: item.t_url_460 || item.t_url || '',
      height: Number(item.h || 0),
    }));

    // Cache for 5 minutes
    memoryCache.set(cacheKey, { data: results, expiresAt: Date.now() + 5 * 60 * 1000 });
    return results;
  })();

  inFlightRequests.set(cacheKey, fetchPromise);
  try {
    return await fetchPromise;
  } finally {
    inFlightRequests.delete(cacheKey);
  }
}

/**
 * Scrapes a single Pornpics gallery page and extracts all high-res photos and metadata.
 */
/**
 * Pure HTML parser for any Pornpics gallery page.
 * Completely immune to network blocks — parses HTML extracted by browser or proxy.
 */
export function parsePornpicsGalleryHtml(html: string, targetUrl = 'https://www.pornpics.com/'): PornpicsGallery {
  // 1. Gallery Title
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';

  // 2. Channel / Sponsor
  const channelMatch = html.match(/<div class=['"]gallery-info__item['"]><span class=['"]gallery-info__title['"]>Channel:&nbsp;<\/span><a href=['"]([^'"]+)['"][^>]*>([\s\S]*?)<\/a>/i);
  const channel = channelMatch ? {
    url: `https://www.pornpics.com${channelMatch[1]}`,
    name: channelMatch[2].trim(),
  } : undefined;

  // 3. Models / Pornstars
  const models: PornpicsGallery['models'] = [];
  const modelRegex = /<a href=['"]\/pornstars\/([^'"]+)\/['"][^>]*><span>([\s\S]*?)<\/span><\/a>/gi;
  let mMatch;
  while ((mMatch = modelRegex.exec(html)) !== null) {
    const slug = mMatch[1];
    const name = mMatch[2].trim();
    if (!models.some((m) => m.slug === slug)) {
      models.push({
        slug,
        name,
        url: `https://www.pornpics.com/pornstars/${slug}/`,
      });
    }
  }

  // 4. Categories
  const categories: PornpicsGallery['categories'] = [];
  const catSection = html.match(/<span class="gallery-info__title">Categories:<\/span>[\s\S]*?<div class="gallery-info__content">([\s\S]*?)<\/div>/i);
  if (catSection) {
    const catRegex = /<a href=['"](\/[^'"]+\/)['"][^>]*><span>([\s\S]*?)<\/span><\/a>/gi;
    let cMatch;
    while ((cMatch = catRegex.exec(catSection[1])) !== null) {
      categories.push({
        url: `https://www.pornpics.com${cMatch[1]}`,
        name: cMatch[2].trim(),
      });
    }
  }

  // 5. Tags
  const tags: PornpicsGallery['tags'] = [];
  const tagSection = html.match(/<span class="gallery-info__title">Tags:<\/span>[\s\S]*?<div class="gallery-info__content">([\s\S]*?)<\/div>/i);
  if (tagSection) {
    const tagRegex = /<a href=['"]\/tags\/([^'"]+)\/['"][^>]*><span>([\s\S]*?)<\/span><\/a>/gi;
    let tMatch;
    while ((tMatch = tagRegex.exec(tagSection[1])) !== null) {
      const slug = tMatch[1];
      tags.push({
        slug,
        name: tMatch[2].trim(),
        url: `https://www.pornpics.com/tags/${slug}/`,
      });
    }
  }

  // 6. Stats (Views & Rating)
  const viewsMatch = html.match(/<span class=['"]info-views['"]>Views:\s*([^<]+)<\/span>/i);
  const ratingMatch = html.match(/<span class=['"]rate-count['"]>([^<]+)<\/span>/i);
  const stats = {
    views: viewsMatch ? viewsMatch[1].trim() : undefined,
    rating: ratingMatch ? ratingMatch[1].trim() : undefined,
  };

  // 7. Images Extraction (li.thumbwook)
  const images: PornpicsGalleryImage[] = [];
  const itemRegex = /<li class=['"]thumbwook['"][^>]*>([\s\S]*?)<\/li>/gi;
  let itemMatch;

  while ((itemMatch = itemRegex.exec(html)) !== null) {
    const block = itemMatch[1];

    const highResMatch = block.match(/<a[^>]+href=['"]([^'"]+)['"][^>]*>/i);
    const highResUrl = highResMatch ? highResMatch[1] : '';

    // Thumbnail src or data-src
    const thumbMatch = block.match(/<img[^>]+(?:data-src|src)=['"]([^'"]+)['"][^>]*>/i);
    const thumbUrl = thumbMatch ? thumbMatch[1] : '';

    // Dimensions
    const widthMatch = block.match(/data-pswp-width=['"](\d+)['"]/i);
    const heightMatch = block.match(/data-pswp-height=['"](\d+)['"]/i);
    const tidMatch = block.match(/data-tid=['"]([^'"]+)['"]/i);
    const altMatch = block.match(/alt=['"]([^'"]+)['"]/i);

    if (highResUrl && !highResUrl.includes('1px.png')) {
      images.push({
        id: tidMatch ? tidMatch[1] : String(images.length + 1),
        highResUrl,
        thumbnailUrl: thumbUrl && !thumbUrl.includes('1px.png') ? thumbUrl : highResUrl,
        width: widthMatch ? parseInt(widthMatch[1], 10) : 0,
        height: heightMatch ? parseInt(heightMatch[1], 10) : 0,
        alt: altMatch ? altMatch[1] : title,
      });
    }
  }

  // Extract gallery ID from URL if possible
  const gidMatch = targetUrl.match(/-(\d+)\/?$/);
  const id = gidMatch ? gidMatch[1] : '';

  return {
    id,
    url: targetUrl,
    title,
    channel,
    models,
    categories,
    tags,
    stats,
    imageCount: images.length,
    images,
  };
}

/**
 * Scrapes a single Pornpics gallery page and extracts all high-res photos and metadata.
 */
export async function getPornpicsGallery(galleryUrlOrSlug: string): Promise<PornpicsGallery> {
  let targetUrl = galleryUrlOrSlug.trim();
  if (!targetUrl.startsWith('http')) {
    const cleanSlug = targetUrl.replace(/^\/+|\/+$/g, '');
    targetUrl = `https://www.pornpics.com/galleries/${cleanSlug}/`;
  } else {
    targetUrl = validatePornpicsUrl(targetUrl);
  }

  const cacheKey = `gallery:${targetUrl}`;
  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey)!;
  }

  const fetchPromise = (async () => {
    const html = await fetchPornpicsText(targetUrl);
    const result = parsePornpicsGalleryHtml(html, targetUrl);
    memoryCache.set(cacheKey, { data: result, expiresAt: Date.now() + 10 * 60 * 1000 });
    return result;
  })();

  inFlightRequests.set(cacheKey, fetchPromise);
  try {
    return await fetchPromise;
  } finally {
    inFlightRequests.delete(cacheKey);
  }
}

/**
 * Fetches pornstar details and galleries.
 * Uses the resilient search endpoint as the primary data source to bypass ISP/DPI path blocks.
 */
export async function getPornpicsPornstar(
  slugOrName: string,
  options: { limit?: number; offset?: number } = {}
): Promise<PornpicsPornstarProfile> {
  const cleanName = slugOrName.trim().replace(/-/g, ' ');
  const cleanSlug = slugOrName.trim().toLowerCase().replace(/\s+/g, '-');
  const profileUrl = `https://www.pornpics.com/pornstars/${cleanSlug}/`;

  // 1. Fetch galleries for this model via search (100% resilient)
  const galleries = await searchPornpics(cleanName, options);

  let displayName = cleanName
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  // 2. Try fetching the profile page gracefully, but do not fail if DPI or server resets connection
  try {
    const html = await fetchPornpicsText(profileUrl, 0);
    const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (titleMatch) {
      displayName = titleMatch[1].replace(/<[^>]+>/g, '').trim();
    }
  } catch {
    // Graceful fallback to search data
  }

  return {
    name: displayName,
    slug: cleanSlug,
    url: profileUrl,
    galleryCount: galleries.length,
    galleries,
  };
}

/**
 * Downloads binary image buffer from Pornpics CDN with appropriate Referer headers.
 */
export async function downloadPornpicsImage(url: string): Promise<Buffer> {
  const userAgent = ROTATING_USER_AGENTS[Math.floor(Math.random() * ROTATING_USER_AGENTS.length)];
  const dispatcher = getProxyDispatcher();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const fetchOptions: any = {
      method: 'GET',
      headers: {
        'User-Agent': userAgent,
        'Referer': 'https://www.pornpics.com/',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      },
      redirect: 'follow',
      signal: controller.signal,
    };

    if (dispatcher) {
      fetchOptions.dispatcher = dispatcher;
    }

    const res = await fetch(url, fetchOptions);
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Failed to download image from CDN, status: ${res.status}`);
    }

    const arrayBuffer = await res.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err: any) {
    clearTimeout(timeoutId);
    throw new Error(`Pornpics CDN download failed: ${err.message || String(err)}`);
  }
}

/**
 * Fetches Pornpics channel/studio details and its galleries.
 */
export async function getPornpicsChannel(
  channelUrlOrSlug: string,
  options: { limit?: number; offset?: number } = {}
): Promise<PornpicsChannel> {
  let targetUrl = channelUrlOrSlug.trim();
  let cleanSlug = '';

  if (targetUrl.startsWith('http')) {
    targetUrl = validatePornpicsUrl(targetUrl);
    const slugMatch = targetUrl.match(/\/channels\/([^/]+)/);
    cleanSlug = slugMatch ? slugMatch[1] : '';
  } else {
    cleanSlug = targetUrl.toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/\s+/g, '-');
    targetUrl = `https://www.pornpics.com/channels/${cleanSlug}/`;
  }

  let channelName = cleanSlug
    .replace(/-/g, ' ')
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  let logoUrl: string | undefined;
  let description: string | undefined;

  try {
    const html = await fetchPornpicsText(targetUrl, 1);

    // Channel Name from H1
    const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (titleMatch) {
      const rawTitle = titleMatch[1].replace(/<[^>]+>/g, '').trim();
      channelName = rawTitle.replace(/\s+Pics$/i, '').trim();
    }

    // Logo / Avatar
    const logoMatch =
      html.match(/<div class=['"]channel-avatar['"][^>]*>[\s\S]*?<img[^>]+src=['"]([^'"]+)['"]/i) ||
      html.match(/<img[^>]+src=['"]([^'"]*hfma\.pornpics\.com[^'"]*)['"]/i);
    if (logoMatch) {
      logoUrl = logoMatch[1];
    }
  } catch {
    // If direct HTML fetch fails, continue with name-based search
  }

  // Fetch galleries associated with this channel/studio
  const galleries = await searchPornpics(channelName, options);

  return {
    name: channelName,
    slug: cleanSlug,
    url: targetUrl,
    logoUrl,
    description,
    galleryCount: galleries.length,
    galleries,
  };
}

/**
 * Fetches the popular pornstars directory from https://www.pornpics.com/pornstars/
 */
export async function getPornpicsPornstarsList(
  page = 1
): Promise<{ pornstars: PornpicsDirectoryPornstar[]; hasMore: boolean }> {
  const targetUrl =
    page > 1 ? `https://www.pornpics.com/pornstars/${page}/` : 'https://www.pornpics.com/pornstars/';
  const cacheKey = `pornstars:list:${page}`;

  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const html = await fetchPornpicsText(targetUrl);
  const items: PornpicsDirectoryPornstar[] = [];
  const itemRegex =
    /<li[^>]*class=['"][^'"]*thumbwook[^'"]*['"][^>]*data-mid=['"](\d+)['"][^>]*>([\s\S]*?)<\/li>/gi;
  let match: RegExpExecArray | null;

  while ((match = itemRegex.exec(html)) !== null) {
    const mid = match[1];
    const block = match[2];

    const hrefMatch = block.match(/href=['"]\/pornstars\/([^'"]+?)\/?['"]/i);
    const slug = hrefMatch ? hrefMatch[1].replace(/^\/|\/$/g, '') : '';

    const nameMatch =
      block.match(/<span[^>]*class=['"]m-name['"][^>]*>([\s\S]*?)<\/span>/i) ||
      block.match(/title=['"]([^'"]+)['"]/i);
    const name = nameMatch
      ? nameMatch[1].replace(/&amp;/g, '&').replace(/&#039;/g, "'").trim()
      : slug;

    const countMatch = block.match(/<span[^>]*class=['"]g-count['"][^>]*>[\s\S]*?([0-9,]+)\s*<\/span>/i);
    const galleryCount = countMatch ? parseInt(countMatch[1].replace(/,/g, ''), 10) : 0;

    const imgMatch =
      block.match(/data-src=['"]([^'"]+)['"]/i) || block.match(/src=['"]([^'"]+)['"]/i);
    const image = imgMatch ? imgMatch[1] : '';

    const flagMatch = block.match(/class=['"][^'"]*flag-icon-([a-z]{2})['"]/i);
    const country = flagMatch ? flagMatch[1].toUpperCase() : '';

    items.push({
      id: mid,
      name,
      slug,
      url: `https://www.pornpics.com/pornstars/${slug}/`,
      image,
      galleryCount,
      country,
    });
  }

  const hasMore = items.length >= 30;
  const result = { pornstars: items, hasMore };

  // Cache for 15 minutes
  memoryCache.set(cacheKey, { data: result, expiresAt: Date.now() + 15 * 60 * 1000 });
  return result;
}
