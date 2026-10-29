/**
 * lib/services/iafd-service.ts
 *
 * Scraper and data extractor for www.iafd.com (Internet Adult Film Database).
 * Extracts biographical details, aliases, measurements, links, and physical attributes
 * for adult performers.
 */

import { execFile } from 'child_process'
import { promisify } from 'util'

const execFileAsync = promisify(execFile)

export interface IafdSearchResult {
  name: string
  url: string
  id: string
  aka: string
  headshotUrl: string | null
  gender: 'female' | 'male'
  titlesCount: number
}

export interface IafdPerformerBio {
  name: string
  aliases: string[]
  links: string[]
  gender: string
  countryOfBirth: string
  ethnicity: string
  nationality: string
  birthday: string
  height: string
  weight: string
  hairColor: string
  tattoos: string
  tattoosDetail?: string
  breastSize: string
  breastType: string
  piercings?: string
  headshotUrl?: string | null
  formattedDescription: string
}

const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'

/**
 * Fetch HTML content from IAFD.
 * Uses system curl (which bypasses TLS/Cloudflare browser verification)
 * and falls back to native fetch.
 */
export async function fetchIafdHtml(url: string, timeoutMs = 15000): Promise<string> {
  const curlBin = process.platform === 'win32' ? 'curl.exe' : 'curl'
  try {
    const { stdout } = await execFileAsync(
      curlBin,
      [
        '-s',
        '-L',
        '--max-time',
        String(Math.round(timeoutMs / 1000)),
        '-A',
        DEFAULT_USER_AGENT,
        url,
      ],
      { maxBuffer: 15 * 1024 * 1024 }
    )
    if (stdout && stdout.length > 500) {
      return stdout
    }
  } catch (err: any) {
    console.warn(`[iafd-service] curl fetch failed (${err.message}), falling back to native fetch`)
  }

  // Fallback to fetch
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': DEFAULT_USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: controller.signal,
    })
    return await res.text()
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Clean HTML markup, special entities and whitespace
 */
export function cleanHtmlText(str: string): string {
  if (!str) return ''
  return str
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Parses month string to 2-digit number (e.g. "January" -> "01")
 */
function monthToNumber(monthStr: string): string | null {
  const months: Record<string, string> = {
    january: '01',
    february: '02',
    march: '03',
    april: '04',
    may: '05',
    june: '06',
    july: '07',
    august: '08',
    september: '09',
    october: '10',
    november: '11',
    december: '12',
    jan: '01',
    feb: '02',
    mar: '03',
    apr: '04',
    jun: '06',
    jul: '07',
    aug: '08',
    sep: '09',
    oct: '10',
    nov: '11',
    dec: '12',
  }
  return months[monthStr.toLowerCase()] || null
}

/**
 * Converts date like "January 9, 2000" into "2000-01-09"
 */
export function formatIsoBirthday(rawDate: string): string {
  if (!rawDate) return ''
  const m = rawDate.match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/)
  if (!m) return ''
  const month = monthToNumber(m[1])
  if (!month) return ''
  const day = m[2].padStart(2, '0')
  const year = m[3]
  return `${year}-${month}-${day}`
}

/**
 * Formats height into "158 cm (5 feet 2 inches)" or "5 feet 2 inches (158 cm)"
 */
export function formatHeightString(raw: string): string {
  if (!raw) return ''
  const cmMatch = raw.match(/(\d{2,3})\s*cm/i)
  const ftInMatch = raw.match(/(\d+)\s*(?:feet|ft|'),?\s*(\d+)?\s*(?:inches|in|")?/i)

  const cmVal = cmMatch ? parseInt(cmMatch[1], 10) : null
  const ftVal = ftInMatch ? parseInt(ftInMatch[1], 10) : null
  const inVal = ftInMatch && ftInMatch[2] ? parseInt(ftInMatch[2], 10) : 0

  if (cmVal && ftVal !== null) {
    return `${cmVal} cm (${ftVal} feet ${inVal} inches)`
  }
  if (ftVal !== null) {
    const calculatedCm = Math.round((ftVal * 12 + inVal) * 2.54)
    return `${calculatedCm} cm (${ftVal} feet ${inVal} inches)`
  }
  if (cmVal) {
    const totalInches = Math.round(cmVal / 2.54)
    const feet = Math.floor(totalInches / 12)
    const inches = totalInches % 12
    return `${cmVal} cm (${feet} feet ${inches} inches)`
  }
  return cleanHtmlText(raw)
}

/**
 * Formats weight into "51 kg (112 lbs)"
 */
export function formatWeightString(raw: string): string {
  if (!raw) return ''
  const kgMatch = raw.match(/(\d{2,3})\s*kg/i)
  const lbsMatch = raw.match(/(\d{2,3})\s*lbs?/i)

  const kgVal = kgMatch ? parseInt(kgMatch[1], 10) : null
  const lbsVal = lbsMatch ? parseInt(lbsMatch[1], 10) : null

  if (kgVal && lbsVal) {
    return `${kgVal} kg (${lbsVal} lbs)`
  }
  if (kgVal) {
    const calculatedLbs = Math.round(kgVal * 2.20462)
    return `${kgVal} kg (${calculatedLbs} lbs)`
  }
  if (lbsVal) {
    const calculatedKg = Math.round(lbsVal / 2.20462)
    return `${calculatedKg} kg (${lbsVal} lbs)`
  }
  return cleanHtmlText(raw)
}

/**
 * Resolves birthplace string into country (e.g. "Miami, FL" -> "United States")
 */
export function resolveCountryOfBirth(birthplace: string): string {
  if (!birthplace) return ''
  const text = cleanHtmlText(birthplace)

  const usStates =
    /\b(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|USA|U\.S\.A?|United States|Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming)\b/i
  if (usStates.test(text)) {
    return 'United States'
  }

  const parts = text.split(',').map((p) => p.trim())
  if (parts.length > 1) {
    return parts[parts.length - 1]
  }
  return text
}

/**
 * Maps ethnicity to standard terms (Caucasian -> White, etc.)
 */
export function resolveEthnicity(raw: string): string {
  if (!raw) return ''
  const l = raw.toLowerCase()
  if (l.includes('caucasian')) return 'White'
  if (l.includes('latin') || l.includes('hispanic')) return 'Latina / Hispanic'
  if (l.includes('black') || l.includes('african')) return 'Black'
  if (l.includes('asian')) return 'Asian'
  return cleanHtmlText(raw)
}

/**
 * Detects whether breast type is Fake Tits or Natural
 */
export function detectBreastType(html: string): string {
  const l = html.toLowerCase()
  if (
    l.includes('fake tits') ||
    l.includes('implants') ||
    l.includes('augmentation') ||
    l.includes('silicone') ||
    l.includes('balloon tits') ||
    l.includes('bolt-ons')
  ) {
    return 'Fake Tits'
  }
  if (
    l.includes('natural tits') ||
    l.includes('big naturals') ||
    l.includes('all natural') ||
    l.includes('natural breasts')
  ) {
    return 'Natural'
  }
  return 'Fake Tits'
}

/**
 * Searches IAFD for performer name/query
 */
export async function searchIafd(query: string, timeoutMs = 15000): Promise<IafdSearchResult[]> {
  const cleanQuery = query.trim()
  if (!cleanQuery) return []

  const searchUrl = `https://www.iafd.com/results.asp?searchtype=comprehensive&searchstring=${encodeURIComponent(
    cleanQuery
  )}`
  const html = await fetchIafdHtml(searchUrl, timeoutMs)

  const results: IafdSearchResult[] = []

  // Check tblFem first (Female performers), then tblMal
  const tableRegex = /<table id="(tblFem|tblMal)"[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/gi
  let tMatch: RegExpExecArray | null

  while ((tMatch = tableRegex.exec(html)) !== null) {
    const isFemale = tMatch[1] === 'tblFem'
    const tbody = tMatch[2]
    const rowRegex = /<tr>([\s\S]*?)<\/tr>/gi
    let rMatch: RegExpExecArray | null

    while ((rMatch = rowRegex.exec(tbody)) !== null) {
      const row = rMatch[1]

      // Person link & ID
      const linkMatch = row.match(/href="(\/person\.rme\/id=([^"]+))"[^>]*>([^<]+)<\/a>/i)
      if (!linkMatch) continue

      const path = linkMatch[1]
      const id = linkMatch[2]
      const name = cleanHtmlText(linkMatch[3])

      // Headshot
      const imgMatch = row.match(/<img[^>]*src="([^"]+)"/i)
      const headshotUrl = imgMatch ? imgMatch[1] : null

      // AKA
      const akaMatch = row.match(/<td class="text-left">([\s\S]*?)<\/td>/i)
      const aka = akaMatch ? cleanHtmlText(akaMatch[1]) : ''

      // Titles count
      const tdMatches = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)]
      const lastTd = tdMatches[tdMatches.length - 1]
      const titlesCount = lastTd ? parseInt(cleanHtmlText(lastTd[1]), 10) || 0 : 0

      results.push({
        name,
        url: `https://www.iafd.com${path}`,
        id,
        aka,
        headshotUrl,
        gender: isFemale ? 'female' : 'male',
        titlesCount,
      })
    }
  }

  // Sort results: exact name matches first, then female, then highest title count
  const qLower = cleanQuery.toLowerCase()
  results.sort((a, b) => {
    const aExact = a.name.toLowerCase() === qLower || a.aka.toLowerCase().includes(qLower)
    const bExact = b.name.toLowerCase() === qLower || b.aka.toLowerCase().includes(qLower)
    if (aExact && !bExact) return -1
    if (!aExact && bExact) return 1
    if (a.gender === 'female' && b.gender !== 'female') return -1
    if (a.gender !== 'female' && b.gender === 'female') return 1
    return b.titlesCount - a.titlesCount
  })

  return results
}

/**
 * Fetches and parses a performer profile from IAFD
 */
export async function fetchPerformerBio(
  urlOrId: string,
  timeoutMs = 15000
): Promise<IafdPerformerBio | null> {
  let profileUrl = urlOrId.trim()
  if (!profileUrl.startsWith('http')) {
    profileUrl = profileUrl.startsWith('/person.rme/')
      ? `https://www.iafd.com${profileUrl}`
      : `https://www.iafd.com/person.rme/id=${encodeURIComponent(profileUrl)}`
  }

  const html = await fetchIafdHtml(profileUrl, timeoutMs)
  if (!html || html.includes('invalid or outdated page')) {
    return null
  }

  // Name
  const nameMatch = html.match(/<h1>\s*([\s\S]*?)\s*<\/h1>/i)
  const performerName = nameMatch ? cleanHtmlText(nameMatch[1]) : ''

  // Performer AKA / Aliases
  const akaMatch = html.match(/Performer\s+AKA<\/p>\s*<div class="biodata">([\s\S]*?)<\/div>/i)
  const aliases: string[] = []
  if (akaMatch) {
    const rawAkas = akaMatch[1].split(/<BR\s*\/?>/i)
    for (const a of rawAkas) {
      const cleaned = cleanHtmlText(a).replace(/\s*\([^)]*\)\s*/g, '').trim()
      if (cleaned && !aliases.includes(cleaned)) {
        aliases.push(cleaned)
      }
    }
  }

  // Strict bio items parser
  const bioRegex =
    /<p class="bioheading">\s*([A-Za-z0-9\s/_-]+?)\s*<\/p>\s*<(?:p|div) class="biodata">([\s\S]*?)<\/(?:p|div)>/gi
  let match: RegExpExecArray | null
  const bio: Record<string, string> = {}
  while ((match = bioRegex.exec(html)) !== null) {
    const key = cleanHtmlText(match[1]).trim()
    const val = cleanHtmlText(match[2]).trim()
    bio[key] = val
  }

  // Headshot
  const headshotMatch = html.match(/<div id="headshot">\s*<img[^>]*src="([^"]+)"/i)
  const headshotUrl = headshotMatch ? headshotMatch[1] : null

  // Social & External Links (filtering out competitor / third-party wiki databases like babepedia)
  const linkMatches = [
    ...html.matchAll(/<a\s+[^>]*href="(https?:\/\/[^"]+)"[^>]*target="starlet"[^>]*>/gi),
  ]
    .map((m) => m[1])
    .filter((href) => !/babepedia\.com/i.test(href))
  const uniqueLinks = Array.from(new Set([profileUrl, ...linkMatches]))

  // Gender
  const rawGender = bio['Gender'] || ''
  const gender = rawGender.toLowerCase().includes('woman')
    ? 'Female'
    : rawGender.toLowerCase().includes('man')
    ? 'Male'
    : rawGender || 'Female'

  // Birthday
  const birthday = bio['Birthday'] ? formatIsoBirthday(bio['Birthday']) : ''

  // Country of birth
  const countryOfBirth = resolveCountryOfBirth(bio['Birthplace'] || '')

  // Ethnicity
  const ethnicity = resolveEthnicity(bio['Ethnicity'] || '')

  // Nationality
  const nationality = bio['Nationality'] || 'American'

  // Height & Weight
  const height = bio['Height'] ? formatHeightString(bio['Height']) : ''
  const weight = bio['Weight'] ? formatWeightString(bio['Weight']) : ''

  // Hair & Eyes
  let hairColor = bio['Hair Colors'] || bio['Hair Color'] || ''
  if (/black\/red\/dyed\/bleached\/white/i.test(hairColor)) {
    hairColor = 'Blonde'
  }

  // Tattoos
  const rawTattoos = bio['Tattoos'] || ''
  const hasTattoos = rawTattoos && !/^(none|no)$/i.test(rawTattoos)
  const tattoos = hasTattoos ? 'Yes' : 'No'

  // Measurements / Breast size
  const breastSize = bio['Measurements'] || ''

  // Breast type
  const breastType = detectBreastType(html)

  // Construct formatted description in exact user template:
  const formattedDescription = formatIafdDescription({
    aliases,
    links: uniqueLinks,
    gender,
    countryOfBirth,
    ethnicity,
    nationality,
    birthday,
    height,
    weight,
    hairColor,
    tattoos,
    breastSize,
    breastType,
  })

  return {
    name: performerName,
    aliases,
    links: uniqueLinks,
    gender,
    countryOfBirth,
    ethnicity,
    nationality,
    birthday,
    height,
    weight,
    hairColor,
    tattoos,
    tattoosDetail: rawTattoos || undefined,
    breastSize,
    breastType,
    piercings: bio['Piercings'] || undefined,
    headshotUrl,
    formattedDescription,
  }
}

/**
 * Formats performer bio fields into the exact standard layout
 */
export function formatIafdDescription(bio: Partial<IafdPerformerBio>): string {
  const parts: string[] = []

  if (bio.aliases && bio.aliases.length > 0) {
    parts.push(`Aliases:\n${bio.aliases.join(', ')}`)
  }
  if (bio.links && bio.links.length > 0) {
    parts.push(`Links:\n${bio.links.join('\n')}`)
  }
  if (bio.gender) {
    parts.push(`Gender:\n${bio.gender}`)
  }
  if (bio.countryOfBirth) {
    parts.push(`Country of birth:\n${bio.countryOfBirth}`)
  }
  if (bio.ethnicity) {
    parts.push(`Ethnicity:\n${bio.ethnicity}`)
  }
  if (bio.nationality) {
    parts.push(`Nationality:\n${bio.nationality}`)
  }

  const secondBlock: string[] = []
  if (bio.birthday) {
    secondBlock.push(`Birthday:\n${bio.birthday}`)
  }
  if (bio.height) {
    secondBlock.push(`Height:\n${bio.height}`)
  }
  if (bio.weight) {
    secondBlock.push(`Weight:\n${bio.weight}`)
  }
  if (bio.hairColor) {
    secondBlock.push(`Hair color:\n${bio.hairColor}`)
  }
  if (bio.tattoos) {
    secondBlock.push(`Tattoos:\n${bio.tattoos}`)
  }
  if (bio.breastSize) {
    secondBlock.push(`Breast size:\n${bio.breastSize}`)
  }
  if (bio.breastType) {
    secondBlock.push(`Breast type:\n${bio.breastType}`)
  }

  if (parts.length > 0 && secondBlock.length > 0) {
    return `${parts.join('\n')}\n\n${secondBlock.join('\n')}`
  }
  return [...parts, ...secondBlock].join('\n')
}

/**
 * Searches and fetches performer bio in a single call
 */
export async function searchAndFetchPerformerBio(
  nameOrQuery: string,
  timeoutMs = 15000
): Promise<IafdPerformerBio | null> {
  const results = await searchIafd(nameOrQuery, timeoutMs)
  if (!results || results.length === 0) {
    return null
  }
  return fetchPerformerBio(results[0].url, timeoutMs)
}

export interface IafdSyncAllResult {
  success: boolean
  totalModels: number
  scannedCount: number
  updatedCount: number
  skippedCount: number
  failedCount: number
  updatedModels: Array<{ id: string; name: string; slug: string; description?: string }>
  timestamp: string
  error?: string
}

/**
 * Synchronizes metadata for all performers in Supabase with IAFD
 */
export async function syncAllIafdModels(options?: {
  forceAll?: boolean
  supabaseUrl?: string
  supabaseKey?: string
  onProgress?: (msg: string) => void
}): Promise<IafdSyncAllResult> {
  const { createClient: createSupabaseClient } = await import('@supabase/supabase-js')

  const url = options?.supabaseUrl || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key =
    options?.supabaseKey ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    throw new Error('Supabase URL or Key not found in environment')
  }

  const supabase = createSupabaseClient(url, key)
  const forceAll = options?.forceAll ?? false

  const { data: models, error } = await supabase
    .from('models')
    .select('id, name, slug, description')
    .order('name')

  if (error) {
    throw new Error(`Failed to load models: ${error.message}`)
  }

  const totalModels = models?.length || 0
  const updatedModels: Array<{ id: string; name: string; slug: string; description?: string }> = []
  let skippedCount = 0
  let failedCount = 0
  let updatedCount = 0

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

  for (const model of models || []) {
    const desc = model.description || ''
    const hasAliases = /aliases:/i.test(desc)
    const hasHeight = /height:/i.test(desc) && /\d/.test(desc)

    if (!forceAll && hasAliases && hasHeight) {
      skippedCount++
      continue
    }

    try {
      options?.onProgress?.(`Searching IAFD for "${model.name}"...`)
      const results = await searchIafd(model.name)
      if (!results || results.length === 0) {
        failedCount++
        continue
      }

      const top = results[0]
      const bio = await fetchPerformerBio(top.url)
      if (!bio) {
        failedCount++
        continue
      }

      const { error: updateErr } = await supabase
        .from('models')
        .update({
          description: bio.formattedDescription,
          updated_at: new Date().toISOString(),
        })
        .eq('id', model.id)

      if (updateErr) {
        failedCount++
      } else {
        updatedCount++
        updatedModels.push({
          id: model.id,
          name: model.name,
          slug: model.slug,
          description: bio.formattedDescription,
        })
      }

      // Polite pacing delay (1.5s)
      await sleep(1500)
    } catch {
      failedCount++
    }
  }

  return {
    success: true,
    totalModels,
    scannedCount: totalModels,
    updatedCount,
    skippedCount,
    failedCount,
    updatedModels,
    timestamp: new Date().toISOString(),
  }
}

