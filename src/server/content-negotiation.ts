// Pure helpers for the Worker entry (src/server.ts): Accept negotiation, HTML to Markdown, agent-readable error bodies.

export const MediaType = { Html: 'text/html', Markdown: 'text/markdown', Json: 'application/json' } as const

export const ErrorCode = {
  NotFound: 'not_found',
  Unauthorized: 'unauthorized',
  Forbidden: 'forbidden',
  BadRequest: 'bad_request',
  Internal: 'internal_error',
} as const
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode]

/** Path prefixes whose errors are always JSON, whatever the client asked for. */
export const ApiPrefixes = ['/api/', '/r/'] as const

export const DocsLinks = { llms: '/llms.txt', sitemap: '/sitemap.xml', docs: '/docs', openapi: '/openapi.json' } as const

const CODE_BY_STATUS: Record<number, ErrorCode> = { 400: ErrorCode.BadRequest, 401: ErrorCode.Unauthorized, 403: ErrorCode.Forbidden, 404: ErrorCode.NotFound }
const HINT_BY_CODE: Record<ErrorCode, string> = {
  [ErrorCode.NotFound]: 'Check the path against the registry index (/r/index.json) or the OpenAPI spec (/openapi.json).',
  [ErrorCode.Unauthorized]: 'Send an All-Access API key as "Authorization: Bearer <key>". Keys are created on your profile page.',
  [ErrorCode.Forbidden]: 'This account does not have access to this resource. See /pricing for plans.',
  [ErrorCode.BadRequest]: 'Check the request against the OpenAPI spec (/openapi.json).',
  [ErrorCode.Internal]: 'Retry shortly. If it keeps failing, email support from the footer of https://ditherui.dev.',
}

export type JsonErrorBody = { error: { code: ErrorCode; status: number; message: string; hint: string; docs: string } }

export const pathIsApi = (pathname: string) => ApiPrefixes.some((prefix) => pathname.startsWith(prefix))

/** Pure: the structured error agents can parse (code, message, resolution hint). */
export function buildJsonErrorBody(status: number, message: string, origin: string, code: ErrorCode = CODE_BY_STATUS[status] ?? ErrorCode.Internal): JsonErrorBody {
  return { error: { code, status, message, hint: HINT_BY_CODE[code], docs: `${origin}${DocsLinks.openapi}` } }
}

/** A JSON error Response with the right status and any extra headers (e.g. WWW-Authenticate). */
export function jsonError(status: number, message: string, origin: string, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(buildJsonErrorBody(status, message, origin)), {
    status,
    headers: { 'content-type': `${MediaType.Json}; charset=utf-8`, 'cache-control': 'no-store', ...headers },
  })
}

type AcceptEntry = { type: string; q: number; index: number }

function parseAccept(accept: string): AcceptEntry[] {
  return accept.split(',').flatMap((part, index) => {
    const [rawType, ...params] = part.trim().split(';')
    const type = rawType?.trim().toLowerCase()
    if (!type) return []
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='))
    const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1
    return [{ type, q: Number.isFinite(q) ? q : 1, index }]
  })
}

/** True when the client explicitly ranks text/markdown above every HTML-capable range. Ties follow listing order, so `*\/*` alone is HTML. */
export function prefersMarkdown(accept: string | null) {
  if (!accept) return false
  const entries = parseAccept(accept)
  const markdown = entries.find((e) => e.type === MediaType.Markdown && e.q > 0)
  if (!markdown) return false
  const html = entries.filter((e) => e.q > 0 && (e.type === MediaType.Html || e.type === 'text/*' || e.type === '*/*'))
  return html.every((e) => markdown.q > e.q || (markdown.q === e.q && markdown.index < e.index))
}

/** Pure: the Markdown body for a missing page, with links an agent can follow next. */
export function buildNotFoundMarkdown(pathname: string, origin: string) {
  return [
    '# 404: page not found',
    '',
    `The page \`${pathname}\` does not exist on DitherUI. The link may be old or mistyped.`,
    '',
    'Where to go next:',
    '',
    `- [Documentation](${origin}${DocsLinks.docs}): components, blocks and AI-agent UI`,
    `- [llms.txt](${origin}${DocsLinks.llms}): every page and registry item in one index`,
    `- [Sitemap](${origin}${DocsLinks.sitemap}): all public URLs`,
    `- [OpenAPI spec](${origin}${DocsLinks.openapi}): the HTTP API`,
    '',
  ].join('\n')
}

const SKIPPED = new Set(['head', 'script', 'style', 'svg', 'noscript', 'template', 'canvas', 'iframe'])
const BLOCK = new Set(['p', 'div', 'section', 'article', 'main', 'header', 'footer', 'nav', 'aside', 'ul', 'ol', 'dl', 'dt', 'dd', 'table', 'tr', 'form', 'figure', 'figcaption', 'details', 'summary', 'blockquote'])
const VOID_TAGS = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr', 'area', 'base', 'col', 'embed', 'track'])
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' }

function decodeEntities(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, body: string) => {
    if (body.startsWith('#')) {
      const code = body[1]?.toLowerCase() === 'x' ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
    }
    return ENTITIES[body.toLowerCase()] ?? match
  })
}

function readAttr(attrs: string, name: string) {
  const match = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(attrs)
  const value = match?.[1] ?? match?.[2] ?? match?.[3]
  return value === undefined ? undefined : decodeEntities(value)
}

function resolveHref(href: string | undefined, origin: string) {
  if (!href || href.startsWith('#') || /^(javascript|mailto|tel|data):/i.test(href)) return href && /^(mailto|tel):/i.test(href) ? href : undefined
  try {
    return new URL(href, origin).toString()
  } catch {
    return undefined
  }
}

const TOKEN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+|<)/g

/** Pure: a readable Markdown rendering of a server-rendered HTML page (headings, paragraphs, lists, links, code). Scripts, styles and SVG are dropped. */
export function htmlToMarkdown(html: string, origin: string) {
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]
  const body = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)?.[1] ?? html
  let out = ''
  let skipTag = ''
  let skipDepth = 0
  let inPre = 0
  const hrefs: Array<string | undefined> = []

  for (const m of body.matchAll(TOKEN)) {
    const [, closing, rawTag, attrs = '', text] = m
    if (text !== undefined) {
      if (skipDepth > 0) continue
      out += inPre > 0 ? decodeEntities(text) : decodeEntities(text).replace(/\s+/g, ' ')
      continue
    }
    if (!rawTag) continue
    const tag = rawTag.toLowerCase()
    const isClose = closing === '/'
    if (skipDepth > 0) {
      if (tag === skipTag) skipDepth += isClose ? -1 : 1
      continue
    }
    if (SKIPPED.has(tag) && !isClose) {
      skipTag = tag
      skipDepth = 1
      continue
    }
    if (isClose && VOID_TAGS.has(tag)) continue
    if (/^h[1-6]$/.test(tag)) out += isClose ? '\n\n' : `\n\n${'#'.repeat(Number(tag[1]))} `
    else if (tag === 'li') out += isClose ? '' : '\n- '
    else if (tag === 'pre') {
      inPre += isClose ? -1 : 1
      out += isClose ? '\n```\n\n' : '\n\n```\n'
    } else if (tag === 'code' && inPre === 0) out += '`'
    else if (tag === 'strong' || tag === 'b') out += '**'
    else if (tag === 'em' || tag === 'i') out += '*'
    else if (tag === 'br') out += '\n'
    else if (tag === 'hr') out += '\n\n---\n\n'
    else if (tag === 'a') {
      if (isClose) {
        const href = hrefs.pop()
        out += href ? `](${href})` : ''
      } else {
        const href = resolveHref(readAttr(attrs, 'href'), origin)
        hrefs.push(href)
        out += href ? '[' : ''
      }
    } else if (BLOCK.has(tag)) out += '\n'
  }

  let inFence = false
  const cleaned = out
    .replace(/\[([^\]]*)\]\(/g, (_, label: string) => `[${label.replace(/\s*\n\s*/g, ' ').trim()}](`)
    .split('\n')
    .map((line) => {
      if (line.startsWith('```')) {
        inFence = !inFence
        return line
      }
      return inFence ? line : line.replace(/\[\s+/g, '[').replace(/\s+\]/g, ']').replace(/\[\]\([^)]*\)/g, '').replace(/ {2,}/g, ' ').trim()
    })
    .filter((line) => line !== '-')
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  const heading = /^#\s/m.test(cleaned) ? '' : title ? `# ${decodeEntities(title.trim())}\n\n` : ''
  return `${heading}${cleaned}\n`
}
