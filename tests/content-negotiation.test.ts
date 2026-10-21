import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { parseCatalog } from '../src/lib/catalog-parse.ts'
import { buildJsonErrorBody, buildNotFoundMarkdown, ErrorCode, htmlToMarkdown, pathIsApi, prefersMarkdown } from '../src/server/content-negotiation.ts'

const Origin = 'https://ditherui.dev'

describe('prefersMarkdown', () => {
  it('is true when text/markdown is requested', () => {
    assert.equal(prefersMarkdown('text/markdown'), true)
    assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9'), true)
    assert.equal(prefersMarkdown('text/markdown, */*;q=0.8'), true)
  })
  it('is false for browsers, wildcards and a missing header', () => {
    assert.equal(prefersMarkdown(null), false)
    assert.equal(prefersMarkdown('*/*'), false)
    assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false)
    assert.equal(prefersMarkdown('text/html, text/markdown;q=0.5'), false)
    assert.equal(prefersMarkdown('text/markdown;q=0'), false)
  })
  it('breaks ties by listing order', () => {
    assert.equal(prefersMarkdown('text/markdown, text/html'), true)
    assert.equal(prefersMarkdown('text/html, text/markdown'), false)
  })
})

describe('htmlToMarkdown', () => {
  const html = `<html><head><title>T &amp; Co</title><script>var x = "<h1>no</h1>"</script></head><body>
    <header><nav><a href="/docs">Docs</a></nav></header>
    <main><h1>Hello <span>world</span></h1><p>Some <strong>bold</strong> and <code>code</code> &middot; text.</p>
    <svg><path d="M0"/><text>hidden</text></svg><ul><li><a href="https://x.dev/a">One</a></li><li>Two</li></ul>
    <pre><code>a  b\nc</code></pre><style>.a{}</style></main></body></html>`
  const md = htmlToMarkdown(html, Origin)

  it('keeps headings, emphasis, lists and resolves relative links', () => {
    assert.match(md, /^# Hello world$/m)
    assert.match(md, /Some \*\*bold\*\* and `code` · text\./)
    assert.match(md, /^- \[One\]\(https:\/\/x\.dev\/a\)$/m)
    assert.match(md, /\[Docs\]\(https:\/\/ditherui\.dev\/docs\)/)
    assert.match(md, /```\na {2}b\nc\n```/)
  })
  it('drops scripts, styles, svg and the head', () => {
    assert.doesNotMatch(md, /no<|hidden|var x|\.a\{\}|<path/)
  })
  it('falls back to the <title> when the page has no heading', () => {
    assert.match(htmlToMarkdown('<html><head><title>Only title</title></head><body><p>hi</p></body></html>', Origin), /^# Only title\n\nhi\n$/)
  })
})

describe('error bodies', () => {
  it('builds a JSON error with code, message, hint and docs link', () => {
    const { error } = buildJsonErrorBody(401, 'Nope.', Origin)
    assert.equal(error.code, ErrorCode.Unauthorized)
    assert.equal(error.status, 401)
    assert.equal(error.message, 'Nope.')
    assert.ok(error.hint.length > 20)
    assert.equal(error.docs, `${Origin}/openapi.json`)
  })
  it('maps unknown statuses to internal_error', () => {
    assert.equal(buildJsonErrorBody(500, 'x', Origin).error.code, ErrorCode.Internal)
  })
  it('builds a Markdown 404 that names the path and links to docs, sitemap and llms.txt', () => {
    const md = buildNotFoundMarkdown('/nope', Origin)
    assert.ok(md.length > 20)
    assert.match(md, /`\/nope`/)
    for (const link of ['/docs', '/sitemap.xml', '/llms.txt']) assert.ok(md.includes(`${Origin}${link}`))
  })
  it('flags API paths', () => {
    assert.equal(pathIsApi('/api/access'), true)
    assert.equal(pathIsApi('/r/badge.json'), true)
    assert.equal(pathIsApi('/docs'), false)
  })
})

describe('htmlToMarkdown cleanup', () => {
  it('keeps a multi-line link label on one line and drops empty list items', () => {
    const md = htmlToMarkdown('<body><main><a href="/x">\n  Free\n  <span>thing</span>\n</a><ul><li></li><li>Real</li></ul></main></body>', Origin)
    assert.match(md, /\[Free thing\]\(https:\/\/ditherui\.dev\/x\)/)
    assert.doesNotMatch(md, /^-$/m)
  })
})

describe('parseCatalog', () => {
  it('keeps well-formed items and skips malformed ones', () => {
    const items = parseCatalog({ items: [{ name: 'badge', title: 'Badge', description: 'A pill.', docs: '/docs/components/badge' }, { name: 1 }, null] })
    assert.deepEqual(items.map((i) => i.name), ['badge'])
    assert.deepEqual(parseCatalog(undefined), [])
    assert.deepEqual(parseCatalog({ items: 'nope' }), [])
  })
})
