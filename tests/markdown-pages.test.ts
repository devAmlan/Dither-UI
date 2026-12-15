import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { buildCuratedMarkdown } from '../src/server/markdown-pages.ts'

const Origin = 'https://ditherui.dev'

describe('curated markdown', () => {
  const input = {
    origin: Origin,
    title: 'DitherUI',
    description: 'Animated components.',
    catalog: [{ name: 'badge', title: 'Badge', description: 'A pill. Pops in.', docs: '/docs/components/badge' }],
    faqs: [{ question: 'How do I install?', answer: 'Use the CLI.', code: 'pnpm dlx shadcn@latest add @ditherui/<name>' }],
  }
  it('renders the home page with install, catalog, FAQ and source links', () => {
    const md = buildCuratedMarkdown('/', input) ?? ''
    assert.match(md, /^# DitherUI\n\n> Animated components\./)
    assert.ok(md.includes('- [Badge](https://ditherui.dev/docs/components/badge): A pill.'))
    assert.ok(md.includes('### How do I install?'))
    assert.ok(md.includes('https://github.com/devAmlan/Dither-UI'))
    assert.ok(md.includes(`${Origin}/openapi.json`))
  })
  it('leaves every other page to the HTML converter', () => {
    assert.equal(buildCuratedMarkdown('/docs', input), null)
  })
})
