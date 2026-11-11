import {
  buildPhotoMetadata,
  DEFAULT_LOCALHOST_URL,
  DEFAULT_SETTINGS,
  findSmartEntityMatch,
  generateEntitySlug,
  normalizeHandle,
  normalizeLocalhostUrl,
} from '../shared/sync-helpers.js'

const STORAGE_KEY_SETTINGS = 'hph_settings'
const SESSION_KEY_BOOTSTRAP = 'hph_bootstrap'
const SESSION_KEY_TAB_SNAPSHOTS = 'hph_tab_snapshots'
const SESSION_KEY_TAB_SELECTIONS = 'hph_tab_selections'
const ALLOWED_UPLOAD_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
const CONTEXT_MENU_ID = 'hph_import_ig_image'

// Open Side Panel cleanly on toolbar icon click (Chrome 116+)
try {
  chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {})
} catch {
  // Ignore on older browsers before minimum_chrome_version
}

async function getSettings() {
  const stored = await chrome.storage.local.get(STORAGE_KEY_SETTINGS)
  const merged = { ...DEFAULT_SETTINGS, ...(stored[STORAGE_KEY_SETTINGS] || {}) }
  merged.localhostUrl = normalizeLocalhostUrl(merged.localhostUrl || DEFAULT_LOCALHOST_URL)
  return merged
}

async function saveSettings(partial) {
  const current = await getSettings()
  const next = { ...current, ...(partial || {}) }
  next.localhostUrl = normalizeLocalhostUrl(next.localhostUrl)
  await chrome.storage.local.set({ [STORAGE_KEY_SETTINGS]: next })
  return next
}

async function getSessionBootstrap() {
  const res = await chrome.storage.session.get(SESSION_KEY_BOOTSTRAP)
  return res[SESSION_KEY_BOOTSTRAP] || null
}

async function setSessionBootstrap(data) {
  await chrome.storage.session.set({ [SESSION_KEY_BOOTSTRAP]: data })
}

async function getTabSnapshots() {
  const res = await chrome.storage.session.get(SESSION_KEY_TAB_SNAPSHOTS)
  return res[SESSION_KEY_TAB_SNAPSHOTS] || {}
}

async function saveTabSnapshot(tabId, snapshot) {
  if (!tabId || !snapshot) return
  const map = await getTabSnapshots()
  // Cap items stored per session tab so storage stays comfortably below quota
  const trimmedSnapshot = {
    ...snapshot,
    items: Array.isArray(snapshot.items) ? snapshot.items.slice(0, 600) : [],
  }
  map[String(tabId)] = trimmedSnapshot
  await chrome.storage.session.set({ [SESSION_KEY_TAB_SNAPSHOTS]: map })
}

function getCollectionRouteKey(url) {
  if (!url) return ''
  try {
    const parsed = new URL(url)
    if (parsed.hostname !== 'instagram.com' && !parsed.hostname.endsWith('.instagram.com')) {
      return ''
    }
    const segments = parsed.pathname.split('/').filter(Boolean)
    const first = (segments[0] || '').toLowerCase()
    if (first === 'p' || first === 'reel' || first === 'reels' || first === 'tv') {
      return `media:${first}:${segments[1] || ''}`
    }
    if (segments.length >= 2 && segments[1].toLowerCase() === 'saved') {
      return `saved:${first}`
    }
    const reserved = new Set([
      'explore',
      'stories',
      'direct',
      'accounts',
      'about',
      'developer',
      'legal',
      'privacy',
      'terms',
    ])
    if (!first || reserved.has(first)) {
      return `feed:${first}`
    }
    return `profile:${first}`
  } catch {
    return ''
  }
}

function isModalCompatibleRouteChange(prevRouteKey, nextRouteKey) {
  if (!prevRouteKey || !nextRouteKey) return true
  if (prevRouteKey === nextRouteKey) return true
  // Opening a post/reel modal over an active profile/feed keeps the underlying selection
  if (nextRouteKey.startsWith('media:') && !prevRouteKey.startsWith('media:')) return true
  // Closing a post modal back to a profile/feed keeps the underlying selection
  if (prevRouteKey.startsWith('media:') && !nextRouteKey.startsWith('media:')) return true
  return false
}

async function getTabSelectionEntry(tabId, currentUrl = '') {
  if (!tabId) return { routeKey: '', keys: [] }
  const res = await chrome.storage.session.get(SESSION_KEY_TAB_SELECTIONS)
  const map = res[SESSION_KEY_TAB_SELECTIONS] || {}
  const raw = map[String(tabId)]
  const entry = Array.isArray(raw)
    ? { routeKey: '', keys: raw }
    : raw && Array.isArray(raw.keys)
      ? { routeKey: raw.routeKey || '', keys: raw.keys }
      : { routeKey: '', keys: [] }

  const nextRouteKey = currentUrl ? getCollectionRouteKey(currentUrl) : ''
  if (entry.routeKey && nextRouteKey && !isModalCompatibleRouteChange(entry.routeKey, nextRouteKey)) {
    map[String(tabId)] = { routeKey: nextRouteKey, keys: [] }
    await chrome.storage.session.set({ [SESSION_KEY_TAB_SELECTIONS]: map })
    return { routeKey: nextRouteKey, keys: [] }
  }
  return entry
}

async function getTabSelection(tabId, currentUrl = '') {
  const entry = await getTabSelectionEntry(tabId, currentUrl)
  return entry.keys
}

async function saveTabSelection(tabId, keys, currentUrl = '') {
  if (!tabId) return []
  const res = await chrome.storage.session.get(SESSION_KEY_TAB_SELECTIONS)
  const map = res[SESSION_KEY_TAB_SELECTIONS] || {}
  const prev = map[String(tabId)]
  const prevRouteKey = !Array.isArray(prev) && prev?.routeKey ? prev.routeKey : ''
  const nextRouteKey = currentUrl ? getCollectionRouteKey(currentUrl) : prevRouteKey
  const resolvedRouteKey =
    nextRouteKey && nextRouteKey.startsWith('media:') && prevRouteKey && !prevRouteKey.startsWith('media:')
      ? prevRouteKey
      : nextRouteKey || prevRouteKey

  const cleaned = Array.from(new Set((keys || []).map(String).filter(Boolean))).slice(0, 800)
  map[String(tabId)] = { routeKey: resolvedRouteKey, keys: cleaned }
  await chrome.storage.session.set({ [SESSION_KEY_TAB_SELECTIONS]: map })
  return cleaned
}

function isInstagramTabUrl(url) {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.hostname === 'instagram.com' || parsed.hostname.endsWith('.instagram.com')
  } catch {
    return false
  }
}

async function ensureContentScripts(tabId, tabUrl) {
  if (!tabId || !isInstagramTabUrl(tabUrl)) return false
  try {
    const ping = await chrome.tabs.sendMessage(tabId, { type: 'SCAN_PAGE' })
    if (ping?.ok) return true
  } catch {
    // Content script not injected yet (e.g. tab opened before extension load)
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content/ig-network-hook.js'],
      world: 'MAIN',
    })
    await chrome.scripting.insertCSS({
      target: { tabId },
      files: ['content/ig-overlay.css'],
    })
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content/ig-content.js'],
      world: 'ISOLATED',
    })
    return true
  } catch (err) {
    console.warn('[HPH-IG] Failed to inject scripts into existing tab:', err)
    return false
  }
}

function inferMimeFromBytes(bytes, headerMime) {
  const normalized = String(headerMime || '').toLowerCase().split(';')[0].trim()
  const mapped = normalized === 'image/jpg' ? 'image/jpeg' : normalized
  if (ALLOWED_UPLOAD_MIMES.has(mapped)) return mapped

  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg'
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return 'image/png'
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp'
  }
  return null
}

function extensionForMime(mime) {
  switch (mime) {
    case 'image/png':
      return 'png'
    case 'image/webp':
      return 'webp'
    case 'image/avif':
      return 'avif'
    default:
      return 'jpg'
  }
}

async function fetchImageAsFile(imageUrl, baseFilename = 'instagram-photo') {
  const response = await fetch(imageUrl, {
    headers: {
      Accept: 'image/jpeg,image/png,image/webp;q=0.9,*/*;q=0.8',
    },
  })
  if (!response.ok) {
    throw new Error(`Instagram CDN returned HTTP ${response.status} while downloading image`)
  }

  const rawBlob = await response.blob()
  const bytes = new Uint8Array(await rawBlob.arrayBuffer())
  if (bytes.length === 0) {
    throw new Error('Downloaded image file was empty')
  }

  const detectedMime = inferMimeFromBytes(bytes, response.headers.get('content-type') || rawBlob.type)
  if (detectedMime) {
    const ext = extensionForMime(detectedMime)
    return new File([bytes], `${baseFilename}.${ext}`, { type: detectedMime })
  }

  // Fallback: decode & transcode exotic CDN image bytes via OffscreenCanvas -> JPEG
  if (typeof createImageBitmap === 'function' && typeof OffscreenCanvas === 'function') {
    const bitmap = await createImageBitmap(rawBlob)
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(bitmap, 0, 0)
      bitmap.close?.()
      const jpegBlob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.94 })
      return new File([jpegBlob], `${baseFilename}.jpg`, { type: 'image/jpeg' })
    }
    bitmap.close?.()
  }

  throw new Error('Downloaded Instagram asset is not a supported image format')
}

async function broadcastToInstagramTabs(message) {
  try {
    const tabs = await chrome.tabs.query({ url: ['https://www.instagram.com/*', 'https://*.instagram.com/*'] })
    await Promise.all(
      tabs.map((tab) =>
        tab.id ? chrome.tabs.sendMessage(tab.id, message).catch(() => {}) : Promise.resolve()
      )
    )
  } catch {
    // Non-blocking
  }
}

function broadcastRuntimeMessage(message) {
  try {
    chrome.runtime.sendMessage(message).catch(() => {})
  } catch {
    // Side panel might be closed
  }
}

async function fetchBootstrapFromLocalhost(localhostUrl) {
  const baseUrl = normalizeLocalhostUrl(localhostUrl)
  const response = await fetch(`${baseUrl}/api/admin/instagram/bootstrap`, {
    method: 'GET',
    credentials: 'include',
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload?.error || `HTTP ${response.status} from ${baseUrl}`)
  }

  await setSessionBootstrap({ ...payload, baseUrl, fetchedAt: Date.now() })
  await broadcastToInstagramTabs({
    type: 'UPDATE_IMPORTED_KEYS',
    importedKeys: payload.importedKeys || [],
  })
  return { ...payload, baseUrl }
}

async function syncEntityOnLocalhost(localhostUrl, payload) {
  const baseUrl = normalizeLocalhostUrl(localhostUrl)
  const formData = new FormData()
  formData.append('entityType', payload.entityType || 'model')
  if (payload.entityId) formData.append('entityId', String(payload.entityId))
  if (payload.name) formData.append('name', String(payload.name))
  if (payload.slug) formData.append('slug', String(payload.slug))
  if (payload.username) formData.append('username', String(payload.username))
  if (payload.bio !== undefined && payload.bio !== null) formData.append('bio', String(payload.bio))
  formData.append('matchExisting', payload.matchExisting === false ? 'false' : 'true')
  formData.append('updateName', payload.updateName === true ? 'true' : 'false')
  formData.append('overwriteBio', payload.overwriteBio === true ? 'true' : 'false')
  formData.append('overwriteAvatar', payload.overwriteAvatar === true ? 'true' : 'false')

  if (payload.syncAvatar !== false && payload.avatarUrl) {
    try {
      const avatarFile = await fetchImageAsFile(
        payload.avatarUrl,
        `${generateEntitySlug(payload.name || payload.username || 'avatar')}-avatar`
      )
      formData.append('avatar', avatarFile)
    } catch (avatarErr) {
      console.warn('[HPH-IG] Avatar download failed, continuing metadata sync:', avatarErr)
    }
  }

  const response = await fetch(`${baseUrl}/api/admin/instagram/sync-entity`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result?.error || `Entity sync failed (HTTP ${response.status})`)
  }

  // Update cached bootstrap state
  const cached = await getSessionBootstrap()
  if (cached && result.entity) {
    const key =
      result.entityType === 'celebrity'
        ? 'celebrities'
        : result.entityType === 'creator'
          ? 'creators'
          : 'models'
    const list = Array.isArray(cached[key]) ? [...cached[key]] : []
    const idx = list.findIndex((item) => item.id === result.entity.id)
    if (idx >= 0) {
      list[idx] = result.entity
    } else {
      list.push(result.entity)
      list.sort((a, b) => a.name.localeCompare(b.name))
    }
    cached[key] = list
    await setSessionBootstrap(cached)
  }

  if (payload.username && result.entity) {
    await broadcastToInstagramTabs({
      type: 'UPDATE_IMPORTED_KEYS',
      username: normalizeHandle(payload.username),
      matchedEntity: result.entity,
    })
  }

  return result
}

async function createCategoryOnLocalhost(localhostUrl, name, isTopCategory = false) {
  const baseUrl = normalizeLocalhostUrl(localhostUrl)
  const formData = new FormData()
  formData.append('name', String(name || '').trim())
  formData.append('isTopCategory', isTopCategory ? 'true' : 'false')

  const response = await fetch(`${baseUrl}/api/admin/instagram/categories`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result?.error || `Failed to create category (HTTP ${response.status})`)
  }

  const cached = await getSessionBootstrap()
  if (cached && result.category) {
    const cats = Array.isArray(cached.categories) ? [...cached.categories] : []
    if (!cats.some((c) => c.id === result.category.id)) {
      cats.push(result.category)
      cats.sort((a, b) => a.name.localeCompare(b.name))
    }
    cached.categories = cats
    await setSessionBootstrap(cached)
  }

  return result
}

async function importPhotoToLocalhost(localhostUrl, job) {
  const baseUrl = normalizeLocalhostUrl(localhostUrl)
  const filenameBase = String(job.igKey || job.shortcode || 'instagram-photo').replace(
    /[^a-zA-Z0-9_-]/g,
    '_'
  )
  const file = await fetchImageAsFile(job.imageUrl, filenameBase)

  const formData = new FormData()
  formData.append('file', file)
  if (job.igKey) formData.append('igKey', String(job.igKey))
  formData.append('title', String(job.title ?? ''))
  if (job.altText) formData.append('altText', String(job.altText))
  if (job.description) formData.append('description', String(job.description))
  if (job.categoryId) formData.append('categoryId', String(job.categoryId))
  if (job.modelId) formData.append('modelId', String(job.modelId))
  if (job.celebrityId) formData.append('celebrityId', String(job.celebrityId))
  if (job.creatorId) formData.append('creatorId', String(job.creatorId))
  formData.append('isPublished', job.isPublished === false ? 'false' : 'true')
  formData.append('skipDuplicates', job.skipDuplicates === false ? 'false' : 'true')

  for (const tagId of job.tagIds || []) {
    if (tagId) formData.append('tags', String(tagId))
  }
  for (const tagName of job.tagNames || []) {
    if (tagName) formData.append('tagNames', String(tagName))
  }

  const response = await fetch(`${baseUrl}/api/admin/instagram/import-photo`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result?.error || `Import failed (HTTP ${response.status})`)
  }

  const importedKey = result.igKey || job.igKey
  const cached = await getSessionBootstrap()
  if (cached && importedKey) {
    const keysSet = new Set(cached.importedKeys || [])
    keysSet.add(importedKey)
    cached.importedKeys = Array.from(keysSet)
    await setSessionBootstrap(cached)
    await broadcastToInstagramTabs({
      type: 'UPDATE_IMPORTED_KEYS',
      importedKeys: cached.importedKeys,
    })
  }

  broadcastRuntimeMessage({
    type: 'PHOTO_IMPORTED',
    igKey: importedKey,
    result,
  })

  return result
}

async function resolveQuickEntityAssignment(settings, profile) {
  let bootstrap = await getSessionBootstrap()
  if (!bootstrap) {
    bootstrap = await fetchBootstrapFromLocalhost(settings.localhostUrl)
  }

  const entityType = settings.defaultEntityType || 'model'
  if (entityType === 'none' || !profile?.username) {
    return { entityType: 'none', entity: null, modelId: null, celebrityId: null, creatorId: null }
  }

  const listKey =
    entityType === 'celebrity' ? 'celebrities' : entityType === 'creator' ? 'creators' : 'models'
  const match = findSmartEntityMatch(bootstrap[listKey] || [], profile)

  let entity = match?.entity || null
  // Sync/create entity cleanly so avatar & bio are attached too
  const synced = await syncEntityOnLocalhost(settings.localhostUrl, {
    entityType,
    entityId: entity?.id || null,
    name: profile.fullName || `@${profile.username}`,
    slug: entity?.slug || generateEntitySlug(profile.fullName || profile.username),
    username: profile.username,
    bio: settings.syncBio ? profile.bio || '' : '',
    avatarUrl: settings.syncAvatar ? profile.avatarUrl || '' : '',
    matchExisting: true,
    overwriteAvatar: Boolean(settings.overwriteAvatar),
    overwriteBio: Boolean(settings.overwriteBio),
    syncAvatar: Boolean(settings.syncAvatar),
  })
  entity = synced.entity

  return {
    entityType,
    entity,
    modelId: entityType === 'model' ? entity?.id || null : null,
    celebrityId: entityType === 'celebrity' ? entity?.id || null : null,
    creatorId: entityType === 'creator' ? entity?.id || null : null,
  }
}

// --- Extension Lifecycle & Context Menu ---
chrome.runtime.onInstalled.addListener(async () => {
  try {
    await chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: true })
  } catch {
    // Non-blocking
  }

  const stored = await chrome.storage.local.get(STORAGE_KEY_SETTINGS)
  if (!stored[STORAGE_KEY_SETTINGS]) {
    await chrome.storage.local.set({ [STORAGE_KEY_SETTINGS]: DEFAULT_SETTINGS })
  }

  try {
    await chrome.contextMenus.removeAll()
    chrome.contextMenus.create({
      id: CONTEXT_MENU_ID,
      title: 'Import photo to HotPicsHub Localhost',
      contexts: ['image'],
      documentUrlPatterns: ['https://www.instagram.com/*', 'https://*.instagram.com/*'],
    })
  } catch {
    // Non-blocking
  }
})

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== CONTEXT_MENU_ID || !info.srcUrl) return
  try {
    const settings = await getSettings()
    const snapshots = await getTabSnapshots()
    const snapshot = tab?.id ? snapshots[String(tab.id)] : null
    const matchingItem =
      (snapshot?.items || []).find(
        (it) => it.imageUrl === info.srcUrl || it.thumbUrl === info.srcUrl
      ) || null

    const profile = snapshot?.profile || (matchingItem?.ownerUsername
      ? {
          username: matchingItem.ownerUsername,
          fullName: matchingItem.ownerFullName || '',
          avatarUrl: matchingItem.ownerAvatarUrl || '',
        }
      : null)

    const assigned = await resolveQuickEntityAssignment(settings, profile)
    const meta = buildPhotoMetadata({
      item: matchingItem || { imageUrl: info.srcUrl, shortcode: 'ig' },
      entityName: assigned.entity?.name || profile?.fullName,
      username: profile?.username,
      templateMode: settings.titleTemplateMode,
      customTemplate: settings.customTitleTemplate,
      autoExtractHashtags: settings.autoExtractHashtags,
    })

    const res = await importPhotoToLocalhost(settings.localhostUrl, {
      imageUrl: matchingItem?.imageUrl || info.srcUrl,
      igKey: matchingItem?.igKey || null,
      title: meta.title,
      altText: meta.altText,
      description: meta.description,
      categoryId: settings.defaultCategoryId || null,
      modelId: assigned.modelId,
      celebrityId: assigned.celebrityId,
      creatorId: assigned.creatorId,
      tagNames: meta.tagNames,
      isPublished: settings.isPublished,
      skipDuplicates: settings.skipDuplicates,
    })

    chrome.notifications?.create({
      type: 'basic',
      iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
      title: 'HotPicsHub IG Sync',
      message: res.duplicate
        ? 'Photo already exists on localhost (skipped).'
        : `Imported photo${assigned.entity ? ` for ${assigned.entity.name}` : ''} to localhost.`,
    })
  } catch (err) {
    chrome.notifications?.create({
      type: 'basic',
      iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
      title: 'HotPicsHub Sync Error',
      message: err instanceof Error ? err.message : 'Failed to import photo',
    })
  }
})

// --- Central Message Router (Strict Async IIFE + return true) ---
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  ;(async () => {
    try {
      if (!message || typeof message.type !== 'string') {
        sendResponse({ ok: false, error: 'Invalid message type' })
        return
      }

      switch (message.type) {
        case 'GET_SETTINGS': {
          const settings = await getSettings()
          sendResponse({ ok: true, settings })
          return
        }

        case 'SAVE_SETTINGS': {
          const settings = await saveSettings(message.settings)
          broadcastToInstagramTabs({ type: 'SETTINGS_UPDATED', settings })
          sendResponse({ ok: true, settings })
          return
        }

        case 'GET_IMPORTED_KEYS': {
          const cached = await getSessionBootstrap()
          const selectedKeys = sender.tab?.id
            ? await getTabSelection(sender.tab.id, sender.tab.url || message.pageUrl || '')
            : []
          sendResponse({
            ok: true,
            importedKeys: cached?.importedKeys || [],
            selectedKeys,
          })
          return
        }

        case 'GET_TAB_SELECTION': {
          const targetTabId = message.tabId || sender.tab?.id
          const selectedKeys = await getTabSelection(targetTabId, sender.tab?.url || '')
          sendResponse({ ok: true, tabId: targetTabId, selectedKeys })
          return
        }

        case 'SET_TAB_SELECTION': {
          const targetTabId = message.tabId || sender.tab?.id
          if (!targetTabId) {
            sendResponse({ ok: false, error: 'Missing target tabId' })
            return
          }
          const pageUrl = message.pageUrl || sender.tab?.url || ''
          const selectedKeys = await saveTabSelection(
            targetTabId,
            message.selectedKeys || [],
            pageUrl
          )
          if (message.source !== 'content') {
            chrome.tabs
              .sendMessage(targetTabId, {
                type: 'SET_SELECTED_KEYS',
                selectedKeys,
              })
              .catch(() => {})
          }
          broadcastRuntimeMessage({
            type: 'TAB_SELECTION_UPDATED',
            tabId: targetTabId,
            selectedKeys,
            source: message.source || 'sidepanel',
          })
          sendResponse({ ok: true, tabId: targetTabId, selectedKeys })
          return
        }

        case 'IG_TAB_STATE_UPDATE': {
          const tabId = sender.tab?.id
          if (tabId && message.snapshot) {
            await saveTabSnapshot(tabId, message.snapshot)
            broadcastRuntimeMessage({
              type: 'TAB_SNAPSHOT_UPDATED',
              tabId,
              snapshot: message.snapshot,
            })
          }
          sendResponse({ ok: true })
          return
        }

        case 'SCAN_ACTIVE_TAB': {
          const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true })
          if (!activeTab?.id) {
            sendResponse({ ok: false, error: 'No active browser tab detected' })
            return
          }
          if (!isInstagramTabUrl(activeTab.url)) {
            sendResponse({
              ok: true,
              isInstagram: false,
              tabId: activeTab.id,
              tabUrl: activeTab.url || '',
              snapshot: null,
              selectedKeys: [],
            })
            return
          }

          await ensureContentScripts(activeTab.id, activeTab.url)
          const cachedBootstrap = await getSessionBootstrap()
          const currentSettings = await getSettings()
          const storedSelection = await getTabSelection(activeTab.id, activeTab.url || '')
          let scanResp = null
          try {
            scanResp = await chrome.tabs.sendMessage(activeTab.id, {
              type: 'SCAN_PAGE',
              importedKeys: cachedBootstrap?.importedKeys || [],
              selectedKeys: storedSelection,
              settings: {
                includeVideoCovers: Boolean(currentSettings.includeVideoCovers),
                autoSelectOnScan: Boolean(currentSettings.autoSelectOnScan),
              },
            })
          } catch {
            // Fallback to stored session snapshot if tab is navigating
          }

          const snapshots = await getTabSnapshots()
          const snapshot = scanResp?.snapshot || snapshots[String(activeTab.id)] || null
          if (snapshot) {
            await saveTabSnapshot(activeTab.id, snapshot)
          }
          const finalSelected = Array.isArray(scanResp?.selectedKeys)
            ? await saveTabSelection(activeTab.id, scanResp.selectedKeys, activeTab.url || '')
            : storedSelection

          sendResponse({
            ok: true,
            isInstagram: true,
            tabId: activeTab.id,
            tabUrl: activeTab.url || '',
            snapshot,
            selectedKeys: finalSelected,
          })
          return
        }

        case 'LOCALHOST_BOOTSTRAP': {
          const settings = await getSettings()
          const baseUrl = normalizeLocalhostUrl(message.localhostUrl || settings.localhostUrl)
          const data = await fetchBootstrapFromLocalhost(baseUrl)
          sendResponse({ ok: true, data })
          return
        }

        case 'LOCALHOST_SYNC_ENTITY': {
          const settings = await getSettings()
          const baseUrl = normalizeLocalhostUrl(message.localhostUrl || settings.localhostUrl)
          const result = await syncEntityOnLocalhost(baseUrl, message.payload || {})
          sendResponse({ ok: true, result })
          return
        }

        case 'LOCALHOST_CREATE_CATEGORY': {
          const settings = await getSettings()
          const baseUrl = normalizeLocalhostUrl(message.localhostUrl || settings.localhostUrl)
          const result = await createCategoryOnLocalhost(
            baseUrl,
            message.name,
            Boolean(message.isTopCategory)
          )
          sendResponse({ ok: true, result })
          return
        }

        case 'LOCALHOST_IMPORT_PHOTO': {
          const settings = await getSettings()
          const baseUrl = normalizeLocalhostUrl(message.localhostUrl || settings.localhostUrl)
          const result = await importPhotoToLocalhost(baseUrl, message.job || {})
          sendResponse({ ok: true, result })
          return
        }

        case 'QUICK_SYNC_PROFILE': {
          const settings = await getSettings()
          const assigned = await resolveQuickEntityAssignment(settings, message.profile)
          sendResponse({ ok: true, entity: assigned.entity, entityType: assigned.entityType })
          return
        }

        case 'QUICK_IMPORT_ITEMS': {
          const settings = await getSettings()
          const items = Array.isArray(message.items) ? message.items : []
          if (items.length === 0) {
            sendResponse({ ok: false, error: 'No still photos captured in selected posts yet.' })
            return
          }

          // Group items cleanly by post owner when profile isn't uniform (e.g. Home/Explore feed)
          const distinctOwners = Array.from(
            new Set(items.map((it) => normalizeHandle(it.ownerUsername)).filter(Boolean))
          )
          const singleOwner = distinctOwners.length <= 1
          const pageProfileUsername = normalizeHandle(message.profile?.username)

          let sharedAssigned = null
          if (singleOwner) {
            const firstOwner = distinctOwners[0] || ''
            const profile =
              firstOwner && firstOwner !== pageProfileUsername
                ? {
                    username: firstOwner,
                    fullName: items[0].ownerFullName || '',
                    avatarUrl: items[0].ownerAvatarUrl || '',
                    bio: '',
                  }
                : message.profile ||
                  (firstOwner
                    ? {
                        username: firstOwner,
                        fullName: items[0].ownerFullName || '',
                        avatarUrl: items[0].ownerAvatarUrl || '',
                        bio: '',
                      }
                    : null)
            sharedAssigned = await resolveQuickEntityAssignment(settings, profile)
          }

          const assignedByOwner = new Map()
          const concurrency = Math.max(1, Math.min(4, Number(settings.uploadConcurrency) || 2))
          let uploadedCount = 0
          let duplicateCount = 0
          let failedCount = 0
          let processed = 0
          let cursor = 0
          const importedKeys = []
          const senderTabId = sender.tab?.id

          const worker = async () => {
            while (cursor < items.length) {
              const item = items[cursor]
              cursor += 1
              try {
                let assigned = sharedAssigned
                if (!assigned) {
                  const handle = normalizeHandle(item.ownerUsername) || pageProfileUsername
                  if (assignedByOwner.has(handle)) {
                    assigned = assignedByOwner.get(handle)
                  } else {
                    const prof =
                      handle && handle === pageProfileUsername && message.profile
                        ? message.profile
                        : {
                            username: handle,
                            fullName: item.ownerFullName || '',
                            avatarUrl: item.ownerAvatarUrl || '',
                            bio: '',
                          }
                    assigned = await resolveQuickEntityAssignment(settings, prof)
                    assignedByOwner.set(handle, assigned)
                  }
                }

                const meta = buildPhotoMetadata({
                  item,
                  entityName: assigned?.entity?.name || item.ownerFullName || message.profile?.fullName,
                  username: item.ownerUsername || message.profile?.username,
                  templateMode: settings.titleTemplateMode,
                  customTemplate: settings.customTitleTemplate,
                  autoExtractHashtags: settings.autoExtractHashtags,
                })

                const res = await importPhotoToLocalhost(settings.localhostUrl, {
                  imageUrl: item.imageUrl,
                  igKey: item.igKey,
                  title: meta.title,
                  altText: meta.altText,
                  description: meta.description,
                  categoryId: settings.defaultCategoryId || null,
                  modelId: assigned?.modelId || null,
                  celebrityId: assigned?.celebrityId || null,
                  creatorId: assigned?.creatorId || null,
                  tagNames: meta.tagNames,
                  isPublished: settings.isPublished,
                  skipDuplicates: settings.skipDuplicates,
                })

                if (res.duplicate) {
                  duplicateCount += 1
                } else {
                  uploadedCount += 1
                }
                if (res.igKey) importedKeys.push(res.igKey)
              } catch (itemErr) {
                failedCount += 1
                console.warn('[HPH-IG] Quick import item failed:', itemErr)
              } finally {
                processed += 1
                if (senderTabId) {
                  chrome.tabs
                    .sendMessage(senderTabId, {
                      type: 'QUICK_IMPORT_PROGRESS',
                      processed,
                      total: items.length,
                      uploadedCount,
                      duplicateCount,
                      failedCount,
                    })
                    .catch(() => {})
                }
              }
            }
          }

          await Promise.all(
            Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
          )

          // Remove successfully processed keys from this tab's active selection
          if (senderTabId && importedKeys.length > 0) {
            const importedSet = new Set(importedKeys)
            const currentSel = await getTabSelection(senderTabId, sender.tab?.url || '')
            const remaining = currentSel.filter((k) => !importedSet.has(k))
            const nextSel = await saveTabSelection(
              senderTabId,
              remaining,
              sender.tab?.url || ''
            )
            chrome.tabs
              .sendMessage(senderTabId, {
                type: 'SET_SELECTED_KEYS',
                selectedKeys: nextSel,
              })
              .catch(() => {})
            broadcastRuntimeMessage({
              type: 'TAB_SELECTION_UPDATED',
              tabId: senderTabId,
              selectedKeys: nextSel,
              source: 'quick-import',
            })
          }

          sendResponse({
            ok: failedCount === 0 || uploadedCount > 0 || duplicateCount > 0,
            uploadedCount,
            duplicateCount,
            failedCount,
            importedKeys,
            entity: sharedAssigned?.entity || null,
            error:
              failedCount > 0 && uploadedCount === 0 && duplicateCount === 0
                ? 'All selected imports failed. Check localhost login/connection.'
                : undefined,
          })
          return
        }

        default:
          sendResponse({ ok: false, error: `Unknown message type: ${message.type}` })
      }
    } catch (err) {
      sendResponse({
        ok: false,
        error: err instanceof Error ? err.message : 'Unexpected extension error',
      })
    }
  })()
  return true
})
