/**
 * HotPicsHub IG Sync — ISOLATED Content Script
 * Combines MAIN-world API captures, SSR hydration JSON, authenticated IG profile
 * info fallback, DOM srcset fallback, direct in-page multi-select checkboxes,
 * Shift+Click range select, and collapsible floating batch selection dock.
 */
(() => {
  if (window.__HPH_IG_CONTENT_LOADED__) return
  window.__HPH_IG_CONTENT_LOADED__ = true

  const SOURCE_MAIN = 'HPH_IG_SYNC_MAIN'
  const SVG_NS = 'http://www.w3.org/2000/svg'
  const IG_APP_ID = '936619743392459'
  const RESERVED_ROUTES = new Set([
    'p',
    'reel',
    'reels',
    'stories',
    'explore',
    'tv',
    'direct',
    'accounts',
    'about',
    'developer',
    'legal',
    'privacy',
    'terms',
  ])
  const DOCK_HIDDEN_ROUTES = new Set([
    'direct',
    'accounts',
    'about',
    'developer',
    'legal',
    'privacy',
    'terms',
  ])

  const state = {
    lastHref: window.location.href,
    collectionContextKey: '',
    profiles: new Map(), // username -> profile object
    items: new Map(), // igKey -> photo item object
    importedKeys: new Set(),
    selectedKeys: new Set(),
    processedAutoSelectKeys: new Set(),
    initialBootstrapLoaded: false,
    selectionInitialized: false,
    includeVideoCovers: false,
    autoSelectOnScan: false,
    matchedEntitiesByUsername: new Map(),
    lastSelectedShortcode: null,
    autoScrollRunning: false,
    autoScrollTimer: null,
    rafPending: false,
    apiFetchAttemptedFor: new Set(),
    toastTimer: null,
    barCollapsed: false,
    quickImporting: false,
    quickImportProgressText: '',
  }

  function safeRuntimeSend(message) {
    try {
      return chrome.runtime.sendMessage(message).catch(() => null)
    } catch {
      return Promise.resolve(null)
    }
  }

  function getCookie(name) {
    try {
      const parts = document.cookie.split(';')
      for (const part of parts) {
        const idx = part.indexOf('=')
        if (idx === -1) continue
        if (part.slice(0, idx).trim() === name) {
          return decodeURIComponent(part.slice(idx + 1).trim())
        }
      }
    } catch {
      // Ignore cookie parse issues
    }
    return ''
  }

  function parseRouteContext() {
    const pathname = window.location.pathname || '/'
    const segments = pathname.split('/').filter(Boolean)
    const first = (segments[0] || '').toLowerCase()

    if (first === 'p' || first === 'reel' || first === 'reels' || first === 'tv') {
      return {
        pageType: first === 'p' ? 'post' : 'reel',
        shortcode: segments[1] || '',
        username: '',
        firstSegment: first,
      }
    }
    if (segments.length >= 2 && segments[1].toLowerCase() === 'saved') {
      return { pageType: 'saved', shortcode: '', username: '', firstSegment: first }
    }
    if (!first || RESERVED_ROUTES.has(first)) {
      return { pageType: 'feed', shortcode: '', username: '', firstSegment: first }
    }
    return { pageType: 'profile', shortcode: '', username: first, firstSegment: first }
  }

  function getCollectionContextKey(route) {
    if (route.pageType === 'profile' && route.username) return `profile:${route.username}`
    if (route.pageType === 'saved') return `saved:${route.firstSegment || 'me'}`
    if (route.pageType === 'post' || route.pageType === 'reel') {
      // Keep active profile/feed context alive when opening a post modal on top of it
      if (state.collectionContextKey && !state.collectionContextKey.startsWith('media:')) {
        return state.collectionContextKey
      }
      return `media:${route.shortcode}`
    }
    return `feed:${route.firstSegment || 'home'}`
  }

  function checkRouteTransition() {
    const route = parseRouteContext()
    const nextKey = getCollectionContextKey(route)
    if (!state.collectionContextKey) {
      state.collectionContextKey = nextKey
      return false
    }
    if (state.collectionContextKey !== nextKey) {
      state.collectionContextKey = nextKey
      state.items.clear()
      state.selectedKeys.clear()
      state.processedAutoSelectKeys.clear()
      state.lastSelectedShortcode = null
      state.selectionInitialized = true
      stopAutoScroll()
      syncSelectionToBackground()
      return true
    }
    return false
  }

  function showPageToast(text, tone = 'info') {
    let el = document.querySelector('.hph-ig-toast')
    if (!el) {
      el = document.createElement('div')
      el.className = 'hph-ig-toast'
      el.setAttribute('role', 'status')
      el.setAttribute('aria-live', 'polite')
      document.documentElement.appendChild(el)
    }
    el.textContent = text
    el.dataset.tone = tone
    el.dataset.visible = 'true'

    if (state.toastTimer) clearTimeout(state.toastTimer)
    state.toastTimer = setTimeout(() => {
      el.dataset.visible = 'false'
    }, 3200)
  }

  function syncSelectionToBackground() {
    safeRuntimeSend({
      type: 'SET_TAB_SELECTION',
      source: 'content',
      pageUrl: window.location.href,
      selectedKeys: Array.from(state.selectedKeys),
    })
  }

  function mergeProfile(profile) {
    if (!profile || !profile.username) return
    const key = String(profile.username).trim().toLowerCase()
    if (!key) return
    const prev = state.profiles.get(key)
    state.profiles.set(key, {
      username: key,
      fullName: profile.fullName || prev?.fullName || '',
      bio: profile.bio || prev?.bio || '',
      avatarUrl: profile.avatarUrl || prev?.avatarUrl || '',
      isVerified: Boolean(profile.isVerified || prev?.isVerified),
      followerCount: profile.followerCount ?? prev?.followerCount ?? null,
      externalUrl: profile.externalUrl || prev?.externalUrl || '',
    })
  }

  function mergeItems(items, contextUsername) {
    let addedOrUpdated = false
    for (const raw of items || []) {
      if (!raw || !raw.igKey || !raw.imageUrl) continue
      const prev = state.items.get(raw.igKey)
      const bestWidth = raw.width || prev?.width || null
      const bestHeight = raw.height || prev?.height || null
      const shouldTakeUrl =
        !prev ||
        (raw.width || 0) * (raw.height || 0) >= (prev.width || 0) * (prev.height || 0)

      state.items.set(raw.igKey, {
        ...prev,
        ...raw,
        imageUrl: shouldTakeUrl ? raw.imageUrl : prev.imageUrl,
        thumbUrl: raw.thumbUrl || prev?.thumbUrl || raw.imageUrl,
        width: bestWidth,
        height: bestHeight,
        caption: raw.caption || prev?.caption || '',
        ownerUsername: raw.ownerUsername || prev?.ownerUsername || contextUsername || '',
        ownerFullName: raw.ownerFullName || prev?.ownerFullName || '',
        ownerAvatarUrl: raw.ownerAvatarUrl || prev?.ownerAvatarUrl || '',
      })
      addedOrUpdated = true
    }
    if (addedOrUpdated) {
      applyAutoSelectForNewItems()
    }
    return addedOrUpdated
  }

  // --- Shared lightweight extractor for SSR <script type="application/json"> ---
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

  function extractFromJsonTree(root, contextUsername = '') {
    const profiles = []
    const items = []
    const stack = [{ value: root, depth: 0 }]

    while (stack.length > 0) {
      const { value, depth } = stack.pop()
      if (!value || typeof value !== 'object' || depth > 20) continue

      if (Array.isArray(value)) {
        for (let i = value.length - 1; i >= 0; i--) {
          if (value[i] && typeof value[i] === 'object') {
            stack.push({ value: value[i], depth: depth + 1 })
          }
        }
        continue
      }

      if (
        typeof value.username === 'string' &&
        (typeof value.biography === 'string' ||
          typeof value.full_name === 'string' ||
          typeof value.profile_pic_url_hd === 'string' ||
          Boolean(value.hd_profile_pic_url_info?.url))
      ) {
        profiles.push({
          username: value.username.toLowerCase(),
          fullName: typeof value.full_name === 'string' ? value.full_name.trim() : '',
          bio: typeof value.biography === 'string' ? value.biography.trim() : '',
          avatarUrl:
            value.hd_profile_pic_url_info?.url ||
            value.profile_pic_url_hd ||
            value.profile_pic_url ||
            '',
          isVerified: Boolean(value.is_verified),
          followerCount:
            typeof value.follower_count === 'number'
              ? value.follower_count
              : value.edge_followed_by?.count ?? null,
        })
      }

      const shortcode = value.code || value.shortcode
      if (
        typeof shortcode === 'string' &&
        shortcode.length >= 4 &&
        (value.image_versions2?.candidates ||
          value.display_url ||
          value.carousel_media ||
          value.edge_sidecar_to_children)
      ) {
        const caption =
          typeof value.caption === 'string'
            ? value.caption
            : value.caption?.text ||
              value.edge_media_to_caption?.edges?.[0]?.node?.text ||
              ''
        const ownerObj = value.user || value.owner || {}
        const children = Array.isArray(value.carousel_media)
          ? value.carousel_media
          : Array.isArray(value.edge_sidecar_to_children?.edges)
            ? value.edge_sidecar_to_children.edges.map((e) => e?.node).filter(Boolean)
            : [value]

        for (let i = 0; i < children.length; i++) {
          const slide = children[i]
          if (!slide || typeof slide !== 'object') continue
          const isVideo = Boolean(
            slide.media_type === 2 ||
              slide.is_video === true ||
              slide.__typename === 'GraphVideo' ||
              slide.product_type === 'clips'
          )
          const candidates = [
            ...(Array.isArray(slide.image_versions2?.candidates)
              ? slide.image_versions2.candidates
              : []),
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
          if (!best) continue

          items.push({
            igKey: `ig_${shortcode}_${i}`,
            shortcode,
            slideIndex: i,
            slideCount: children.length,
            isCarousel: children.length > 1,
            isVideo,
            imageUrl: best.url,
            thumbUrl: best.url,
            width: best.width,
            height: best.height,
            caption,
            takenAt: Number(value.taken_at || value.taken_at_timestamp || 0) || null,
            postUrl: `https://www.instagram.com/p/${shortcode}/`,
            ownerUsername:
              (typeof ownerObj.username === 'string' && ownerObj.username.toLowerCase()) ||
              contextUsername,
            ownerFullName:
              typeof ownerObj.full_name === 'string' ? ownerObj.full_name.trim() : '',
            ownerAvatarUrl:
              ownerObj.hd_profile_pic_url_info?.url ||
              ownerObj.profile_pic_url_hd ||
              ownerObj.profile_pic_url ||
              '',
            alt: typeof slide.accessibility_caption === 'string' ? slide.accessibility_caption : '',
          })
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

    return { profiles, items }
  }

  function scanHydrationScripts() {
    const route = parseRouteContext()
    const scripts = document.querySelectorAll('script[type="application/json"]')
    let foundAnything = false

    for (const script of scripts) {
      const text = script.textContent || ''
      if (
        !text ||
        (!text.includes('image_versions2') &&
          !text.includes('display_url') &&
          !text.includes('biography'))
      ) {
        continue
      }
      try {
        const json = JSON.parse(text)
        const { profiles, items } = extractFromJsonTree(json, route.username)
        for (const p of profiles) mergeProfile(p)
        if (mergeItems(items, route.username)) foundAnything = true
      } catch {
        // Ignore unparseable script blocks
      }
    }

    return foundAnything
  }

  function parseLargestFromSrcset(imgEl) {
    const srcset = imgEl.getAttribute('srcset') || ''
    let bestUrl = imgEl.currentSrc || imgEl.src || ''
    let bestWidth = 0

    if (srcset) {
      for (const part of srcset.split(',')) {
        const tokens = part.trim().split(/\s+/)
        const candidateUrl = tokens[0]
        const descriptor = tokens[1] || ''
        if (!candidateUrl || !candidateUrl.startsWith('http')) continue
        const w = descriptor.endsWith('w') ? parseInt(descriptor, 10) : 0
        if (w > bestWidth) {
          bestWidth = w
          bestUrl = candidateUrl
        }
      }
    }

    if (!bestUrl || !bestUrl.startsWith('http') || bestUrl.startsWith('data:')) {
      return null
    }
    return {
      url: bestUrl,
      width: bestWidth || imgEl.naturalWidth || null,
      height: imgEl.naturalHeight || null,
    }
  }

  function scrapeProfileFromDom(route) {
    if (!route.username) return null
    const header = document.querySelector('main header') || document.querySelector('header')
    if (!header) return null

    const headerImgs = header.querySelectorAll('img')
    let avatarUrl = ''
    for (const img of headerImgs) {
      const alt = (img.getAttribute('alt') || '').toLowerCase()
      const src = img.currentSrc || img.src || ''
      if (src.startsWith('http') && (alt.includes('profile picture') || img.width >= 72)) {
        avatarUrl = src
        break
      }
    }

    let fullName = ''
    const titleMatch = (document.title || '').match(/^([^(@]+)\(@[^)]+\)/)
    if (titleMatch && titleMatch[1]) {
      fullName = titleMatch[1].trim()
    }
    if (!fullName) {
      const heading = header.querySelector('h1, h2')
      const candidate = heading?.textContent?.trim() || ''
      if (candidate && candidate.toLowerCase() !== route.username) {
        fullName = candidate
      }
    }

    let bio = ''
    const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute('content') || ''
    const bioSpan = header.querySelector('section ul + div span, h1 + div, span._ap3a')
    if (bioSpan?.textContent && bioSpan.textContent.trim().length > 2) {
      bio = bioSpan.textContent.trim()
    } else if (metaDesc.includes('Posts -')) {
      const parts = metaDesc.split(':')
      if (parts.length > 1) {
        bio = parts.slice(1).join(':').trim().replace(/^["']|["']$/g, '')
      }
    }

    return {
      username: route.username,
      fullName,
      bio,
      avatarUrl,
      isVerified: Boolean(header.querySelector('svg[aria-label="Verified"]')),
      followerCount: null,
    }
  }

  function scrapeMediaTilesFromDom(route) {
    const collected = []
    const anchors = document.querySelectorAll(
      'main a[href*="/p/"], main a[href*="/reel/"], div[role="dialog"] img[srcset], main article img[srcset]'
    )

    for (const node of anchors) {
      if (node.tagName === 'IMG') {
        const modal = node.closest('div[role="dialog"]') || node.closest('article') || node.closest('main')
        const linkInModal = modal?.querySelector('a[href*="/p/"], a[href*="/reel/"], time')?.closest('a')
        const match = (linkInModal?.getAttribute('href') || window.location.pathname).match(
          /\/(p|reel|reels)\/([A-Za-z0-9_-]+)/
        )
        const shortcode = match?.[2] || route.shortcode
        if (!shortcode) continue
        const best = parseLargestFromSrcset(node)
        if (!best) continue
        if ((node.getAttribute('alt') || '').toLowerCase().includes('profile picture')) continue
        const igKey = `ig_${shortcode}_0`
        if (!state.items.has(igKey)) {
          collected.push({
            igKey,
            shortcode,
            slideIndex: 0,
            slideCount: 1,
            isCarousel: false,
            isVideo: match?.[1] ? match[1] !== 'p' : false,
            imageUrl: best.url,
            thumbUrl: best.url,
            width: best.width,
            height: best.height,
            caption: '',
            postUrl: `https://www.instagram.com/p/${shortcode}/`,
            ownerUsername: route.username,
            ownerFullName: '',
            alt: node.getAttribute('alt') || '',
          })
        }
        continue
      }

      const href = node.getAttribute('href') || ''
      const match = href.match(/\/(p|reel|reels)\/([A-Za-z0-9_-]+)/)
      if (!match) continue
      const isReelRoute = match[1] !== 'p'
      const shortcode = match[2]
      const img = node.querySelector('img')
      if (!img) continue
      const best = parseLargestFromSrcset(img)
      if (!best) continue

      const isCarouselIcon = Boolean(
        node.querySelector('svg[aria-label="Carousel"], svg[aria-label*="Carousel"]')
      )
      const isVideoIcon =
        isReelRoute ||
        Boolean(node.querySelector('svg[aria-label="Video"], svg[aria-label="Reel"], svg[aria-label="Clip"]'))

      const igKey = `ig_${shortcode}_0`
      const existing = state.items.get(igKey)
      if (!existing) {
        collected.push({
          igKey,
          shortcode,
          slideIndex: 0,
          slideCount: 1,
          isCarousel: isCarouselIcon,
          isVideo: isVideoIcon,
          imageUrl: best.url,
          thumbUrl: best.url,
          width: best.width,
          height: best.height,
          caption: '',
          postUrl: `https://www.instagram.com/${match[1]}/${shortcode}/`,
          ownerUsername: route.username,
          ownerFullName: '',
          alt: img.getAttribute('alt') || '',
        })
      }
    }

    if (collected.length > 0) {
      mergeItems(collected, route.username)
    }
  }

  async function fetchActiveProfileInfo(username) {
    if (!username || state.apiFetchAttemptedFor.has(username)) return
    state.apiFetchAttemptedFor.add(username)
    try {
      const csrf = getCookie('csrftoken')
      const res = await fetch(
        `/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`,
        {
          credentials: 'include',
          headers: {
            'X-IG-App-ID': IG_APP_ID,
            ...(csrf ? { 'X-CSRFToken': csrf } : {}),
            'X-Requested-With': 'XMLHttpRequest',
          },
        }
      )
      if (!res.ok) return
      const json = await res.json()
      const { profiles, items } = extractFromJsonTree(json, username)
      for (const p of profiles) mergeProfile(p)
      mergeItems(items, username)
      pushSnapshotToBackground()
      scheduleDecorations()
    } catch {
      // Silently rely on passive captures + DOM scraper
    }
  }

  function getActiveRouteItems(route = parseRouteContext()) {
    let itemsList = Array.from(state.items.values())
    if (route.pageType === 'profile' && route.username) {
      const own = itemsList.filter(
        (it) => !it.ownerUsername || it.ownerUsername === route.username
      )
      if (own.length > 0) itemsList = own
    } else if (route.pageType === 'post' && route.shortcode) {
      const postOnly = itemsList.filter((it) => it.shortcode === route.shortcode)
      if (postOnly.length > 0) itemsList = postOnly
    }

    itemsList.sort((a, b) => {
      const timeDiff = (b.takenAt || 0) - (a.takenAt || 0)
      if (timeDiff !== 0) return timeDiff
      if (a.shortcode === b.shortcode) return (a.slideIndex || 0) - (b.slideIndex || 0)
      return 0
    })

    return itemsList
  }

  function getSelectableRouteItems(route = parseRouteContext()) {
    return getActiveRouteItems(route).filter((it) => state.includeVideoCovers || !it.isVideo)
  }

  function buildCurrentSnapshot() {
    const route = parseRouteContext()

    if (route.username) {
      const domProfile = scrapeProfileFromDom(route)
      if (domProfile) mergeProfile(domProfile)
    }
    scrapeMediaTilesFromDom(route)

    let activeProfile = route.username ? state.profiles.get(route.username) || null : null
    if (!activeProfile && state.profiles.size === 1) {
      activeProfile = Array.from(state.profiles.values())[0]
    }
    if (!activeProfile && route.shortcode) {
      const matchItem = Array.from(state.items.values()).find(
        (it) => it.shortcode === route.shortcode && it.ownerUsername
      )
      if (matchItem) {
        activeProfile =
          state.profiles.get(matchItem.ownerUsername) || {
            username: matchItem.ownerUsername,
            fullName: matchItem.ownerFullName || '',
            bio: '',
            avatarUrl: matchItem.ownerAvatarUrl || '',
            isVerified: false,
            followerCount: null,
          }
      }
    }

    return {
      pageUrl: window.location.href,
      pageType: route.pageType,
      routeUsername: route.username,
      routeShortcode: route.shortcode,
      profile: activeProfile,
      items: getActiveRouteItems(route),
      autoScrollRunning: state.autoScrollRunning,
    }
  }

  function pushSnapshotToBackground() {
    const snapshot = buildCurrentSnapshot()
    safeRuntimeSend({
      type: 'IG_TAB_STATE_UPDATE',
      snapshot,
    })
  }

  function applyAutoSelectForNewItems() {
    if (!state.initialBootstrapLoaded || !state.autoSelectOnScan) return false
    let changed = false
    for (const item of getActiveRouteItems()) {
      if (state.processedAutoSelectKeys.has(item.igKey)) continue
      state.processedAutoSelectKeys.add(item.igKey)
      if (item.isVideo && !state.includeVideoCovers) continue
      if (state.importedKeys.has(item.igKey)) continue
      if (!state.selectedKeys.has(item.igKey)) {
        state.selectedKeys.add(item.igKey)
        changed = true
      }
    }
    if (changed) {
      syncSelectionToBackground()
      scheduleDecorations()
    }
    return changed
  }

  // --- Per-Shortcode Selection & Quick Import Helpers ---
  function getItemsByShortcode(shortcode) {
    const list = []
    for (const item of state.items.values()) {
      if (item.shortcode === shortcode) list.push(item)
    }
    list.sort((a, b) => (a.slideIndex || 0) - (b.slideIndex || 0))
    return list
  }

  function getSelectableKeysForShortcode(shortcode) {
    let slides = getItemsByShortcode(shortcode)
    if (slides.length === 0) {
      scrapeMediaTilesFromDom(parseRouteContext())
      slides = getItemsByShortcode(shortcode)
    }
    if (slides.length === 0) {
      return { keys: [`ig_${shortcode}_0`], blockedByVideo: false }
    }
    const filtered = state.includeVideoCovers ? slides : slides.filter((s) => !s.isVideo)
    if (filtered.length === 0) {
      return { keys: [], blockedByVideo: true }
    }
    return { keys: filtered.map((s) => s.igKey), blockedByVideo: false }
  }

  function getShortcodeSelectionState(shortcode) {
    const { keys } = getSelectableKeysForShortcodeNoScrape(shortcode)
    let selectedCount = 0
    for (const k of keys) {
      if (state.selectedKeys.has(k)) selectedCount += 1
    }
    return {
      totalSelectable: keys.length,
      selectedCount,
      allSelected: keys.length > 0 && selectedCount === keys.length,
      anySelected: selectedCount > 0,
    }
  }

  function getSelectableKeysForShortcodeNoScrape(shortcode) {
    const slides = getItemsByShortcode(shortcode)
    if (slides.length === 0) {
      return { keys: [`ig_${shortcode}_0`], blockedByVideo: false }
    }
    const filtered = state.includeVideoCovers ? slides : slides.filter((s) => !s.isVideo)
    return { keys: filtered.map((s) => s.igKey), blockedByVideo: filtered.length === 0 }
  }

  function isShortcodeSynced(shortcode) {
    const slides = getItemsByShortcode(shortcode)
    if (slides.length === 0) {
      return state.importedKeys.has(`ig_${shortcode}_0`)
    }
    const eligible = state.includeVideoCovers ? slides : slides.filter((s) => !s.isVideo)
    if (eligible.length === 0) return false
    return eligible.every((s) => state.importedKeys.has(s.igKey))
  }

  function setShortcodeSelected(shortcode, shouldSelect) {
    const { keys, blockedByVideo } = getSelectableKeysForShortcode(shortcode)
    if (blockedByVideo) return { changed: false, blockedByVideo: true, keyCount: 0 }
    let changed = false
    for (const k of keys) {
      if (shouldSelect) {
        if (!state.selectedKeys.has(k)) {
          state.selectedKeys.add(k)
          changed = true
        }
      } else if (state.selectedKeys.delete(k)) {
        changed = true
      }
    }
    return { changed, blockedByVideo: false, keyCount: keys.length }
  }

  function collectOrderedGridShortcodes() {
    const seen = new Set()
    const ordered = []
    const anchors = document.querySelectorAll('main a[href*="/p/"], main a[href*="/reel/"]')
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || ''
      const match = href.match(/\/(p|reel|reels)\/([A-Za-z0-9_-]+)/)
      if (!match) continue
      if (match[1] !== 'p' && !state.includeVideoCovers) continue
      const sc = match[2]
      if (!seen.has(sc)) {
        seen.add(sc)
        ordered.push(sc)
      }
    }
    return ordered
  }

  function toggleShortcodeSelection(shortcode, shiftKey = false) {
    if (!shortcode) return
    const { keys, blockedByVideo } = getSelectableKeysForShortcode(shortcode)
    if (blockedByVideo) {
      showPageToast(
        "Video/Reel post skipped. Enable 'Include Reel/Video covers' in Side Panel to select it.",
        'info'
      )
      return
    }

    const currentlyAllSelected = keys.length > 0 && keys.every((k) => state.selectedKeys.has(k))
    const targetSelected = !currentlyAllSelected

    if (shiftKey && state.lastSelectedShortcode && state.lastSelectedShortcode !== shortcode) {
      const ordered = collectOrderedGridShortcodes()
      const idxA = ordered.indexOf(state.lastSelectedShortcode)
      const idxB = ordered.indexOf(shortcode)
      if (idxA !== -1 && idxB !== -1) {
        const start = Math.min(idxA, idxB)
        const end = Math.max(idxA, idxB)
        let affectedPosts = 0
        for (let i = start; i <= end; i += 1) {
          const res = setShortcodeSelected(ordered[i], targetSelected)
          if (!res.blockedByVideo) affectedPosts += 1
        }
        state.lastSelectedShortcode = shortcode
        pushSnapshotToBackground()
        syncSelectionToBackground()
        scheduleDecorations()
        showPageToast(
          targetSelected
            ? `Range selected: ${affectedPosts} posts (${state.selectedKeys.size} total photos)`
            : `Range deselected (${state.selectedKeys.size} remaining)`,
          'info'
        )
        return
      }
    }

    setShortcodeSelected(shortcode, targetSelected)
    state.lastSelectedShortcode = shortcode
    pushSnapshotToBackground()
    syncSelectionToBackground()
    scheduleDecorations()
  }

  function selectAllOnPage() {
    const route = parseRouteContext()
    scrapeMediaTilesFromDom(route)
    const items = getSelectableRouteItems(route)
    let added = 0
    for (const item of items) {
      if (!state.selectedKeys.has(item.igKey)) {
        state.selectedKeys.add(item.igKey)
        added += 1
      }
    }
    pushSnapshotToBackground()
    syncSelectionToBackground()
    scheduleDecorations()
    showPageToast(
      items.length === 0
        ? 'No photos captured on this view yet.'
        : `Selected all ${items.length} photos (${added > 0 ? `+${added} new` : 'already selected'})`,
      'info'
    )
  }

  function selectNewOnPage() {
    const route = parseRouteContext()
    scrapeMediaTilesFromDom(route)
    const items = getSelectableRouteItems(route)
    let count = 0
    for (const item of items) {
      if (!state.importedKeys.has(item.igKey)) {
        state.selectedKeys.add(item.igKey)
        count += 1
      }
    }
    pushSnapshotToBackground()
    syncSelectionToBackground()
    scheduleDecorations()
    showPageToast(`Selected ${count} unsynced photo${count === 1 ? '' : 's'}`, 'info')
  }

  function invertSelectionOnPage() {
    const route = parseRouteContext()
    scrapeMediaTilesFromDom(route)
    const items = getSelectableRouteItems(route)
    for (const item of items) {
      if (state.selectedKeys.has(item.igKey)) {
        state.selectedKeys.delete(item.igKey)
      } else {
        state.selectedKeys.add(item.igKey)
      }
    }
    pushSnapshotToBackground()
    syncSelectionToBackground()
    scheduleDecorations()
    showPageToast(`Inverted selection (${state.selectedKeys.size} selected)`, 'info')
  }

  function clearSelectionOnPage() {
    state.selectedKeys.clear()
    state.lastSelectedShortcode = null
    syncSelectionToBackground()
    scheduleDecorations()
    showPageToast('Selection cleared', 'info')
  }

  async function toggleAutoSelectSetting() {
    const nextVal = !state.autoSelectOnScan
    state.autoSelectOnScan = nextVal
    const resp = await safeRuntimeSend({
      type: 'SAVE_SETTINGS',
      settings: { autoSelectOnScan: nextVal },
    })
    if (resp?.ok && resp.settings) {
      state.autoSelectOnScan = Boolean(resp.settings.autoSelectOnScan)
    }
    if (state.autoSelectOnScan) {
      for (const item of getActiveRouteItems()) {
        state.processedAutoSelectKeys.add(item.igKey)
      }
    }
    renderFloatingBar()
    showPageToast(
      state.autoSelectOnScan
        ? 'Auto-Select enabled for newly scanned/scrolled photos'
        : 'Auto-Select paused',
      'info'
    )
  }

  async function importSelectedFromPage() {
    if (state.quickImporting) return
    const route = parseRouteContext()
    scrapeMediaTilesFromDom(route)

    const selectedItems = []
    for (const key of state.selectedKeys) {
      const item = state.items.get(key)
      if (!item) continue
      if (item.isVideo && !state.includeVideoCovers) continue
      selectedItems.push(item)
    }

    if (selectedItems.length === 0) {
      showPageToast('Select one or more photos first (use checkboxes or click All).', 'info')
      return
    }

    state.quickImporting = true
    state.quickImportProgressText = `Syncing 0/${selectedItems.length}...`
    renderFloatingBar()

    const snapshot = buildCurrentSnapshot()
    const resp = await safeRuntimeSend({
      type: 'QUICK_IMPORT_ITEMS',
      items: selectedItems,
      profile: snapshot.profile,
    })

    state.quickImporting = false
    state.quickImportProgressText = ''

    if (resp && resp.ok) {
      for (const k of resp.importedKeys || []) {
        state.importedKeys.add(k)
        state.selectedKeys.delete(k)
      }
      const uploaded = resp.uploadedCount || 0
      const dupes = resp.duplicateCount || 0
      const failed = resp.failedCount || 0
      showPageToast(
        `Synced: ${uploaded} uploaded${dupes ? `, ${dupes} already synced` : ''}${failed ? `, ${failed} failed` : ''}`,
        failed > 0 && uploaded === 0 ? 'error' : 'success'
      )
    } else {
      showPageToast(resp?.error || 'Sign in to localhost or open Side Panel to sync.', 'error')
    }

    scheduleDecorations()
  }

  async function handleQuickImportShortcode(shortcode, badgeEl) {
    if (!shortcode) return
    badgeEl.dataset.state = 'importing'
    badgeEl.textContent = 'Syncing...'

    scrapeMediaTilesFromDom(parseRouteContext())
    const slides = getItemsByShortcode(shortcode).filter(
      (s) => state.includeVideoCovers || !s.isVideo
    )
    const snapshot = buildCurrentSnapshot()

    const resp = await safeRuntimeSend({
      type: 'QUICK_IMPORT_ITEMS',
      shortcode,
      items: slides,
      profile: snapshot.profile,
    })

    if (resp && resp.ok) {
      for (const k of resp.importedKeys || []) {
        state.importedKeys.add(k)
        state.selectedKeys.delete(k)
      }
      badgeEl.dataset.state = 'synced'
      badgeEl.textContent = '✓ Synced'
      showPageToast(
        resp.duplicateCount > 0 && resp.uploadedCount === 0
          ? `Already synced on localhost (${resp.duplicateCount})`
          : `Imported ${resp.uploadedCount || 1} photo${(resp.uploadedCount || 1) > 1 ? 's' : ''} to HotPicsHub`,
        'success'
      )
      scheduleDecorations()
    } else {
      delete badgeEl.dataset.state
      badgeEl.textContent = slides.length > 1 ? `Import (${slides.length})` : 'Import'
      showPageToast(resp?.error || 'Sign in to localhost or open Side Panel to sync.', 'error')
    }
  }

  // --- SVG & DOM Helpers (no innerHTML) ---
  function createCheckSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg')
    svg.setAttribute('viewBox', '0 0 16 16')
    svg.setAttribute('width', '13')
    svg.setAttribute('height', '13')
    svg.setAttribute('fill', 'none')
    svg.setAttribute('stroke', 'currentColor')
    svg.setAttribute('stroke-width', '2.4')
    svg.setAttribute('stroke-linecap', 'round')
    svg.setAttribute('stroke-linejoin', 'round')
    svg.setAttribute('aria-hidden', 'true')

    const polyline = document.createElementNS(SVG_NS, 'polyline')
    polyline.setAttribute('points', '3.5 8.5 6.5 11.5 12.5 4.5')
    svg.appendChild(polyline)
    return svg
  }

  function createEmptySquareSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg')
    svg.setAttribute('viewBox', '0 0 16 16')
    svg.setAttribute('width', '13')
    svg.setAttribute('height', '13')
    svg.setAttribute('fill', 'none')
    svg.setAttribute('stroke', 'currentColor')
    svg.setAttribute('stroke-width', '1.8')
    svg.setAttribute('aria-hidden', 'true')

    const rect = document.createElementNS(SVG_NS, 'rect')
    rect.setAttribute('x', '2.5')
    rect.setAttribute('y', '2.5')
    rect.setAttribute('width', '11')
    rect.setAttribute('height', '11')
    rect.setAttribute('rx', '2.5')
    svg.appendChild(rect)
    return svg
  }

  function syncSelectToggleVisual(btn, shortcode) {
    const selInfo = getShortcodeSelectionState(shortcode)
    const slides = getItemsByShortcode(shortcode).filter(
      (s) => state.includeVideoCovers || !s.isVideo
    )
    const pressed = selInfo.anySelected

    btn.setAttribute('aria-pressed', pressed ? 'true' : 'false')
    btn.dataset.shortcode = shortcode

    const iconWrap = btn.querySelector('.hph-ig-select-icon')
    const labelSpan = btn.querySelector('.hph-ig-select-label')
    if (iconWrap) {
      const nextIconType = pressed ? 'checked' : 'empty'
      if (iconWrap.dataset.iconType !== nextIconType) {
        iconWrap.dataset.iconType = nextIconType
        iconWrap.replaceChildren(pressed ? createCheckSvg() : createEmptySquareSvg())
      }
    }
    if (labelSpan) {
      if (pressed && slides.length > 1) {
        labelSpan.textContent = `${selInfo.selectedCount}`
        labelSpan.hidden = false
      } else {
        labelSpan.textContent = ''
        labelSpan.hidden = true
      }
    }

    return pressed
  }

  function ensureTileControls(container, shortcode) {
    if (!container || !shortcode) return

    const computedPos = window.getComputedStyle(container).position
    if (computedPos === 'static') {
      container.style.position = 'relative'
    }

    const synced = isShortcodeSynced(shortcode)
    const slides = getItemsByShortcode(shortcode).filter(
      (s) => state.includeVideoCovers || !s.isVideo
    )

    // 1. Top-left selection toggle button
    let selectBtn = container.querySelector(':scope > .hph-ig-select-toggle')
    if (!selectBtn) {
      selectBtn = document.createElement('button')
      selectBtn.type = 'button'
      selectBtn.className = 'hph-ig-select-toggle'
      selectBtn.setAttribute('aria-label', `Select Instagram post ${shortcode}`)
      selectBtn.title = 'Click to select (Shift+Click for range)'

      const iconWrap = document.createElement('span')
      iconWrap.className = 'hph-ig-select-icon'
      selectBtn.appendChild(iconWrap)

      const labelSpan = document.createElement('span')
      labelSpan.className = 'hph-ig-select-label'
      labelSpan.hidden = true
      selectBtn.appendChild(labelSpan)

      const stopBubbleOnly = (ev) => ev.stopPropagation()
      selectBtn.addEventListener('pointerdown', stopBubbleOnly)
      selectBtn.addEventListener('mousedown', stopBubbleOnly)
      selectBtn.addEventListener('click', (ev) => {
        ev.preventDefault()
        ev.stopPropagation()
        toggleShortcodeSelection(selectBtn.dataset.shortcode || shortcode, ev.shiftKey)
      })
      container.appendChild(selectBtn)
    } else if (selectBtn.dataset.shortcode !== shortcode) {
      selectBtn.setAttribute('aria-label', `Select Instagram post ${shortcode}`)
    }

    const isSelected = syncSelectToggleVisual(selectBtn, shortcode)
    container.classList.toggle('hph-ig-tile-selected', isSelected)

    // 2. Top-right quick import / synced badge
    let badge = container.querySelector(':scope > .hph-ig-tile-badge')
    if (!badge) {
      badge = document.createElement('button')
      badge.type = 'button'
      badge.className = 'hph-ig-tile-badge'
      badge.dataset.shortcode = shortcode

      const stopBubbleOnly = (ev) => ev.stopPropagation()
      badge.addEventListener('pointerdown', stopBubbleOnly)
      badge.addEventListener('mousedown', stopBubbleOnly)
      badge.addEventListener('click', (ev) => {
        ev.preventDefault()
        ev.stopPropagation()
        handleQuickImportShortcode(badge.dataset.shortcode || shortcode, badge)
      })
      container.appendChild(badge)
    } else {
      badge.dataset.shortcode = shortcode
    }

    if (badge.dataset.state !== 'importing') {
      if (synced) {
        badge.dataset.state = 'synced'
        badge.textContent = '✓ Synced'
      } else {
        delete badge.dataset.state
        badge.textContent = slides.length > 1 ? `Import (${slides.length})` : 'Import'
      }
    }
  }

  function renderFloatingBar() {
    const route = parseRouteContext()
    const shouldHide = DOCK_HIDDEN_ROUTES.has(route.firstSegment || '')

    let bar = document.querySelector('aside.hph-ig-bar')
    if (shouldHide) {
      if (bar) bar.hidden = true
      return
    }

    const selectableItems = getSelectableRouteItems(route)
    if (selectableItems.length === 0 && state.selectedKeys.size === 0 && route.pageType === 'feed') {
      if (bar) bar.hidden = true
      return
    }

    if (!bar) {
      bar = document.createElement('aside')
      bar.className = 'hph-ig-bar'
      bar.setAttribute('aria-label', 'HotPicsHub Instagram selection controls')

      const countSpan = document.createElement('span')
      countSpan.className = 'hph-ig-bar-count'
      bar.appendChild(countSpan)

      const div1 = document.createElement('span')
      div1.className = 'hph-ig-bar-divider'
      div1.dataset.role = 'expanded-only'
      bar.appendChild(div1)

      const makeBtn = (action, label, title, extraClass = '') => {
        const b = document.createElement('button')
        b.type = 'button'
        b.className = `hph-ig-bar-btn ${extraClass}`.trim()
        b.dataset.action = action
        b.textContent = label
        if (title) b.title = title
        return b
      }

      const btnAll = makeBtn('all', 'All', 'Select all captured photos on this page')
      const btnNew = makeBtn('new', 'New', 'Select unsynced photos only')
      const btnInvert = makeBtn('invert', 'Invert', 'Invert selection on this page')
      const btnClear = makeBtn('clear', 'Clear', 'Clear selected photos')
      const btnAutoSelect = makeBtn(
        'autoselect',
        'Auto-Select',
        'Automatically select newly discovered photos while scrolling'
      )
      btnAutoSelect.setAttribute('aria-pressed', 'false')

      const btnAutoScroll = makeBtn(
        'autoscroll',
        'Auto-Scroll',
        'Auto-scroll page and collect more photos'
      )
      btnAutoScroll.setAttribute('aria-pressed', 'false')

      const div2 = document.createElement('span')
      div2.className = 'hph-ig-bar-divider'
      div2.dataset.role = 'expanded-only'

      const btnImport = makeBtn(
        'import',
        'Import (0)',
        'Import selected photos directly to HotPicsHub localhost',
        'hph-ig-bar-primary'
      )

      const btnToggleCollapse = makeBtn(
        'collapse',
        '−',
        'Minimize selection bar',
        'hph-ig-bar-toggle'
      )
      btnToggleCollapse.setAttribute('aria-expanded', 'true')

      for (const node of [btnAll, btnNew, btnInvert, btnClear, btnAutoSelect, btnAutoScroll]) {
        node.dataset.role = 'expanded-only'
        bar.appendChild(node)
      }
      bar.appendChild(div2)
      bar.appendChild(btnImport)
      bar.appendChild(btnToggleCollapse)

      bar.addEventListener('click', (ev) => {
        const btn = ev.target?.closest?.('button[data-action]')
        if (!btn) return
        ev.preventDefault()
        ev.stopPropagation()
        switch (btn.dataset.action) {
          case 'all':
            selectAllOnPage()
            break
          case 'new':
            selectNewOnPage()
            break
          case 'invert':
            invertSelectionOnPage()
            break
          case 'clear':
            clearSelectionOnPage()
            break
          case 'autoselect':
            toggleAutoSelectSetting()
            break
          case 'autoscroll':
            if (state.autoScrollRunning) stopAutoScroll()
            else startAutoScroll()
            break
          case 'import':
            importSelectedFromPage()
            break
          case 'collapse':
            state.barCollapsed = !state.barCollapsed
            renderFloatingBar()
            break
        }
      })

      document.documentElement.appendChild(bar)
    }

    bar.hidden = false
    bar.dataset.collapsed = state.barCollapsed ? 'true' : 'false'

    const countSpan = bar.querySelector('.hph-ig-bar-count')
    const selectedCount = state.selectedKeys.size
    if (countSpan) {
      countSpan.textContent = state.barCollapsed
        ? `HPH · ${selectedCount} selected`
        : `${selectableItems.length} photo${selectableItems.length === 1 ? '' : 's'} · ${selectedCount} selected`
    }

    for (const child of bar.querySelectorAll('[data-role="expanded-only"]')) {
      child.hidden = state.barCollapsed
    }

    const btnAutoSelect = bar.querySelector('[data-action="autoselect"]')
    if (btnAutoSelect) {
      btnAutoSelect.setAttribute('aria-pressed', state.autoSelectOnScan ? 'true' : 'false')
    }

    const btnAutoScroll = bar.querySelector('[data-action="autoscroll"]')
    if (btnAutoScroll) {
      btnAutoScroll.setAttribute('aria-pressed', state.autoScrollRunning ? 'true' : 'false')
      btnAutoScroll.textContent = state.autoScrollRunning ? 'Stop Scroll' : 'Auto-Scroll'
    }

    const btnImport = bar.querySelector('[data-action="import"]')
    if (btnImport) {
      if (state.quickImporting) {
        btnImport.textContent = state.quickImportProgressText || 'Syncing...'
        btnImport.dataset.busy = 'true'
        btnImport.setAttribute('aria-disabled', 'true')
      } else {
        delete btnImport.dataset.busy
        btnImport.textContent = `Import (${selectedCount})`
        btnImport.setAttribute('aria-disabled', selectedCount === 0 ? 'true' : 'false')
      }
    }

    const btnCollapse = bar.querySelector('[data-action="collapse"]')
    if (btnCollapse) {
      btnCollapse.textContent = state.barCollapsed ? 'Expand' : '−'
      btnCollapse.title = state.barCollapsed ? 'Expand selection bar' : 'Minimize selection bar'
      btnCollapse.setAttribute('aria-expanded', state.barCollapsed ? 'false' : 'true')
    }
  }

  function decorateModalOrSinglePost(route) {
    const roots = []
    document.querySelectorAll('div[role="dialog"]').forEach((d) => roots.push(d))
    if (route.pageType === 'post') {
      const mainArticle = document.querySelector('main article') || document.querySelector('main')
      if (mainArticle && !mainArticle.querySelector('a[href*="/p/"]')) {
        roots.push(mainArticle)
      }
    }

    for (const root of roots) {
      const linkInRoot = root.querySelector('a[href*="/p/"], a[href*="/reel/"], time')?.closest('a')
      const match = (linkInRoot?.getAttribute('href') || window.location.pathname).match(
        /\/(p|reel|reels)\/([A-Za-z0-9_-]+)/
      )
      const shortcode = match?.[2] || route.shortcode
      if (!shortcode) continue

      const imgs = root.querySelectorAll('img[srcset], img[src^="http"]')
      let targetImg = null
      for (const img of imgs) {
        if (img.closest('a[href*="/p/"], a[href*="/reel/"]')) continue
        const alt = (img.getAttribute('alt') || '').toLowerCase()
        if (alt.includes('profile picture')) continue
        const rect = img.getBoundingClientRect()
        if (rect.width >= 180 && rect.height >= 180) {
          targetImg = img
          break
        }
      }
      if (!targetImg) continue

      const stage = targetImg.closest('ul')?.parentElement || targetImg.parentElement?.parentElement
      if (!stage || stage.tagName === 'BODY' || stage.tagName === 'HTML') continue
      ensureTileControls(stage, shortcode)
    }
  }

  function applyDomDecorations() {
    state.rafPending = false
    const route = parseRouteContext()

    // 1. Decorate profile header sync pill when on a profile page
    if (route.pageType === 'profile' && route.username) {
      const header = document.querySelector('main header')
      const heading = header?.querySelector('h1, h2')
      if (header && heading) {
        let pill = header.querySelector('.hph-ig-header-pill')
        const matched = state.matchedEntitiesByUsername.get(route.username)
        if (!pill) {
          pill = document.createElement('button')
          pill.type = 'button'
          pill.className = 'hph-ig-header-pill'
          pill.addEventListener('click', async (ev) => {
            ev.preventDefault()
            ev.stopPropagation()
            const activeUsername = pill.dataset.username || parseRouteContext().username
            if (!activeUsername) return
            pill.textContent = 'Syncing profile...'
            const snapshot = buildCurrentSnapshot()
            const res = await safeRuntimeSend({
              type: 'QUICK_SYNC_PROFILE',
              profile: snapshot.profile || { username: activeUsername },
            })
            if (res?.ok && res.entity) {
              state.matchedEntitiesByUsername.set(activeUsername, res.entity)
              pill.dataset.synced = 'true'
              pill.textContent = `✓ Synced: ${res.entity.name}`
              showPageToast(`Profile synced: ${res.entity.name}`, 'success')
            } else {
              const prevMatch = state.matchedEntitiesByUsername.get(activeUsername)
              pill.textContent = prevMatch ? `✓ Synced: ${prevMatch.name}` : 'Sync to HotPicsHub'
              showPageToast(res?.error || 'Open HotPicsHub Side Panel to configure sync.', 'error')
            }
          })
          heading.insertAdjacentElement('afterend', pill)
        }
        const targetLabel = matched ? `✓ Synced: ${matched.name}` : 'Sync to HotPicsHub'
        if (pill.dataset.username !== route.username || pill.textContent !== targetLabel) {
          pill.dataset.username = route.username
          pill.dataset.synced = matched ? 'true' : 'false'
          pill.textContent = targetLabel
        }
      }
    }

    // 2. Decorate post grid tiles & feed links
    const links = document.querySelectorAll('main a[href*="/p/"], main a[href*="/reel/"]')
    for (const anchor of links) {
      const href = anchor.getAttribute('href') || ''
      const match = href.match(/\/(p|reel|reels)\/([A-Za-z0-9_-]+)/)
      if (!match) continue
      if (match[1] !== 'p' && !state.includeVideoCovers) continue
      if (!anchor.querySelector('img')) continue
      ensureTileControls(anchor, match[2])
    }

    // 3. Decorate open post modal dialog or standalone /p/ view
    decorateModalOrSinglePost(route)

    // 4. Keep floating dock synchronized
    renderFloatingBar()
  }

  function scheduleDecorations() {
    if (state.rafPending) return
    state.rafPending = true
    window.requestAnimationFrame(applyDomDecorations)
  }

  // --- Auto-scroll collector ---
  function stopAutoScroll() {
    state.autoScrollRunning = false
    if (state.autoScrollTimer) {
      clearInterval(state.autoScrollTimer)
      state.autoScrollTimer = null
    }
    pushSnapshotToBackground()
    renderFloatingBar()
  }

  function startAutoScroll() {
    if (state.autoScrollRunning) return
    state.autoScrollRunning = true
    let stagnantTicks = 0
    let lastCount = state.items.size
    let lastScrollHeight = document.documentElement.scrollHeight

    pushSnapshotToBackground()
    renderFloatingBar()

    state.autoScrollTimer = setInterval(() => {
      if (!state.autoScrollRunning) return
      window.scrollBy({ top: Math.round(window.innerHeight * 0.85), behavior: 'smooth' })
      scrapeMediaTilesFromDom(parseRouteContext())
      pushSnapshotToBackground()
      scheduleDecorations()

      const currentCount = state.items.size
      const currentHeight = document.documentElement.scrollHeight
      if (currentCount > lastCount || currentHeight > lastScrollHeight) {
        stagnantTicks = 0
        lastCount = currentCount
        lastScrollHeight = currentHeight
      } else {
        stagnantTicks += 1
      }

      if (stagnantTicks >= 5) {
        stopAutoScroll()
      }
    }, 1500)
  }

  // --- Event Listeners ---
  window.addEventListener('message', (event) => {
    if (event.source !== window || event.origin !== window.location.origin) return
    const data = event.data
    if (!data || data.source !== SOURCE_MAIN || data.type !== 'IG_PAYLOAD') return

    checkRouteTransition()
    const route = parseRouteContext()
    for (const p of data.profiles || []) mergeProfile(p)
    const changed = mergeItems(data.items || [], route.username)
    if (changed || (data.profiles && data.profiles.length > 0)) {
      pushSnapshotToBackground()
      scheduleDecorations()
    }
  })

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    ;(async () => {
      if (!message || typeof message.type !== 'string') {
        sendResponse({ ok: false })
        return
      }

      if (message.type === 'SCAN_PAGE') {
        const didTransition = checkRouteTransition()
        if (message.settings && typeof message.settings === 'object') {
          state.includeVideoCovers = Boolean(message.settings.includeVideoCovers)
          state.autoSelectOnScan = Boolean(message.settings.autoSelectOnScan)
        }
        if (Array.isArray(message.importedKeys)) {
          state.importedKeys = new Set(message.importedKeys)
          state.initialBootstrapLoaded = true
        }
        if (!didTransition && !state.selectionInitialized && Array.isArray(message.selectedKeys)) {
          state.selectedKeys = new Set(message.selectedKeys)
          state.selectionInitialized = true
        }

        scanHydrationScripts()
        const route = parseRouteContext()
        if (route.pageType === 'profile' && route.username) {
          await fetchActiveProfileInfo(route.username)
        }
        const snapshot = buildCurrentSnapshot()
        applyAutoSelectForNewItems()
        scheduleDecorations()
        sendResponse({
          ok: true,
          snapshot,
          selectedKeys: Array.from(state.selectedKeys),
        })
        return
      }

      if (message.type === 'SET_SELECTED_KEYS') {
        state.selectedKeys = new Set(Array.isArray(message.selectedKeys) ? message.selectedKeys : [])
        state.selectionInitialized = true
        scheduleDecorations()
        sendResponse({ ok: true })
        return
      }

      if (message.type === 'SETTINGS_UPDATED' && message.settings) {
        state.includeVideoCovers = Boolean(message.settings.includeVideoCovers)
        state.autoSelectOnScan = Boolean(message.settings.autoSelectOnScan)
        if (state.autoSelectOnScan) {
          for (const item of getActiveRouteItems()) {
            state.processedAutoSelectKeys.add(item.igKey)
          }
        }
        scheduleDecorations()
        sendResponse({ ok: true })
        return
      }

      if (message.type === 'QUICK_IMPORT_PROGRESS') {
        if (state.quickImporting) {
          state.quickImportProgressText = `Syncing ${message.processed || 0}/${message.total || 0}...`
          renderFloatingBar()
        }
        sendResponse({ ok: true })
        return
      }

      if (message.type === 'START_AUTO_SCROLL') {
        startAutoScroll()
        sendResponse({ ok: true, autoScrollRunning: true })
        return
      }

      if (message.type === 'STOP_AUTO_SCROLL') {
        stopAutoScroll()
        sendResponse({ ok: true, autoScrollRunning: false })
        return
      }

      if (message.type === 'UPDATE_IMPORTED_KEYS') {
        if (Array.isArray(message.importedKeys)) {
          state.importedKeys = new Set(message.importedKeys)
          state.initialBootstrapLoaded = true
        }
        if (message.matchedEntity && message.username) {
          state.matchedEntitiesByUsername.set(message.username, message.matchedEntity)
        }
        scheduleDecorations()
        sendResponse({ ok: true })
        return
      }

      sendResponse({ ok: false })
    })()
    return true
  })

  try {
    chrome.storage?.onChanged?.addListener((changes, areaName) => {
      if (areaName !== 'local' || !changes.hph_settings?.newValue) return
      const next = changes.hph_settings.newValue
      state.includeVideoCovers = Boolean(next.includeVideoCovers)
      state.autoSelectOnScan = Boolean(next.autoSelectOnScan)
      if (state.autoSelectOnScan) {
        for (const item of getActiveRouteItems()) {
          state.processedAutoSelectKeys.add(item.igKey)
        }
      }
      scheduleDecorations()
    })
  } catch {
    // Non-blocking if storage listener isn't permitted in a restricted context
  }

  // Handle SPA route transitions smoothly
  const routeObserver = new MutationObserver(() => {
    if (window.location.href !== state.lastHref) {
      state.lastHref = window.location.href
      const transitioned = checkRouteTransition()
      if (transitioned) stopAutoScroll()
      setTimeout(() => {
        scanHydrationScripts()
        const route = parseRouteContext()
        if (route.pageType === 'profile' && route.username) {
          fetchActiveProfileInfo(route.username)
        }
        pushSnapshotToBackground()
        scheduleDecorations()
      }, 350)
    } else {
      scheduleDecorations()
    }
  })

  if (document.body) {
    routeObserver.observe(document.body, { childList: true, subtree: true })
  }

  // Initial hydration sync
  state.collectionContextKey = getCollectionContextKey(parseRouteContext())
  scanHydrationScripts()
  const initialRoute = parseRouteContext()
  if (initialRoute.pageType === 'profile' && initialRoute.username) {
    fetchActiveProfileInfo(initialRoute.username)
  }

  // Bootstrap importedKeys, settings, and persisted per-tab selection
  ;(async () => {
    const [keysResp, settingsResp] = await Promise.all([
      safeRuntimeSend({ type: 'GET_IMPORTED_KEYS', pageUrl: window.location.href }),
      safeRuntimeSend({ type: 'GET_SETTINGS' }),
    ])

    if (settingsResp?.ok && settingsResp.settings) {
      state.includeVideoCovers = Boolean(settingsResp.settings.includeVideoCovers)
      state.autoSelectOnScan = Boolean(settingsResp.settings.autoSelectOnScan)
    }

    if (keysResp?.ok) {
      if (Array.isArray(keysResp.importedKeys)) {
        state.importedKeys = new Set(keysResp.importedKeys)
      }
      if (!state.selectionInitialized && Array.isArray(keysResp.selectedKeys)) {
        state.selectedKeys = new Set(keysResp.selectedKeys)
        state.selectionInitialized = true
      }
      state.initialBootstrapLoaded = true
    }

    pushSnapshotToBackground()
    applyAutoSelectForNewItems()
    scheduleDecorations()
  })()
})()
