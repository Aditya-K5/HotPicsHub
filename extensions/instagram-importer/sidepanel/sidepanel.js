import {
  buildPhotoMetadata,
  DEFAULT_SETTINGS,
  findSmartEntityMatch,
  generateEntitySlug,
  normalizeHandle,
  normalizeLocalhostUrl,
  normalizeTagName,
} from '../shared/sync-helpers.js'

const $ = (id) => document.getElementById(id)

const els = {
  connectionPill: $('connection-pill'),
  connectionLabel: $('connection-label'),
  openStudioBtn: $('open-studio-btn'),
  openSettingsBtn: $('open-settings-btn'),
  authBanner: $('auth-banner'),
  authBannerText: $('auth-banner-text'),
  openLoginBtn: $('open-login-btn'),
  retryConnectBtn: $('retry-connect-btn'),
  nonIgBanner: $('non-ig-banner'),
  openInstagramBtn: $('open-instagram-btn'),
  scanTabFallbackBtn: $('scan-tab-fallback-btn'),
  rescanBtn: $('rescan-btn'),
  autoscrollBtn: $('autoscroll-btn'),
  igAvatarImg: $('ig-avatar-img'),
  igAvatarFallback: $('ig-avatar-fallback'),
  igDisplayName: $('ig-display-name'),
  igVerifiedBadge: $('ig-verified-badge'),
  igHandleLine: $('ig-handle-line'),
  igBioPreview: $('ig-bio-preview'),
  entityMatchBadge: $('entity-match-badge'),
  entityControlsWrap: $('entity-controls-wrap'),
  entitySearch: $('entity-search'),
  entitySelect: $('entity-select'),
  entityDetailsBox: $('entity-details-box'),
  entityNameInput: $('entity-name-input'),
  entitySlugInput: $('entity-slug-input'),
  entityBioInput: $('entity-bio-input'),
  syncAvatarCheck: $('sync-avatar-check'),
  syncBioCheck: $('sync-bio-check'),
  syncEntityNowBtn: $('sync-entity-now-btn'),
  viewEntityLink: $('view-entity-link'),
  toggleMetadataBtn: $('toggle-metadata-btn'),
  metadataBody: $('metadata-body'),
  categorySelect: $('category-select'),
  toggleNewCatBtn: $('toggle-new-cat-btn'),
  newCategoryForm: $('new-category-form'),
  newCategoryInput: $('new-category-input'),
  createCatSubmitBtn: $('create-cat-submit-btn'),
  addTagForm: $('add-tag-form'),
  tagInput: $('tag-input'),
  existingTagsDatalist: $('existing-tags-datalist'),
  selectedTagsChips: $('selected-tags-chips'),
  autoHashtagsCheck: $('auto-hashtags-check'),
  autoModelTagCheck: $('auto-model-tag-check'),
  titleTemplateSelect: $('title-template-select'),
  customTemplateGroup: $('custom-template-group'),
  customTemplateInput: $('custom-template-input'),
  publishCheck: $('publish-check'),
  skipDupesCheck: $('skip-dupes-check'),
  includeVideoCoversCheck: $('include-video-covers-check'),
  visibleCount: $('visible-count'),
  selectedCountPill: $('selected-count-pill'),
  masterSelectCheck: $('master-select-check'),
  selectNewBtn: $('select-new-btn'),
  invertSelectBtn: $('invert-select-btn'),
  deselectAllBtn: $('deselect-all-btn'),
  autoSelectScanCheck: $('auto-select-scan-check'),
  emptyPhotosState: $('empty-photos-state'),
  photoGrid: $('photo-grid'),
  liveStatus: $('live-status'),
  importProgress: $('import-progress'),
  importSelectedBtn: $('import-selected-btn'),
  cancelImportBtn: $('cancel-import-btn'),
  retryFailedBtn: $('retry-failed-btn'),
  settingsDialog: $('settings-dialog'),
  settingsForm: $('settings-form'),
  closeSettingsBtn: $('close-settings-btn'),
  cancelSettingsBtn: $('cancel-settings-btn'),
  settingLocalhostUrl: $('setting-localhost-url'),
  settingConcurrency: $('setting-concurrency'),
  settingOverwriteAvatar: $('setting-overwrite-avatar'),
  settingOverwriteBio: $('setting-overwrite-bio'),
  photoEditorDialog: $('photo-editor-dialog'),
  photoEditorForm: $('photo-editor-form'),
  closePhotoEditorBtn: $('close-photo-editor-btn'),
  cancelPhotoEditorBtn: $('cancel-photo-editor-btn'),
  editorPreviewImg: $('editor-preview-img'),
  editorShortcodeBadge: $('editor-shortcode-badge'),
  editorResolutionText: $('editor-resolution-text'),
  editorTitleInput: $('editor-title-input'),
  editorAltInput: $('editor-alt-input'),
  editorTagsInput: $('editor-tags-input'),
}

const appState = {
  settings: { ...DEFAULT_SETTINGS },
  connected: false,
  bootstrap: {
    models: [],
    celebrities: [],
    creators: [],
    categories: [],
    tags: [],
    importedKeys: new Set(),
  },
  activeTabId: null,
  isInstagramTab: false,
  snapshot: null, // { pageUrl, pageType, profile, items, autoScrollRunning }
  entityType: 'model', // 'model' | 'celebrity' | 'creator' | 'none'
  selectedEntityId: '__auto__',
  entityDirtyForKey: '',
  slugManuallyEdited: false,
  selectedTagNames: [],
  filterMode: 'all', // 'all' | 'new' | 'carousel' | 'selected'
  selectedKeys: new Set(),
  lastClickedIgKey: null,
  itemOverrides: new Map(), // igKey -> { customTitle, customAltText, customTagNames }
  itemQueueStatus: new Map(), // igKey -> { status: 'uploading'|'done'|'duplicate'|'error', error?: string }
  editingIgKey: null,
  importing: false,
  cancelImport: false,
  preferBlobPreviews: false,
  previewBlobCache: new Map(), // url -> objectUrl
}

// --- Messaging & Storage Helpers ---
async function sendBg(message) {
  return chrome.runtime.sendMessage(message)
}

function setStatusText(text) {
  els.liveStatus.textContent = text
}

async function resolvePreviewUrl(url) {
  if (!url) return ''
  if (appState.previewBlobCache.has(url)) {
    return appState.previewBlobCache.get(url)
  }
  const resp = await fetch(url, { referrerPolicy: 'no-referrer' })
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
  const blob = await resp.blob()
  const objectUrl = URL.createObjectURL(blob)
  if (appState.previewBlobCache.size > 200) {
    const oldestKey = appState.previewBlobCache.keys().next().value
    if (oldestKey) {
      URL.revokeObjectURL(appState.previewBlobCache.get(oldestKey))
      appState.previewBlobCache.delete(oldestKey)
    }
  }
  appState.previewBlobCache.set(url, objectUrl)
  return objectUrl
}

function attachSafeImage(imgEl, url, fallbackEl = null) {
  if (!url) {
    imgEl.hidden = true
    if (fallbackEl) fallbackEl.hidden = false
    return
  }

  imgEl.referrerPolicy = 'no-referrer'
  const showFallback = () => {
    imgEl.hidden = true
    if (fallbackEl) fallbackEl.hidden = false
  }

  const loadViaBlob = async () => {
    try {
      const objUrl = await resolvePreviewUrl(url)
      imgEl.dataset.blobFallbackTried = '1'
      imgEl.src = objUrl
      imgEl.hidden = false
      if (fallbackEl) fallbackEl.hidden = true
    } catch {
      showFallback()
    }
  }

  if (appState.preferBlobPreviews) {
    loadViaBlob()
    return
  }

  imgEl.onerror = () => {
    if (imgEl.dataset.blobFallbackTried === '1') {
      showFallback()
      return
    }
    appState.preferBlobPreviews = true
    loadViaBlob()
  }
  imgEl.onload = () => {
    imgEl.hidden = false
    if (fallbackEl) fallbackEl.hidden = true
  }
  delete imgEl.dataset.blobFallbackTried
  imgEl.src = url
}

function getEntitiesForType(entityType = appState.entityType) {
  if (entityType === 'celebrity') return appState.bootstrap.celebrities || []
  if (entityType === 'creator') return appState.bootstrap.creators || []
  if (entityType === 'model') return appState.bootstrap.models || []
  return []
}

function getEntityDetailPath(entityType, slug) {
  if (!slug) return '/'
  if (entityType === 'celebrity') return `/celebrity/${slug}`
  if (entityType === 'creator') return `/creator/${slug}`
  return `/models/${slug}`
}

function updateSelectedEntityLink() {
  if (appState.entityType === 'none' || appState.selectedEntityId === '__auto__') {
    els.viewEntityLink.hidden = true
    return
  }
  const entity = getEntitiesForType().find((e) => e.id === appState.selectedEntityId)
  if (!entity) {
    els.viewEntityLink.hidden = true
    return
  }
  const baseUrl = normalizeLocalhostUrl(appState.settings.localhostUrl)
  els.viewEntityLink.href = `${baseUrl}${getEntityDetailPath(appState.entityType, entity.slug)}`
  els.viewEntityLink.hidden = false
}

function getVisibleItems() {
  const allItems = appState.snapshot?.items || []
  const includeVideos = els.includeVideoCoversCheck.checked
  return allItems.filter((item) => {
    if (item.isVideo && !includeVideos) return false
    const isSynced = appState.bootstrap.importedKeys.has(item.igKey)
    if (appState.filterMode === 'new' && isSynced) return false
    if (appState.filterMode === 'carousel' && !item.isCarousel && (item.slideCount || 1) <= 1) {
      return false
    }
    if (appState.filterMode === 'selected' && !appState.selectedKeys.has(item.igKey)) {
      return false
    }
    return true
  })
}

function pushSelectionToBackground() {
  if (!appState.activeTabId || !appState.isInstagramTab) return
  sendBg({
    type: 'SET_TAB_SELECTION',
    tabId: appState.activeTabId,
    source: 'sidepanel',
    pageUrl: appState.snapshot?.pageUrl || '',
    selectedKeys: Array.from(appState.selectedKeys),
  }).catch(() => {})
}

function syncSelectionToolbarUi(visible = getVisibleItems()) {
  const totalSelected = appState.selectedKeys.size
  els.selectedCountPill.textContent = `${totalSelected} selected`
  els.selectedCountPill.dataset.tone = totalSelected > 0 ? 'active' : 'neutral'

  let visibleSelectedCount = 0
  for (const item of visible) {
    if (appState.selectedKeys.has(item.igKey)) visibleSelectedCount += 1
  }

  els.masterSelectCheck.disabled = visible.length === 0
  els.masterSelectCheck.checked = visible.length > 0 && visibleSelectedCount === visible.length
  els.masterSelectCheck.indeterminate =
    visibleSelectedCount > 0 && visibleSelectedCount < visible.length

  els.selectNewBtn.disabled = visible.length === 0
  els.invertSelectBtn.disabled = visible.length === 0
  els.deselectAllBtn.disabled = totalSelected === 0
}

function updateFooterActions(visible = getVisibleItems()) {
  syncSelectionToolbarUi(visible)

  const selectedCount = appState.selectedKeys.size
  const failedCount = Array.from(appState.itemQueueStatus.values()).filter(
    (s) => s.status === 'error'
  ).length

  els.importSelectedBtn.disabled = appState.importing
  els.importSelectedBtn.textContent = appState.importing
    ? 'Importing to Localhost...'
    : `Import ${selectedCount} Photo${selectedCount === 1 ? '' : 's'} to Localhost`

  els.cancelImportBtn.hidden = !appState.importing
  els.retryFailedBtn.hidden = appState.importing || failedCount === 0
  if (failedCount > 0) {
    els.retryFailedBtn.textContent = `Retry Failed (${failedCount})`
  }
}

// --- Rendering Functions ---
function renderProfileCard() {
  const profile = appState.snapshot?.profile || null
  els.nonIgBanner.hidden = appState.isInstagramTab
  els.autoscrollBtn.setAttribute(
    'aria-pressed',
    appState.snapshot?.autoScrollRunning ? 'true' : 'false'
  )
  els.autoscrollBtn.textContent = appState.snapshot?.autoScrollRunning ? 'Stop Scroll' : 'Auto-Scroll'

  if (!profile) {
    els.igDisplayName.textContent = appState.isInstagramTab
      ? 'Inspecting Instagram page...'
      : 'No Instagram tab active'
    els.igVerifiedBadge.hidden = true
    els.igHandleLine.textContent = appState.isInstagramTab
      ? 'Open a profile or post, or scroll feed'
      : 'Switch to instagram.com'
    els.igBioPreview.textContent = ''
    els.igAvatarFallback.textContent = 'IG'
    attachSafeImage(els.igAvatarImg, '', els.igAvatarFallback)
    return
  }

  const handle = normalizeHandle(profile.username)
  const displayName = profile.fullName || (handle ? `@${handle}` : 'Instagram User')
  els.igDisplayName.textContent = displayName
  els.igVerifiedBadge.hidden = !profile.isVerified
  const followerPart =
    typeof profile.followerCount === 'number'
      ? ` · ${profile.followerCount.toLocaleString()} followers`
      : ''
  els.igHandleLine.textContent = `${handle ? `@${handle}` : ''}${followerPart}`
  els.igBioPreview.textContent = profile.bio || ''

  const initials = displayName
    .replace(/[^A-Za-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')
  els.igAvatarFallback.textContent = initials || 'IG'
  attachSafeImage(els.igAvatarImg, profile.avatarUrl || '', els.igAvatarFallback)
}

function renderEntityControls(forceMatch = false) {
  const isNone = appState.entityType === 'none'
  els.entityControlsWrap.hidden = isNone
  if (isNone) {
    els.entityMatchBadge.textContent = 'Unassigned'
    els.entityMatchBadge.dataset.tone = 'neutral'
    return
  }

  const query = els.entitySearch.value.trim().toLowerCase()
  const entities = getEntitiesForType()
  const profile = appState.snapshot?.profile || null

  // Recompute auto-match when requested or switching profile/type
  const profileKey = `${appState.entityType}:${profile?.username || ''}:${profile?.fullName || ''}`
  if (forceMatch || (appState.entityDirtyForKey !== profileKey && !appState.slugManuallyEdited)) {
    appState.entityDirtyForKey = profileKey
    const match = appState.settings.autoMatchEntity
      ? findSmartEntityMatch(entities, profile)
      : null

    if (match) {
      appState.selectedEntityId = match.entity.id
      els.entityNameInput.value = match.entity.name
      els.entitySlugInput.value = match.entity.slug
      els.entityBioInput.value = profile?.bio || match.entity.description || ''
      els.entityMatchBadge.textContent =
        match.reason === 'handle-in-bio'
          ? 'Matched (@handle)'
          : match.reason === 'exact-slug'
            ? 'Matched (slug)'
            : 'Matched'
      els.entityMatchBadge.dataset.tone = 'matched'
    } else {
      appState.selectedEntityId = '__auto__'
      const defaultName = profile?.fullName || (profile?.username ? `@${profile.username}` : '')
      els.entityNameInput.value = defaultName.replace(/^@+/, '')
      els.entitySlugInput.value = generateEntitySlug(
        defaultName || profile?.username || ''
      )
      els.entityBioInput.value = profile?.bio || ''
      els.entityMatchBadge.textContent = profile ? 'Will Create New' : 'Auto-Match'
      els.entityMatchBadge.dataset.tone = profile ? 'create' : 'neutral'
    }
  }

  const filtered = entities.filter(
    (e) =>
      !query ||
      e.name.toLowerCase().includes(query) ||
      e.slug.toLowerCase().includes(query) ||
      String(e.description || '').toLowerCase().includes(query)
  )

  const prevSelected = appState.selectedEntityId
  els.entitySelect.replaceChildren()

  const autoOpt = document.createElement('option')
  autoOpt.value = '__auto__'
  autoOpt.textContent = '+ Auto-Create / Match from Instagram'
  els.entitySelect.appendChild(autoOpt)

  for (const entity of filtered) {
    const opt = document.createElement('option')
    opt.value = entity.id
    opt.textContent = `${entity.name} (${entity.slug})`
    els.entitySelect.appendChild(opt)
  }

  if (prevSelected !== '__auto__' && filtered.some((e) => e.id === prevSelected)) {
    els.entitySelect.value = prevSelected
  } else {
    els.entitySelect.value = '__auto__'
    if (prevSelected !== '__auto__' && !query) {
      appState.selectedEntityId = '__auto__'
    }
  }

  updateSelectedEntityLink()
}

function renderTaxonomyControls() {
  const prevCat = els.categorySelect.value || appState.settings.defaultCategoryId || ''
  els.categorySelect.replaceChildren()

  const uncat = document.createElement('option')
  uncat.value = ''
  uncat.textContent = 'Uncategorized'
  els.categorySelect.appendChild(uncat)

  for (const cat of appState.bootstrap.categories || []) {
    const opt = document.createElement('option')
    opt.value = cat.id
    opt.textContent = cat.name
    els.categorySelect.appendChild(opt)
  }

  if (prevCat && (appState.bootstrap.categories || []).some((c) => c.id === prevCat)) {
    els.categorySelect.value = prevCat
  }

  els.existingTagsDatalist.replaceChildren()
  for (const tag of appState.bootstrap.tags || []) {
    const opt = document.createElement('option')
    opt.value = tag.name
    els.existingTagsDatalist.appendChild(opt)
  }

  renderTagChips()
}

function renderTagChips() {
  els.selectedTagsChips.replaceChildren()
  for (const tagName of appState.selectedTagNames) {
    const chip = document.createElement('button')
    chip.type = 'button'
    chip.className = 'tag-chip'
    chip.setAttribute('aria-label', `Remove tag ${tagName}`)
    chip.textContent = `#${tagName} ✕`
    chip.addEventListener('click', () => {
      appState.selectedTagNames = appState.selectedTagNames.filter((t) => t !== tagName)
      renderTagChips()
    })
    els.selectedTagsChips.appendChild(chip)
  }
}

function applySidePanelRangeOrToggle(igKey, shouldSelect, isShiftKey) {
  const visible = getVisibleItems()
  let usedRange = false

  if (isShiftKey && appState.lastClickedIgKey && appState.lastClickedIgKey !== igKey) {
    const idxA = visible.findIndex((it) => it.igKey === appState.lastClickedIgKey)
    const idxB = visible.findIndex((it) => it.igKey === igKey)
    if (idxA !== -1 && idxB !== -1) {
      const start = Math.min(idxA, idxB)
      const end = Math.max(idxA, idxB)
      for (let i = start; i <= end; i += 1) {
        if (shouldSelect) {
          appState.selectedKeys.add(visible[i].igKey)
        } else {
          appState.selectedKeys.delete(visible[i].igKey)
        }
      }
      usedRange = true
    }
  }

  if (!usedRange) {
    if (shouldSelect) {
      appState.selectedKeys.add(igKey)
    } else {
      appState.selectedKeys.delete(igKey)
    }
  }

  appState.lastClickedIgKey = igKey
  pushSelectionToBackground()

  if (appState.filterMode === 'selected' || usedRange) {
    renderPhotoGrid()
  } else {
    updateFooterActions(visible)
  }
}

function renderPhotoGrid() {
  const visible = getVisibleItems()
  els.visibleCount.textContent = String(visible.length)

  if (visible.length === 0) {
    els.photoGrid.hidden = true
    els.emptyPhotosState.hidden = false
    updateFooterActions(visible)
    return
  }

  els.emptyPhotosState.hidden = true
  els.photoGrid.hidden = false
  els.photoGrid.replaceChildren()

  for (const item of visible) {
    const isSynced = appState.bootstrap.importedKeys.has(item.igKey)
    const queueInfo = appState.itemQueueStatus.get(item.igKey)
    const isChecked = appState.selectedKeys.has(item.igKey)

    const card = document.createElement('div')
    card.className = 'photo-card'
    card.dataset.igKey = item.igKey
    if (isSynced) card.dataset.imported = 'true'

    const img = document.createElement('img')
    img.className = 'photo-thumb'
    img.alt = item.alt || item.caption?.slice(0, 60) || `Instagram photo ${item.shortcode}`
    img.loading = 'lazy'
    attachSafeImage(img, item.thumbUrl || item.imageUrl)
    card.appendChild(img)

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.className = 'photo-select-check'
    checkbox.checked = isChecked
    checkbox.setAttribute('aria-label', `Select photo ${item.shortcode} slide ${(item.slideIndex || 0) + 1}`)
    checkbox.addEventListener('click', (ev) => {
      ev.stopPropagation()
      applySidePanelRangeOrToggle(item.igKey, checkbox.checked, ev.shiftKey)
    })
    card.appendChild(checkbox)

    const topRight = document.createElement('div')
    topRight.className = 'photo-top-right'

    if ((item.slideCount || 1) > 1) {
      const slideBadge = document.createElement('span')
      slideBadge.className = 'card-badge'
      slideBadge.textContent = `${(item.slideIndex || 0) + 1}/${item.slideCount}`
      topRight.appendChild(slideBadge)
    }

    if (queueInfo?.status === 'uploading') {
      const st = document.createElement('span')
      st.className = 'card-badge card-badge-uploading'
      st.textContent = 'Uploading...'
      topRight.appendChild(st)
    } else if (queueInfo?.status === 'error') {
      const st = document.createElement('span')
      st.className = 'card-badge card-badge-error'
      st.textContent = 'Error'
      st.title = queueInfo.error || 'Import failed'
      topRight.appendChild(st)
    } else if (isSynced || queueInfo?.status === 'done' || queueInfo?.status === 'duplicate') {
      const st = document.createElement('span')
      st.className = 'card-badge card-badge-synced'
      st.textContent = '✓ Synced'
      topRight.appendChild(st)
    }

    card.appendChild(topRight)

    const bottomBar = document.createElement('div')
    bottomBar.className = 'photo-bottom-bar'

    const resSpan = document.createElement('span')
    resSpan.className = 'res-tag'
    resSpan.textContent =
      item.width && item.height ? `${item.width}×${item.height}` : `@${item.ownerUsername || 'ig'}`
    bottomBar.appendChild(resSpan)

    const editBtn = document.createElement('button')
    editBtn.type = 'button'
    editBtn.className = 'photo-edit-btn'
    editBtn.title = 'Customize title, alt text, and tags'
    editBtn.setAttribute('aria-label', `Edit metadata for photo ${item.shortcode}`)
    editBtn.textContent = '✎'
    editBtn.addEventListener('click', (ev) => {
      ev.stopPropagation()
      openPhotoEditor(item)
    })
    bottomBar.appendChild(editBtn)
    card.appendChild(bottomBar)

    card.addEventListener('click', (ev) => {
      if (ev.target === checkbox || ev.target === editBtn) return
      const nextChecked = !appState.selectedKeys.has(item.igKey)
      checkbox.checked = nextChecked
      applySidePanelRangeOrToggle(item.igKey, nextChecked, ev.shiftKey)
    })

    els.photoGrid.appendChild(card)
  }

  updateFooterActions(visible)
}

// --- Connection & Scanning ---
async function connectLocalhost() {
  els.connectionPill.dataset.status = 'checking'
  els.connectionLabel.textContent = 'Connecting...'
  els.authBanner.hidden = true

  try {
    const resp = await sendBg({
      type: 'LOCALHOST_BOOTSTRAP',
      localhostUrl: appState.settings.localhostUrl,
    })
    if (!resp?.ok || !resp.data) {
      throw new Error(resp?.error || 'Could not reach localhost')
    }

    const d = resp.data
    appState.connected = true
    appState.bootstrap = {
      models: d.models || [],
      celebrities: d.celebrities || [],
      creators: d.creators || [],
      categories: d.categories || [],
      tags: d.tags || [],
      importedKeys: new Set(d.importedKeys || []),
    }

    els.connectionPill.dataset.status = 'connected'
    els.connectionLabel.textContent = `Localhost Ready (${d.models?.length ?? 0})`
    els.authBanner.hidden = true

    renderEntityControls(true)
    renderTaxonomyControls()
    renderPhotoGrid()
    setStatusText('Connected to HotPicsHub localhost.')
  } catch (err) {
    appState.connected = false
    els.connectionPill.dataset.status = 'error'
    els.connectionLabel.textContent = 'Sign In Needed'
    const msg = err instanceof Error ? err.message : 'Unable to reach localhost server'
    els.authBannerText.textContent = `${msg} (${appState.settings.localhostUrl})`
    els.authBanner.hidden = false
    setStatusText(`Localhost connection issue: ${msg}`)
  }
}

async function scanActiveTab(autoSelectNew = false) {
  try {
    const resp = await sendBg({ type: 'SCAN_ACTIVE_TAB' })
    if (!resp?.ok) {
      setStatusText(resp?.error || 'Unable to inspect active tab')
      return
    }

    appState.activeTabId = resp.tabId
    appState.isInstagramTab = Boolean(resp.isInstagram)
    appState.snapshot = resp.snapshot || null
    appState.selectedKeys = new Set(Array.isArray(resp.selectedKeys) ? resp.selectedKeys : [])

    if (autoSelectNew && appState.snapshot?.items) {
      let changed = false
      const includeVideos = els.includeVideoCoversCheck.checked
      for (const item of appState.snapshot.items) {
        if ((includeVideos || !item.isVideo) && !appState.bootstrap.importedKeys.has(item.igKey)) {
          if (!appState.selectedKeys.has(item.igKey)) {
            appState.selectedKeys.add(item.igKey)
            changed = true
          }
        }
      }
      if (changed) pushSelectionToBackground()
    }

    renderProfileCard()
    renderEntityControls(true)
    renderPhotoGrid()
  } catch (err) {
    setStatusText(err instanceof Error ? err.message : 'Failed to scan tab')
  }
}

// --- Entity Sync ---
async function performEntitySync(overrideMissingOnly = true) {
  if (appState.entityType === 'none') {
    return { entityType: 'none', entity: null }
  }

  const profile = appState.snapshot?.profile || null
  const customName = els.entityNameInput.value.trim()
  const customSlug = els.entitySlugInput.value.trim()
  const customBio = els.entityBioInput.value.trim()

  const payload = {
    entityType: appState.entityType,
    entityId: appState.selectedEntityId !== '__auto__' ? appState.selectedEntityId : null,
    name: customName || profile?.fullName || (profile?.username ? `@${profile.username}` : ''),
    slug: customSlug,
    username: profile?.username || '',
    bio: els.syncBioCheck.checked ? customBio : '',
    avatarUrl: els.syncAvatarCheck.checked ? profile?.avatarUrl || '' : '',
    matchExisting: appState.selectedEntityId === '__auto__',
    updateName: false,
    overwriteAvatar: Boolean(appState.settings.overwriteAvatar) && !overrideMissingOnly,
    overwriteBio: Boolean(appState.settings.overwriteBio) && !overrideMissingOnly,
    syncAvatar: els.syncAvatarCheck.checked,
  }

  const resp = await sendBg({
    type: 'LOCALHOST_SYNC_ENTITY',
    localhostUrl: appState.settings.localhostUrl,
    payload,
  })
  if (!resp?.ok || !resp.result?.entity) {
    throw new Error(resp?.error || 'Failed to sync profile to localhost')
  }

  const synced = resp.result
  const listKey =
    synced.entityType === 'celebrity'
      ? 'celebrities'
      : synced.entityType === 'creator'
        ? 'creators'
        : 'models'
  const list = [...(appState.bootstrap[listKey] || [])]
  const idx = list.findIndex((e) => e.id === synced.entity.id)
  if (idx >= 0) {
    list[idx] = synced.entity
  } else {
    list.push(synced.entity)
    list.sort((a, b) => a.name.localeCompare(b.name))
  }
  appState.bootstrap[listKey] = list
  appState.selectedEntityId = synced.entity.id
  els.entityNameInput.value = synced.entity.name
  els.entitySlugInput.value = synced.entity.slug
  els.entityMatchBadge.textContent =
    synced.action === 'created' ? 'Created Profile' : 'Synced Profile'
  els.entityMatchBadge.dataset.tone = 'matched'
  renderEntityControls(false)

  return synced
}

// --- Batch Import Engine ---
async function runImportBatch(targetKeys) {
  if (appState.importing || targetKeys.length === 0) return

  appState.importing = true
  appState.cancelImport = false
  els.importProgress.hidden = false
  els.importProgress.value = 0
  els.importProgress.max = targetKeys.length
  updateFooterActions()

  try {
    setStatusText('Syncing target profile to localhost...')
    let assignedEntity = null
    if (appState.entityType !== 'none') {
      const syncOut = await performEntitySync(true)
      assignedEntity = syncOut.entity
    }

    const itemsByKey = new Map(
      (appState.snapshot?.items || []).map((item) => [item.igKey, item])
    )
    const queue = targetKeys.map((k) => itemsByKey.get(k)).filter(Boolean)

    if (queue.length === 0) {
      setStatusText('No valid selected photos found.')
      return
    }

    const baseTags = [...appState.selectedTagNames]
    if (els.autoModelTagCheck.checked && assignedEntity?.name) {
      const mTag = normalizeTagName(assignedEntity.name)
      if (mTag && !baseTags.includes(mTag)) baseTags.push(mTag)
    }

    const concurrency = Math.max(1, Math.min(4, Number(appState.settings.uploadConcurrency) || 2))
    let completed = 0
    let uploaded = 0
    let duplicates = 0
    let failed = 0
    let cursor = 0

    const worker = async () => {
      while (cursor < queue.length && !appState.cancelImport) {
        const item = queue[cursor]
        cursor += 1

        appState.itemQueueStatus.set(item.igKey, { status: 'uploading' })
        renderPhotoGrid()

        const override = appState.itemOverrides.get(item.igKey) || {}
        const meta = buildPhotoMetadata({
          item: { ...item, ...override },
          entityName: assignedEntity?.name || els.entityNameInput.value.trim(),
          username: appState.snapshot?.profile?.username || item.ownerUsername,
          templateMode: els.titleTemplateSelect.value,
          customTemplate: els.customTemplateInput.value,
          autoExtractHashtags: els.autoHashtagsCheck.checked,
          baseTagNames: baseTags,
        })

        try {
          const resp = await sendBg({
            type: 'LOCALHOST_IMPORT_PHOTO',
            localhostUrl: appState.settings.localhostUrl,
            job: {
              imageUrl: item.imageUrl,
              igKey: item.igKey,
              title: meta.title,
              altText: meta.altText,
              description: meta.description,
              categoryId: els.categorySelect.value || null,
              modelId: appState.entityType === 'model' ? assignedEntity?.id || null : null,
              celebrityId: appState.entityType === 'celebrity' ? assignedEntity?.id || null : null,
              creatorId: appState.entityType === 'creator' ? assignedEntity?.id || null : null,
              tagNames: meta.tagNames,
              isPublished: els.publishCheck.checked,
              skipDuplicates: els.skipDupesCheck.checked,
            },
          })

          if (!resp?.ok) {
            throw new Error(resp?.error || 'Upload rejected by localhost')
          }

          const finalKey = resp.result?.igKey || item.igKey
          if (finalKey) appState.bootstrap.importedKeys.add(finalKey)

          if (resp.result?.duplicate) {
            duplicates += 1
            appState.itemQueueStatus.set(item.igKey, { status: 'duplicate' })
          } else {
            uploaded += 1
            appState.selectedKeys.delete(item.igKey)
            appState.itemQueueStatus.set(item.igKey, { status: 'done' })
          }
        } catch (err) {
          failed += 1
          appState.itemQueueStatus.set(item.igKey, {
            status: 'error',
            error: err instanceof Error ? err.message : 'Upload failed',
          })
        } finally {
          completed += 1
          els.importProgress.value = completed
          setStatusText(
            `Processed ${completed}/${queue.length} · ${uploaded} uploaded, ${duplicates} skipped, ${failed} failed`
          )
          renderPhotoGrid()
        }
      }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, () => worker()))

    const finalNote = appState.cancelImport
      ? `Stopped early: ${uploaded} uploaded, ${duplicates} skipped, ${failed} failed.`
      : `Sync finished: ${uploaded} uploaded${duplicates ? `, ${duplicates} already synced` : ''}${failed ? `, ${failed} failed` : ''}.`
    setStatusText(finalNote)
  } catch (err) {
    setStatusText(err instanceof Error ? err.message : 'Batch sync failed')
  } finally {
    appState.importing = false
    els.importProgress.hidden = true
    pushSelectionToBackground()
    updateFooterActions()
    renderPhotoGrid()
  }
}

// --- Modal Dialogs ---
function openPhotoEditor(item) {
  appState.editingIgKey = item.igKey
  const override = appState.itemOverrides.get(item.igKey) || {}
  els.editorShortcodeBadge.textContent = item.igKey
  els.editorResolutionText.textContent =
    item.width && item.height ? `${item.width} × ${item.height} px` : 'Auto resolution'
  els.editorTitleInput.value = override.customTitle || ''
  els.editorAltInput.value = override.customAltText || ''
  els.editorTagsInput.value = Array.isArray(override.customTagNames)
    ? override.customTagNames.join(', ')
    : ''
  attachSafeImage(els.editorPreviewImg, item.thumbUrl || item.imageUrl)
  els.photoEditorDialog.showModal()
}

async function persistFormSettings() {
  const saved = await sendBg({
    type: 'SAVE_SETTINGS',
    settings: {
      defaultEntityType: appState.entityType,
      defaultCategoryId: els.categorySelect.value || '',
      autoExtractHashtags: els.autoHashtagsCheck.checked,
      syncAvatar: els.syncAvatarCheck.checked,
      syncBio: els.syncBioCheck.checked,
      isPublished: els.publishCheck.checked,
      skipDuplicates: els.skipDupesCheck.checked,
      includeVideoCovers: els.includeVideoCoversCheck.checked,
      autoSelectOnScan: els.autoSelectScanCheck.checked,
      titleTemplateMode: els.titleTemplateSelect.value,
      customTitleTemplate: els.customTemplateInput.value,
    },
  })
  if (saved?.ok && saved.settings) {
    appState.settings = saved.settings
  }
}

// --- Wire Up UI Events ---
function bindEvents() {
  els.connectionPill.addEventListener('click', () => connectLocalhost())
  els.retryConnectBtn.addEventListener('click', () => connectLocalhost())

  els.openStudioBtn.addEventListener('click', () => {
    const baseUrl = normalizeLocalhostUrl(appState.settings.localhostUrl)
    chrome.tabs.create({ url: `${baseUrl}/admin/instagram` })
  })

  els.openLoginBtn.addEventListener('click', () => {
    const baseUrl = normalizeLocalhostUrl(appState.settings.localhostUrl)
    chrome.tabs.create({ url: `${baseUrl}/login?redirectTo=/admin/instagram` })
  })

  els.openInstagramBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://www.instagram.com/' })
  })

  els.rescanBtn.addEventListener('click', () => scanActiveTab(false))
  els.scanTabFallbackBtn.addEventListener('click', () => scanActiveTab(false))

  els.autoscrollBtn.addEventListener('click', async () => {
    if (!appState.activeTabId) return
    const running = Boolean(appState.snapshot?.autoScrollRunning)
    await chrome.tabs
      .sendMessage(appState.activeTabId, {
        type: running ? 'STOP_AUTO_SCROLL' : 'START_AUTO_SCROLL',
      })
      .catch(() => {})
  })

  document.querySelectorAll('input[name="entityType"]').forEach((radio) => {
    radio.addEventListener('change', async () => {
      appState.entityType = radio.value
      appState.slugManuallyEdited = false
      renderEntityControls(true)
      await persistFormSettings()
    })
  })

  els.entitySearch.addEventListener('input', () => renderEntityControls(false))

  els.entitySelect.addEventListener('change', () => {
    appState.selectedEntityId = els.entitySelect.value
    const profile = appState.snapshot?.profile || null
    if (appState.selectedEntityId === '__auto__') {
      const fallbackName = profile?.fullName || (profile?.username ? `@${profile.username}` : '')
      els.entityNameInput.value = fallbackName.replace(/^@+/, '')
      els.entitySlugInput.value = generateEntitySlug(fallbackName || profile?.username || '')
      els.entityBioInput.value = profile?.bio || ''
      els.entityMatchBadge.textContent = 'Will Create New'
      els.entityMatchBadge.dataset.tone = 'create'
    } else {
      const entity = getEntitiesForType().find((e) => e.id === appState.selectedEntityId)
      if (entity) {
        els.entityNameInput.value = entity.name
        els.entitySlugInput.value = entity.slug
        els.entityBioInput.value = profile?.bio || entity.description || ''
        els.entityMatchBadge.textContent = 'Selected'
        els.entityMatchBadge.dataset.tone = 'matched'
      }
    }
    updateSelectedEntityLink()
  })

  els.entityNameInput.addEventListener('input', () => {
    if (appState.selectedEntityId === '__auto__' && !appState.slugManuallyEdited) {
      els.entitySlugInput.value = generateEntitySlug(els.entityNameInput.value)
    }
  })

  els.entitySlugInput.addEventListener('input', () => {
    appState.slugManuallyEdited = true
  })

  els.syncEntityNowBtn.addEventListener('click', async () => {
    els.syncEntityNowBtn.disabled = true
    els.syncEntityNowBtn.textContent = 'Syncing Profile...'
    try {
      const synced = await performEntitySync(false)
      setStatusText(
        `${synced.action === 'created' ? 'Created' : 'Synced'} profile "${synced.entity.name}" on localhost.`
      )
    } catch (err) {
      setStatusText(err instanceof Error ? err.message : 'Profile sync failed')
    } finally {
      els.syncEntityNowBtn.disabled = false
      els.syncEntityNowBtn.textContent = 'Sync Profile to Localhost'
    }
  })

  els.toggleMetadataBtn.addEventListener('click', () => {
    const expanded = els.toggleMetadataBtn.getAttribute('aria-expanded') === 'true'
    els.toggleMetadataBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true')
    els.toggleMetadataBtn.textContent = expanded ? 'Expand' : 'Collapse'
    els.metadataBody.hidden = expanded
  })

  els.categorySelect.addEventListener('change', () => persistFormSettings())

  els.toggleNewCatBtn.addEventListener('click', () => {
    els.newCategoryForm.hidden = !els.newCategoryForm.hidden
    if (!els.newCategoryForm.hidden) {
      els.newCategoryInput.focus()
    }
  })

  els.newCategoryForm.addEventListener('submit', async (ev) => {
    ev.preventDefault()
    const name = els.newCategoryInput.value.trim()
    if (!name) return
    els.createCatSubmitBtn.disabled = true
    els.createCatSubmitBtn.textContent = 'Saving...'
    try {
      const resp = await sendBg({
        type: 'LOCALHOST_CREATE_CATEGORY',
        localhostUrl: appState.settings.localhostUrl,
        name,
      })
      if (!resp?.ok || !resp.result?.category) {
        throw new Error(resp?.error || 'Could not create category')
      }
      const cat = resp.result.category
      if (!appState.bootstrap.categories.some((c) => c.id === cat.id)) {
        appState.bootstrap.categories.push(cat)
        appState.bootstrap.categories.sort((a, b) => a.name.localeCompare(b.name))
      }
      renderTaxonomyControls()
      els.categorySelect.value = cat.id
      els.newCategoryInput.value = ''
      els.newCategoryForm.hidden = true
      await persistFormSettings()
      setStatusText(`Category "${cat.name}" ready.`)
    } catch (err) {
      setStatusText(err instanceof Error ? err.message : 'Category creation failed')
    } finally {
      els.createCatSubmitBtn.disabled = false
      els.createCatSubmitBtn.textContent = 'Add'
    }
  })

  els.addTagForm.addEventListener('submit', (ev) => {
    ev.preventDefault()
    const raw = els.tagInput.value.trim()
    if (!raw) return
    for (const piece of raw.split(',')) {
      const clean = normalizeTagName(piece)
      if (clean && !appState.selectedTagNames.includes(clean)) {
        appState.selectedTagNames.push(clean)
      }
    }
    els.tagInput.value = ''
    renderTagChips()
  })

  els.titleTemplateSelect.addEventListener('change', () => {
    els.customTemplateGroup.hidden = els.titleTemplateSelect.value !== 'custom'
    persistFormSettings()
  })

  for (const toggle of [
    els.autoHashtagsCheck,
    els.syncAvatarCheck,
    els.syncBioCheck,
    els.publishCheck,
    els.skipDupesCheck,
    els.includeVideoCoversCheck,
    els.autoSelectScanCheck,
    els.customTemplateInput,
  ]) {
    toggle.addEventListener('change', () => {
      if (toggle === els.includeVideoCoversCheck) renderPhotoGrid()
      persistFormSettings()
    })
  }

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      appState.filterMode = chip.dataset.filter || 'all'
      document.querySelectorAll('.filter-chip').forEach((other) => {
        other.setAttribute('aria-pressed', other === chip ? 'true' : 'false')
      })
      renderPhotoGrid()
    })
  })

  els.masterSelectCheck.addEventListener('change', () => {
    const visible = getVisibleItems()
    if (visible.length === 0) return
    const allSelected = visible.every((item) => appState.selectedKeys.has(item.igKey))
    if (allSelected) {
      for (const item of visible) {
        appState.selectedKeys.delete(item.igKey)
      }
    } else {
      for (const item of visible) {
        appState.selectedKeys.add(item.igKey)
      }
    }
    pushSelectionToBackground()
    renderPhotoGrid()
  })

  els.selectNewBtn.addEventListener('click', () => {
    for (const item of getVisibleItems()) {
      if (!appState.bootstrap.importedKeys.has(item.igKey)) {
        appState.selectedKeys.add(item.igKey)
      }
    }
    pushSelectionToBackground()
    renderPhotoGrid()
  })

  els.invertSelectBtn.addEventListener('click', () => {
    for (const item of getVisibleItems()) {
      if (appState.selectedKeys.has(item.igKey)) {
        appState.selectedKeys.delete(item.igKey)
      } else {
        appState.selectedKeys.add(item.igKey)
      }
    }
    pushSelectionToBackground()
    renderPhotoGrid()
  })

  els.deselectAllBtn.addEventListener('click', () => {
    appState.selectedKeys.clear()
    appState.lastClickedIgKey = null
    pushSelectionToBackground()
    renderPhotoGrid()
  })

  els.importSelectedBtn.addEventListener('click', async () => {
    if (appState.selectedKeys.size === 0) {
      setStatusText('Select one or more photos first.')
      return
    }
    await runImportBatch(Array.from(appState.selectedKeys))
  })

  els.cancelImportBtn.addEventListener('click', () => {
    appState.cancelImport = true
    setStatusText('Stopping queue after active uploads...')
  })

  els.retryFailedBtn.addEventListener('click', async () => {
    const failedKeys = Array.from(appState.itemQueueStatus.entries())
      .filter(([, st]) => st.status === 'error')
      .map(([k]) => k)
    await runImportBatch(failedKeys)
  })

  // Settings Dialog
  els.openSettingsBtn.addEventListener('click', () => {
    els.settingLocalhostUrl.value = appState.settings.localhostUrl
    els.settingConcurrency.value = String(appState.settings.uploadConcurrency || 2)
    els.settingOverwriteAvatar.checked = Boolean(appState.settings.overwriteAvatar)
    els.settingOverwriteBio.checked = Boolean(appState.settings.overwriteBio)
    els.settingsDialog.showModal()
  })

  els.closeSettingsBtn.addEventListener('click', () => els.settingsDialog.close())
  els.cancelSettingsBtn.addEventListener('click', () => els.settingsDialog.close())

  els.settingsForm.addEventListener('submit', async (ev) => {
    ev.preventDefault()
    const nextUrl = normalizeLocalhostUrl(els.settingLocalhostUrl.value)
    const nextConc = Math.max(1, Math.min(4, Number(els.settingConcurrency.value) || 2))
    const resp = await sendBg({
      type: 'SAVE_SETTINGS',
      settings: {
        localhostUrl: nextUrl,
        uploadConcurrency: nextConc,
        overwriteAvatar: els.settingOverwriteAvatar.checked,
        overwriteBio: els.settingOverwriteBio.checked,
      },
    })
    if (resp?.ok && resp.settings) {
      appState.settings = resp.settings
    }
    els.settingsDialog.close()
    await connectLocalhost()
  })

  // Photo Metadata Editor Dialog
  els.closePhotoEditorBtn.addEventListener('click', () => els.photoEditorDialog.close())
  els.cancelPhotoEditorBtn.addEventListener('click', () => els.photoEditorDialog.close())

  els.photoEditorForm.addEventListener('submit', (ev) => {
    ev.preventDefault()
    const key = appState.editingIgKey
    if (!key) return
    const extraTags = els.editorTagsInput.value
      .split(',')
      .map((t) => normalizeTagName(t))
      .filter(Boolean)
    appState.itemOverrides.set(key, {
      customTitle: els.editorTitleInput.value.trim(),
      customAltText: els.editorAltInput.value.trim(),
      customTagNames: extraTags,
    })
    els.photoEditorDialog.close()
    setStatusText(`Saved metadata override for ${key}.`)
  })

  // Background & Tab Listeners
  chrome.runtime.onMessage.addListener((message) => {
    if (!message || typeof message.type !== 'string') return
    if (message.type === 'TAB_SNAPSHOT_UPDATED' && message.tabId === appState.activeTabId) {
      appState.snapshot = message.snapshot
      renderProfileCard()
      renderEntityControls(false)
      renderPhotoGrid()
    }
    if (
      message.type === 'TAB_SELECTION_UPDATED' &&
      message.tabId === appState.activeTabId &&
      message.source !== 'sidepanel'
    ) {
      appState.selectedKeys = new Set(Array.isArray(message.selectedKeys) ? message.selectedKeys : [])
      renderPhotoGrid()
    }
    if (message.type === 'PHOTO_IMPORTED' && message.igKey) {
      appState.bootstrap.importedKeys.add(message.igKey)
      renderPhotoGrid()
    }
  })

  try {
    chrome.storage?.onChanged?.addListener((changes, areaName) => {
      if (areaName !== 'local' || !changes.hph_settings?.newValue) return
      const next = changes.hph_settings.newValue
      appState.settings = { ...appState.settings, ...next }
      els.autoSelectScanCheck.checked = Boolean(next.autoSelectOnScan)
    })
  } catch {
    // Non-blocking
  }

  chrome.tabs.onActivated.addListener(async () => {
    appState.itemQueueStatus.clear()
    appState.lastClickedIgKey = null
    appState.slugManuallyEdited = false
    await scanActiveTab(false)
  })

  chrome.tabs.onUpdated.addListener(async (tabId, changeInfo) => {
    if (tabId === appState.activeTabId && (changeInfo.status === 'complete' || changeInfo.url)) {
      if (changeInfo.url) {
        appState.itemQueueStatus.clear()
        appState.lastClickedIgKey = null
        appState.slugManuallyEdited = false
      }
      await scanActiveTab(false)
    }
  })
}

// --- Boot ---
async function init() {
  const settingsResp = await sendBg({ type: 'GET_SETTINGS' })
  if (settingsResp?.ok && settingsResp.settings) {
    appState.settings = { ...DEFAULT_SETTINGS, ...settingsResp.settings }
  }

  appState.entityType = appState.settings.defaultEntityType || 'model'
  const targetRadio = document.querySelector(
    `input[name="entityType"][value="${appState.entityType}"]`
  )
  if (targetRadio) targetRadio.checked = true

  els.autoHashtagsCheck.checked = appState.settings.autoExtractHashtags !== false
  els.syncAvatarCheck.checked = appState.settings.syncAvatar !== false
  els.syncBioCheck.checked = appState.settings.syncBio !== false
  els.publishCheck.checked = appState.settings.isPublished !== false
  els.skipDupesCheck.checked = appState.settings.skipDuplicates !== false
  els.includeVideoCoversCheck.checked = Boolean(appState.settings.includeVideoCovers)
  els.autoSelectScanCheck.checked = Boolean(appState.settings.autoSelectOnScan)
  els.titleTemplateSelect.value = appState.settings.titleTemplateMode || 'model-caption'
  els.customTemplateInput.value =
    appState.settings.customTitleTemplate || DEFAULT_SETTINGS.customTitleTemplate
  els.customTemplateGroup.hidden = els.titleTemplateSelect.value !== 'custom'

  bindEvents()

  await Promise.all([connectLocalhost(), scanActiveTab(false)])
}

init()
