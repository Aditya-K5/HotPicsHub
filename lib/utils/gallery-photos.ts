export type ExtraImageItem = {
  url: string
  public_id?: string | null
  width?: number | null
  height?: number | null
}

export function normalizeExtraImages(raw: unknown): ExtraImageItem[] {
  if (!Array.isArray(raw)) return []
  const out: ExtraImageItem[] = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const e = entry as Record<string, unknown>
    const url = typeof e.url === 'string' ? e.url.trim() : ''
    if (!url) continue
    out.push({
      url,
      public_id: typeof e.public_id === 'string' ? e.public_id : null,
      width: typeof e.width === 'number' ? e.width : null,
      height: typeof e.height === 'number' ? e.height : null,
    })
  }
  return out
}

export function getGalleryPhotoList(
  primaryUrl: string,
  extra?: ExtraImageItem[] | null,
  primaryWidth?: number | null,
  primaryHeight?: number | null
): ExtraImageItem[] {
  const seen = new Set<string>()
  const list: ExtraImageItem[] = []

  if (primaryUrl) {
    seen.add(primaryUrl)
    list.push({
      url: primaryUrl,
      width: primaryWidth ?? null,
      height: primaryHeight ?? null,
    })
  }

  if (Array.isArray(extra)) {
    for (const item of extra) {
      if (!item?.url || seen.has(item.url)) continue
      seen.add(item.url)
      list.push(item)
    }
  }

  return list
}
