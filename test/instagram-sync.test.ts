import './env'

import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { describe, test } from 'node:test'

import {
  buildCloudinaryInstagramFolder,
  buildInstagramEntityDescription,
  extractHashtagsFromCaption,
  extractIgKeyFromPublicId,
  generateEntitySlug,
  generateTagSlug,
  normalizeInstagramHandle,
  normalizeTagName,
  resolveAllowedImageMime,
  sanitizeIgKey,
  smartMatchEntity,
} from '@/lib/services/instagram-sync-utils'
import { parseDescription } from '@/lib/utils/parse-profile-description'
import {
  buildPhotoMetadata,
  DEFAULT_SETTINGS,
  findSmartEntityMatch,
  normalizeLocalhostUrl,
} from '../extensions/instagram-importer/shared/sync-helpers.js'

describe('Instagram sync backend utilities', () => {
  test('normalizeInstagramHandle parses handles, @mentions, and profile URLs', () => {
    assert.equal(normalizeInstagramHandle('@Elena_Model'), 'elena_model')
    assert.equal(
      normalizeInstagramHandle('https://www.instagram.com/lena.fit/?igsh=MzRlODBi'),
      'lena.fit'
    )
    assert.equal(normalizeInstagramHandle('https://instagram.com/p/C9xyz123/'), '')
    assert.equal(normalizeInstagramHandle('explore'), '')
  })

  test('generateEntitySlug normalizes unicode and separators cleanly', () => {
    assert.equal(generateEntitySlug('Chloé Vénus'), 'chloe-venus')
    assert.equal(generateEntitySlug('lena.fit_official'), 'lena-fit-official')
  })

  test('sanitizeIgKey and extractIgKeyFromPublicId round-trip cleanly', () => {
    const key = sanitizeIgKey('ig_C9AbCdE_2')
    assert.equal(key, 'ig_C9AbCdE_2')
    assert.equal(sanitizeIgKey('C9AbCdE_0'), 'ig_C9AbCdE_0')
    assert.equal(
      extractIgKeyFromPublicId('Home/Girls/Instagram/elena-k/ig_C9AbCdE_2'),
      'ig_C9AbCdE_2'
    )
    assert.equal(
      extractIgKeyFromPublicId('Home/Girls/Instagram/elena-k/ig_C9AbCdE_2__re_1700000000'),
      'ig_C9AbCdE_2'
    )
    assert.equal(extractIgKeyFromPublicId('Home/Girls/regular-upload-123'), null)
  })

  test('resolveAllowedImageMime validates declared MIME and header magic bytes', () => {
    const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe0])
    const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    const webpHeader = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    ])
    const htmlPayload = new Uint8Array([0x3c, 0x21, 0x44, 0x4f, 0x43]) // <!DOC

    assert.equal(resolveAllowedImageMime(jpegHeader, 'image/jpg'), 'image/jpeg')
    assert.equal(resolveAllowedImageMime(jpegHeader, ''), 'image/jpeg')
    assert.equal(resolveAllowedImageMime(pngHeader, 'application/octet-stream'), 'image/png')
    assert.equal(resolveAllowedImageMime(webpHeader, ''), 'image/webp')
    assert.equal(resolveAllowedImageMime(htmlPayload, 'text/html'), null)
  })

  test('buildInstagramEntityDescription integrates with parseDescription Links card', () => {
    const built = buildInstagramEntityDescription({
      bio: 'Fashion editorial & glamour model in Milan.',
      username: '@Sofia.V',
      fullName: 'Sofia V',
      overwriteBio: true,
    })

    assert.ok(built)
    const parsed = parseDescription(built!)
    assert.equal(parsed.text, 'Fashion editorial & glamour model in Milan.')
    assert.equal(parsed.stats['Links'], '@sofia.v (https://www.instagram.com/sofia.v/)')

    // Updating existing entity should preserve existing stats and bio without duplicating link
    const updated = buildInstagramEntityDescription({
      bio: 'New IG bio',
      username: 'sofia.v',
      fullName: 'Sofia V',
      existingDescription: 'Hair Color: Blonde\n\nExisting curated bio.',
      overwriteBio: false,
    })
    assert.ok(updated?.includes('Hair Color: Blonde'))
    assert.ok(updated?.includes('Existing curated bio.'))
    assert.ok(updated?.includes('Social: @sofia.v'))

    const secondPass = buildInstagramEntityDescription({
      bio: 'New IG bio',
      username: 'sofia.v',
      existingDescription: updated,
      overwriteBio: false,
    })
    assert.equal(secondPass, updated)
  })

  test('smartMatchEntity prioritizes @handle in bio, then slug, then name', () => {
    const entities = [
      { id: '1', name: 'Jane Doe', slug: 'jane-doe', description: 'Hair: Blonde' },
      {
        id: '2',
        name: 'Elena K',
        slug: 'elena-k',
        description: 'Official model.\n\nSocial: @elenak_official',
      },
      { id: '3', name: 'Mila S', slug: 'mila-s', description: null },
    ]

    const byHandle = smartMatchEntity({
      entities,
      username: 'elenak_official',
      fullName: 'Elena Official IG',
    })
    assert.equal(byHandle?.entity.id, '2')
    assert.equal(byHandle?.reason, 'handle-in-bio')

    const bySlug = smartMatchEntity({
      entities,
      username: 'differenthandle',
      fullName: 'Jane Doe',
    })
    assert.equal(bySlug?.entity.id, '1')
    assert.equal(bySlug?.reason, 'exact-slug')

    const byUser = smartMatchEntity({
      entities,
      username: 'mila.s',
      fullName: 'Completely Different Display',
    })
    assert.equal(byUser?.entity.id, '3')
    assert.equal(byUser?.reason, 'username-slug')
  })

  test('hashtag and folder helpers sanitize inputs cleanly', () => {
    assert.deepEqual(
      extractHashtagsFromCaption('Beach shoot #SummerVibes #summervibes #street_wear'),
      ['summervibes', 'street wear']
    )
    assert.equal(normalizeTagName('#High_Fashion'), 'high fashion')
    assert.equal(generateTagSlug('#High_Fashion'), 'high-fashion')
    assert.equal(
      buildCloudinaryInstagramFolder('Home/Girls/', 'elena-k'),
      'Home/Girls/Instagram/elena-k'
    )
  })
})

describe('Chrome extension shared helpers & MV3 package integrity', () => {
  test('normalizeLocalhostUrl normalizes port and strips trailing slash', () => {
    assert.equal(normalizeLocalhostUrl('http://localhost:3000/'), 'http://localhost:3000')
    assert.equal(normalizeLocalhostUrl('127.0.0.1:4000/admin'), 'http://127.0.0.1:4000')
    assert.equal(normalizeLocalhostUrl(''), 'http://localhost:3000')
  })

  test('buildPhotoMetadata generates clean title, SEO altText, and merged hashtags', () => {
    const meta = buildPhotoMetadata({
      item: {
        shortcode: 'C8x99Zz',
        slideIndex: 1,
        slideCount: 3,
        caption: 'Golden hour portraits in Milan #Editorial #Portrait #editorial',
        ownerUsername: 'sofia.v',
      },
      entityName: 'Sofia V',
      templateMode: 'model-caption',
      autoExtractHashtags: true,
      baseTagNames: ['Glamour'],
    })

    assert.equal(meta.title, 'Sofia V — Golden hour portraits in Milan [2/3]')
    assert.equal(meta.altText, 'Sofia V (@sofia.v) — Golden hour portraits in Milan')
    assert.deepEqual(meta.tagNames, ['glamour', 'editorial', 'portrait'])

    const customMeta = buildPhotoMetadata({
      item: {
        shortcode: 'C8x99Zz',
        slideIndex: 0,
        slideCount: 1,
        caption: 'Studio shoot',
        ownerUsername: 'sofia.v',
      },
      entityName: 'Sofia V',
      templateMode: 'custom',
      customTemplate: '{model} ({username}) #{index}',
    })
    assert.equal(customMeta.title, 'Sofia V (@sofia.v) #1')

    const clientMatch = findSmartEntityMatch(
      [{ id: '10', name: 'Sofia V', slug: 'sofia-v', description: 'Social: @sofia.v' }],
      { username: 'sofia.v', fullName: 'Sofia' }
    )
    assert.equal(clientMatch?.entity.id, '10')
  })

  test('MV3 manifest, icons, referenced files, and sidepanel CSP constraints are valid', () => {
    const extRoot = path.resolve(process.cwd(), 'extensions', 'instagram-importer')
    const manifestPath = path.join(extRoot, 'manifest.json')
    assert.ok(fs.existsSync(manifestPath), 'manifest.json exists')

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    assert.equal(manifest.manifest_version, 3)
    assert.equal(manifest.action.default_popup, undefined, 'sidePanel action must not set default_popup')
    assert.ok(manifest.permissions.includes('sidePanel'))
    assert.ok(manifest.permissions.includes('tabs'))

    // Verify all icon PNGs exist and have exact PNG IHDR dimensions
    for (const [sizeStr, relPath] of Object.entries(manifest.icons as Record<string, string>)) {
      const fullPath = path.join(extRoot, relPath)
      assert.ok(fs.existsSync(fullPath), `Missing icon file: ${relPath}`)
      const buf = fs.readFileSync(fullPath)
      assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${relPath} is not valid PNG`)
      const width = buf.readUInt32BE(16)
      const height = buf.readUInt32BE(20)
      assert.equal(width, Number(sizeStr))
      assert.equal(height, Number(sizeStr))
    }

    // Verify side panel, background SW, and content script files exist
    const referencedFiles = [
      manifest.side_panel.default_path,
      manifest.background.service_worker,
      ...manifest.content_scripts.flatMap((cs: { js?: string[]; css?: string[] }) => [
        ...(cs.js || []),
        ...(cs.css || []),
      ]),
    ]
    for (const rel of referencedFiles) {
      assert.ok(fs.existsSync(path.join(extRoot, rel)), `Missing referenced extension file: ${rel}`)
    }

    // Verify sidepanel.html obeys MV3 CSP (no inline scripts, no inline on* handlers)
    const html = fs.readFileSync(path.join(extRoot, manifest.side_panel.default_path), 'utf8')
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), false, 'sidepanel.html must have no inline <script>')
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, 'sidepanel.html must have no inline event attributes')
    assert.ok(html.includes('<meta name="color-scheme" content="light dark">'))

    // Verify Select All, batch selection controls, and all sidepanel.js $('id') references exist in HTML
    assert.equal(DEFAULT_SETTINGS.autoSelectOnScan, false)
    for (const requiredId of [
      'master-select-check',
      'select-new-btn',
      'invert-select-btn',
      'deselect-all-btn',
      'auto-select-scan-check',
      'selected-count-pill',
    ]) {
      assert.ok(html.includes(`id="${requiredId}"`), `sidepanel.html missing #${requiredId}`)
    }

    const sidepanelJs = fs.readFileSync(path.join(extRoot, 'sidepanel/sidepanel.js'), 'utf8')
    for (const match of sidepanelJs.matchAll(/\$\(\s*'([^']+)'\s*\)/g)) {
      const id = match[1]
      assert.ok(html.includes(`id="${id}"`), `sidepanel.js references #${id} not found in sidepanel.html`)
    }

    // Verify zero innerHTML assignments in extension scripts (XSS/AMO/MV3 hygiene)
    for (const scriptRel of [
      'content/ig-content.js',
      'sidepanel/sidepanel.js',
      'background/service-worker.js',
    ]) {
      const code = fs.readFileSync(path.join(extRoot, scriptRel), 'utf8')
      assert.equal(/\.innerHTML\s*=/.test(code), false, `${scriptRel} must avoid innerHTML`)
    }
  })
})
