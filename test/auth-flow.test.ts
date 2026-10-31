import test from 'node:test'
import assert from 'node:assert/strict'
import { sanitizeRedirectUrl as sanitizeRedirect } from '../lib/auth-redirect'

test('Authentication Flow - Redirection Security & Sanitization', async (t) => {
  await t.test('allows valid relative internal paths', async () => {
    assert.equal(await sanitizeRedirect('/favorites'), '/favorites')
    assert.equal(await sanitizeRedirect('/creator/eva-elfie'), '/creator/eva-elfie')
    assert.equal(await sanitizeRedirect('/admin/upload'), '/admin/upload')
    assert.equal(await sanitizeRedirect('/photo/123?tab=info'), '/photo/123?tab=info')
  })

  await t.test('blocks protocol-relative URLs (open redirect vector //evil.com)', async () => {
    assert.equal(await sanitizeRedirect('//evil.com'), '/')
    assert.equal(await sanitizeRedirect('//google.com/phishing'), '/')
  })

  await t.test('blocks absolute external URLs', async () => {
    assert.equal(await sanitizeRedirect('https://malicious.example.com'), '/')
    assert.equal(await sanitizeRedirect('http://attacker.com/steal-token'), '/')
    assert.equal(await sanitizeRedirect('javascript:alert(1)'), '/')
  })

  await t.test('handles empty or missing parameters gracefully', async () => {
    assert.equal(await sanitizeRedirect(''), '/')
    assert.equal(await sanitizeRedirect(null), '/')
    assert.equal(await sanitizeRedirect(undefined), '/')
    assert.equal(await sanitizeRedirect('   '), '/')
  })
})
