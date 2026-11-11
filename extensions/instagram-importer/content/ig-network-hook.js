/**
 * HotPicsHub IG Sync — MAIN World Network Observer
 * Runs at document_start to passively inspect Instagram GraphQL / v1 API JSON
 * payloads (profile bio/avatar, timeline posts, high-res image_versions2, and
 * carousel slides) without modifying requests or breaking Instagram SPA state.
 */
(() => {
  if (window.__HPH_IG_HOOK_INSTALLED__) return
  window.__HPH_IG_HOOK_INSTALLED__ = true

  const SOURCE_TAG = 'HPH_IG_SYNC_MAIN'

  function pickLargestCandidate(candidates) {
    if (!Array.isArray(candidates) || candidates.length === 0) return null
    let best = null
    let bestArea = -1
    for (const item of candidates) {
      if (!item || typeof item.url !== 'string' || !item.url.startsWith('http')) continue
      const w = Number(item.width || item.config_width || 0)
      const h = Number(item.height || item.config_height || 0)
      const area = w > 0 && h > 0 ? w * h : w
      if (area > bestArea) {
        bestArea = area
        best = { url: item.url, width: w || null, height: h || null }
      }
    }
    return best
  }

  function pickThumbCandidate(candidates, fallbackUrl) {
    if (!Array.isArray(candidates) || candidates.length === 0) return fallbackUrl || ''
    let best = null
    let bestScore = Infinity
    for (const item of candidates) {
      if (!item || typeof item.url !== 'string' || !item.url.startsWith('http')) continue
      const w = Number(item.width || item.config_width || 0)
      if (!w) continue
      // Prefer crisp 480-750px preview thumbnails over huge 1440px or tiny 150px
      const dist = w >= 360 ? Math.abs(w - 640) : 1000 + (360 - w)
      if (dist < bestScore) {
        bestScore = dist
        best = item.url
      }
    }
    return best || fallbackUrl || ''
  }

  function extractCaption(node) {
    if (!node || typeof node !== 'object') return ''
    if (typeof node.caption === 'string') return node.caption
    if (node.caption && typeof node.caption.text === 'string') return node.caption.text
    const edges = node.edge_media_to_caption?.edges
    if (Array.isArray(edges) && edges.length > 0) {
      const text = edges[0]?.node?.text
      if (typeof text === 'string') return text
    }
    return ''
  }

  function normalizeProfile(user) {
    if (!user || typeof user !== 'object') return null
    const username = typeof user.username === 'string' ? user.username.trim().toLowerCase() : ''
    if (!username) return null

    const hasProfileSignals =
      typeof user.biography === 'string' ||
      typeof user.full_name === 'string' ||
      typeof user.profile_pic_url_hd === 'string' ||
      Boolean(user.hd_profile_pic_url_info?.url) ||
      Boolean(user.edge_followed_by)

    if (!hasProfileSignals) return null

    const hdFromVersions = Array.isArray(user.hd_profile_pic_versions)
      ? pickLargestCandidate(user.hd_profile_pic_versions)?.url
      : null

    const avatarUrl =
      user.hd_profile_pic_url_info?.url ||
      hdFromVersions ||
      user.profile_pic_url_hd ||
      user.profile_pic_url ||
      ''

    return {
      username,
      fullName: typeof user.full_name === 'string' ? user.full_name.trim() : '',
      bio: typeof user.biography === 'string' ? user.biography.trim() : '',
      avatarUrl: typeof avatarUrl === 'string' ? avatarUrl : '',
      isVerified: Boolean(user.is_verified),
      followerCount:
        typeof user.follower_count === 'number'
          ? user.follower_count
          : typeof user.edge_followed_by?.count === 'number'
            ? user.edge_followed_by.count
            : null,
      externalUrl:
        typeof user.external_url === 'string'
          ? user.external_url
          : Array.isArray(user.bio_links) && user.bio_links[0]?.url
            ? String(user.bio_links[0].url)
            : '',
    }
  }

  function extractSlidesFromMediaNode(node) {
    const shortcode =
      (typeof node.code === 'string' && node.code) ||
      (typeof node.shortcode === 'string' && node.shortcode) ||
      ''
    if (!shortcode) return []

    const ownerObj = node.user || node.owner || {}
    const ownerUsername =
      typeof ownerObj.username === 'string' ? ownerObj.username.trim().toLowerCase() : ''
    const ownerFullName =
      typeof ownerObj.full_name === 'string' ? ownerObj.full_name.trim() : ''
    const ownerAvatarUrl =
      ownerObj.hd_profile_pic_url_info?.url ||
      ownerObj.profile_pic_url_hd ||
      ownerObj.profile_pic_url ||
      ''

    const caption = extractCaption(node)
    const takenAt = Number(node.taken_at || node.taken_at_timestamp || 0) || null
    const postUrl = `https://www.instagram.com/p/${shortcode}/`

    const carouselChildren = Array.isArray(node.carousel_media)
      ? node.carousel_media
      : Array.isArray(node.edge_sidecar_to_children?.edges)
        ? node.edge_sidecar_to_children.edges.map((e) => e?.node).filter(Boolean)
        : null

    const rawSlides =
      Array.isArray(carouselChildren) && carouselChildren.length > 0
        ? carouselChildren
        : [node]

    const slideCount = rawSlides.length
    const items = []

    for (let i = 0; i < rawSlides.length; i++) {
      const slide = rawSlides[i]
      if (!slide || typeof slide !== 'object') continue

      const isVideo = Boolean(
        slide.media_type === 2 ||
          slide.is_video === true ||
          slide.__typename === 'GraphVideo' ||
          slide.product_type === 'clips'
      )

      const candidates = [
        ...(Array.isArray(slide.image_versions2?.candidates) ? slide.image_versions2.candidates : []),
        ...(Array.isArray(slide.display_resources) ? slide.display_resources : []),
      ]

      if (typeof slide.display_url === 'string' && slide.display_url.startsWith('http')) {
        candidates.push({
          url: slide.display_url,
          width: slide.dimensions?.width || slide.original_width || 0,
          height: slide.dimensions?.height || slide.original_height || 0,
        })
      }

      const best = pickLargestCandidate(candidates)
      if (!best || !best.url) continue

      const thumbUrl = pickThumbCandidate(candidates, best.url)
      const igKey = `ig_${shortcode}_${i}`

      items.push({
        igKey,
        shortcode,
        slideIndex: i,
        slideCount,
        isCarousel: slideCount > 1,
        isVideo,
        imageUrl: best.url,
        thumbUrl,
        width: best.width || Number(slide.original_width || slide.dimensions?.width || 0) || null,
        height: best.height || Number(slide.original_height || slide.dimensions?.height || 0) || null,
        caption,
        takenAt,
        postUrl,
        ownerUsername,
        ownerFullName,
        ownerAvatarUrl,
        alt: typeof slide.accessibility_caption === 'string' ? slide.accessibility_caption : '',
      })
    }

    return items
  }

  function walkJsonPayload(root) {
    const profilesByUsername = new Map()
    const itemsByKey = new Map()
    const stack = [{ value: root, depth: 0 }]

    while (stack.length > 0) {
      const { value, depth } = stack.pop()
      if (!value || typeof value !== 'object' || depth > 20) continue

      if (Array.isArray(value)) {
        for (let i = value.length - 1; i >= 0; i--) {
          const entry = value[i]
          if (entry && typeof entry === 'object') {
            stack.push({ value: entry, depth: depth + 1 })
          }
        }
        continue
      }

      // Check for profile object
      if (typeof value.username === 'string') {
        const profile = normalizeProfile(value)
        if (profile) {
          const prev = profilesByUsername.get(profile.username)
          profilesByUsername.set(profile.username, {
            username: profile.username,
            fullName: profile.fullName || prev?.fullName || '',
            bio: profile.bio || prev?.bio || '',
            avatarUrl: profile.avatarUrl || prev?.avatarUrl || '',
            isVerified: profile.isVerified || Boolean(prev?.isVerified),
            followerCount: profile.followerCount ?? prev?.followerCount ?? null,
            externalUrl: profile.externalUrl || prev?.externalUrl || '',
          })
        }
      }

      // Check for media object (post / carousel / timeline item)
      const hasShortcode =
        (typeof value.code === 'string' && value.code.length >= 4) ||
        (typeof value.shortcode === 'string' && value.shortcode.length >= 4)
      const hasMediaSource = Boolean(
        value.image_versions2?.candidates ||
          value.display_url ||
          value.carousel_media ||
          value.edge_sidecar_to_children
      )

      if (hasShortcode && hasMediaSource) {
        const slides = extractSlidesFromMediaNode(value)
        for (const item of slides) {
          const prev = itemsByKey.get(item.igKey)
          if (
            !prev ||
            ((item.width || 0) * (item.height || 0) > (prev.width || 0) * (prev.height || 0)) ||
            (!prev.caption && item.caption) ||
            (!prev.ownerUsername && item.ownerUsername)
          ) {
            itemsByKey.set(item.igKey, {
              ...prev,
              ...item,
              caption: item.caption || prev?.caption || '',
              ownerUsername: item.ownerUsername || prev?.ownerUsername || '',
              ownerFullName: item.ownerFullName || prev?.ownerFullName || '',
              ownerAvatarUrl: item.ownerAvatarUrl || prev?.ownerAvatarUrl || '',
            })
          }
        }
      }

      const keys = Object.keys(value)
      for (let i = 0; i < keys.length; i++) {
        const child = value[keys[i]]
        if (child && typeof child === 'object') {
          stack.push({ value: child, depth: depth + 1 })
        }
      }
    }

    return {
      profiles: Array.from(profilesByUsername.values()),
      items: Array.from(itemsByKey.values()),
    }
  }

  function inspectAndEmitText(rawText) {
    if (!rawText || typeof rawText !== 'string') return
    if (
      !rawText.includes('image_versions2') &&
      !rawText.includes('display_url') &&
      !rawText.includes('biography') &&
      !rawText.includes('profile_pic_url')
    ) {
      return
    }

    let trimmed = rawText.trim()
    if (trimmed.startsWith('for (;;);')) {
      trimmed = trimmed.slice(9).trim()
    }

    const candidates = []
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        candidates.push(JSON.parse(trimmed))
      } catch {
        // Polaris Relay responses can be newline-delimited JSON chunks
        const lines = trimmed.split('\n')
        for (const line of lines) {
          const cleanLine = line.trim()
          if (!cleanLine || (!cleanLine.startsWith('{') && !cleanLine.startsWith('['))) continue
          try {
            candidates.push(JSON.parse(cleanLine))
          } catch {
            // Ignore partial chunk
          }
        }
      }
    }

    if (candidates.length === 0) return

    const allProfiles = []
    const allItems = []
    for (const parsed of candidates) {
      const extracted = walkJsonPayload(parsed)
      if (extracted.profiles.length > 0) allProfiles.push(...extracted.profiles)
      if (extracted.items.length > 0) allItems.push(...extracted.items)
    }

    if (allProfiles.length > 0 || allItems.length > 0) {
      window.postMessage(
        {
          source: SOURCE_TAG,
          type: 'IG_PAYLOAD',
          pageUrl: window.location.href,
          profiles: allProfiles,
          items: allItems,
        },
        window.location.origin
      )
    }
  }

  // Wrap fetch non-invasively
  const originalFetch = window.fetch
  if (typeof originalFetch === 'function') {
    window.fetch = async function (...args) {
      const response = await originalFetch.apply(this, args)
      try {
        const url =
          typeof args[0] === 'string'
            ? args[0]
            : args[0] instanceof Request
              ? args[0].url
              : ''
        if (
          url &&
          (url.includes('/graphql') || url.includes('/api/v1/')) &&
          response &&
          response.ok
        ) {
          const clone = response.clone()
          clone
            .text()
            .then((text) => inspectAndEmitText(text))
            .catch(() => {})
        }
      } catch {
        // Never interfere with Instagram's fetch pipeline
      }
      return response
    }
  }

  // Wrap XMLHttpRequest non-invasively
  const originalXhrOpen = XMLHttpRequest.prototype.open
  const originalXhrSend = XMLHttpRequest.prototype.send

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    try {
      this.__hphUrl = typeof url === 'string' ? url : String(url || '')
    } catch {
      this.__hphUrl = ''
    }
    return originalXhrOpen.call(this, method, url, ...rest)
  }

  XMLHttpRequest.prototype.send = function (...args) {
    try {
      const targetUrl = this.__hphUrl || ''
      if (targetUrl.includes('/graphql') || targetUrl.includes('/api/v1/')) {
        this.addEventListener('load', () => {
          try {
            if (typeof this.responseText === 'string') {
              inspectAndEmitText(this.responseText)
            }
          } catch {
            // Non-blocking
          }
        })
      }
    } catch {
      // Non-blocking
    }
    return originalXhrSend.apply(this, args)
  }
})()
