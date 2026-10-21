import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildDevicePath, normalizeUserCode, parseDeviceSearch } from '../src/lib/device-code.ts'
import { buildCuratedMarkdown } from '../src/server/markdown-pages.ts'
import {
  buildAuthorizationServerMetadata,
  buildBearerChallenge,
  buildProtectedResourceMetadata,
  DeviceGrant,
  isApiKeyToken,
  isValidClientId,
  OAuthPath,
} from '../src/server/oauth-metadata.ts'

const Origin = 'https://ditherui.dev'

describe('oauth metadata', () => {
  it('advertises the device flow endpoints on the same origin (RFC 8414)', () => {
    const meta = buildAuthorizationServerMetadata(Origin)
    assert.equal(meta.issuer, Origin)
    assert.equal(meta.device_authorization_endpoint, `${Origin}${OAuthPath.DeviceCode}`)
    assert.equal(meta.token_endpoint, `${Origin}${OAuthPath.DeviceToken}`)
    assert.deepEqual(meta.grant_types_supported, [DeviceGrant])
    assert.deepEqual(meta.token_endpoint_auth_methods_supported, ['none'])
  })
  it('names this origin as resource and issuer (RFC 9728)', () => {
    const meta = buildProtectedResourceMetadata(Origin)
    assert.equal(meta.resource, Origin)
    assert.deepEqual(meta.authorization_servers, [Origin])
    assert.deepEqual(meta.bearer_methods_supported, ['header'])
  })
  it('points the 401 challenge at the resource metadata', () => {
    assert.equal(buildBearerChallenge(Origin), `Bearer resource_metadata="${Origin}/.well-known/oauth-protected-resource"`)
  })
  it('validates client ids and tells API keys from session tokens', () => {
    assert.equal(isValidClientId('claude-code'), true)
    assert.equal(isValidClientId('my.agent:1_x'), true)
    assert.equal(isValidClientId(''), false)
    assert.equal(isValidClientId('bad id!'), false)
    assert.equal(isValidClientId('x'.repeat(65)), false)
    assert.equal(isApiKeyToken('dui_abc'), true)
    assert.equal(isApiKeyToken('WKc39LIC8Ybfxm37'), false)
  })
})

describe('device code helpers', () => {
  it('keeps only well-formed user codes from the URL', () => {
    assert.deepEqual(parseDeviceSearch({ user_code: 'TKUTX9QH' }), { user_code: 'TKUTX9QH' })
    assert.deepEqual(parseDeviceSearch({ user_code: '<script>' }), {})
    assert.deepEqual(parseDeviceSearch({ user_code: 42 }), {})
    assert.deepEqual(parseDeviceSearch({}), {})
  })
  it('builds a same-site path that survives sign-in', () => {
    assert.equal(buildDevicePath('AB-12'), '/device?user_code=AB-12')
    assert.equal(buildDevicePath(), '/device')
  })
  it('normalizes a code read aloud', () => {
    assert.equal(normalizeUserCode(' tkut-x9qh '), 'TKUTX9QH')
  })
})

describe('curated markdown', () => {
  const input = {
    origin: Origin,
    title: 'DitherUI',
    description: 'Animated components.',
    catalog: [{ name: 'badge', title: 'Badge', description: 'A pill. Pops in.', docs: '/docs/components/badge' }],
    faqs: [{ question: 'How do I install?', answer: 'Use the CLI.', code: 'pnpm dlx shadcn@latest add @ditherui/<name>' }],
  }
  it('renders the home page with install, catalog, FAQ and agent sign-in links', () => {
    const md = buildCuratedMarkdown('/', input) ?? ''
    assert.match(md, /^# DitherUI\n\n> Animated components\./)
    assert.ok(md.includes('- [Badge](https://ditherui.dev/docs/components/badge): A pill.'))
    assert.ok(md.includes('### How do I install?'))
    assert.ok(md.includes(`${Origin}/.well-known/oauth-authorization-server`))
    assert.ok(md.includes(`${Origin}/openapi.json`))
  })
  it('renders pricing from the shared price constants', () => {
    const md = buildCuratedMarkdown('/pricing', input) ?? ''
    assert.match(md, /\$50, one-time payment \(list price \$100, 50% off\)/)
  })
  it('leaves every other page to the HTML converter', () => {
    assert.equal(buildCuratedMarkdown('/docs', input), null)
  })
})
