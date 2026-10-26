import handler, { createServerEntry } from '@tanstack/react-start/server-entry'

import { buildAuthorizationServerMetadata, buildProtectedResourceMetadata, OAuthPath } from '@/server/oauth-metadata'
import { HomeFaqs } from '@/lib/faqs'
import { RegistryCatalog } from '@/lib/registry-catalog'
import { LandingSeo } from '@/lib/site-meta'
import { buildCuratedMarkdown } from '@/server/markdown-pages'
import { buildNotFoundMarkdown, DocsLinks, htmlToMarkdown, jsonError, MediaType, pathIsApi, prefersMarkdown } from '@/server/content-negotiation'

const READ_METHODS = new Set(['GET', 'HEAD'])
const VARY_ACCEPT = 'Accept'

const isHtml = (response: Response) => (response.headers.get('content-type') ?? '').toLowerCase().startsWith(MediaType.Html)
const isJson = (response: Response) => (response.headers.get('content-type') ?? '').toLowerCase().includes('json')

function withVaryAccept(headers: Headers) {
  const vary = headers.get('vary')
  if (!vary) headers.set('vary', VARY_ACCEPT)
  else if (!vary.split(',').some((v) => v.trim().toLowerCase() === 'accept' || v.trim() === '*')) headers.set('vary', `${vary}, ${VARY_ACCEPT}`)
}

/** RFC 8414 / RFC 9728 discovery documents, public and cross-origin readable. */
function serveDiscovery(url: URL): Response | null {
  const body =
    url.pathname === OAuthPath.AuthorizationServer
      ? buildAuthorizationServerMetadata(url.origin)
      : url.pathname === OAuthPath.ProtectedResource
        ? buildProtectedResourceMetadata(url.origin)
        : null
  return body ? Response.json(body, { headers: { 'cache-control': 'public, max-age=3600', 'access-control-allow-origin': '*' } }) : null
}

async function respond(request: Request): Promise<Response> {
  const url = new URL(request.url)
  if (request.method === 'GET') {
    const discovery = serveDiscovery(url)
    if (discovery) return discovery
  }
  const readOnly = READ_METHODS.has(request.method)
  const wantsMarkdown = readOnly && prefersMarkdown(request.headers.get('accept'))

  // The page renderer only speaks HTML, so ask it for HTML and convert the result.
  let upstream = request
  if (wantsMarkdown) {
    const headers = new Headers(request.headers)
    headers.set('accept', MediaType.Html)
    upstream = new Request(request, { headers })
  }
  const response = await handler.fetch(upstream)

  if (pathIsApi(url.pathname) && response.status >= 400 && !isJson(response)) {
    const message = response.status === 404 ? `No resource at ${url.pathname}.` : (await response.text()).trim() || `Request failed with status ${response.status}.`
    const challenge = response.headers.get('www-authenticate')
    return jsonError(response.status, message, url.origin, challenge ? { 'www-authenticate': challenge } : {})
  }

  if (!isHtml(response)) return response

  const headers = new Headers(response.headers)
  withVaryAccept(headers)
  if (!wantsMarkdown) return new Response(response.body, { status: response.status, statusText: response.statusText, headers })

  const curated = response.status === 200 ? buildCuratedMarkdown(url.pathname, { origin: url.origin, title: LandingSeo.home.title, description: LandingSeo.home.description, catalog: RegistryCatalog, faqs: HomeFaqs }) : null
  const markdown = curated ?? (response.status === 404 ? buildNotFoundMarkdown(url.pathname, url.origin) : htmlToMarkdown(await response.text(), url.origin))
  for (const name of ['content-length', 'content-encoding', 'etag', 'content-security-policy']) headers.delete(name)
  headers.set('content-type', `${MediaType.Markdown}; charset=utf-8`)
  headers.append('link', `<${DocsLinks.llms}>; rel="describedby"`)
  return new Response(request.method === 'HEAD' ? null : markdown, { status: response.status, statusText: response.statusText, headers })
}

export default createServerEntry({ fetch: respond })
