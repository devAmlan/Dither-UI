// Hand-written Markdown for the pages agents ask for first. Everything else is converted from its HTML (see content-negotiation.ts).
import { AllAccessPrice, FutureIncluded, RegistryNamespace, RegistryPath } from '../lib/site-links.ts'
import { OAuthPath } from './oauth-metadata.ts'

export type MarkdownCatalogItem = { name: string; title: string; description: string; docs: string }
export type MarkdownFaq = { question: string; answer: string; code?: string }
export type MarkdownInput = { origin: string; title: string; description: string; catalog: ReadonlyArray<MarkdownCatalogItem>; faqs: ReadonlyArray<MarkdownFaq> }

export const MarkdownPath = { Home: '/', Pricing: '/pricing' } as const

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0] ?? text

const link = (origin: string, label: string, path: string) => `[${label}](${origin}${path})`

function buildInstallSection(origin: string) {
  return [
    '## Install',
    '',
    `Add the registry to \`components.json\`, then install any item by name:`,
    '',
    '```bash',
    `pnpm dlx shadcn@latest add ${RegistryNamespace}/<name>`,
    '```',
    '',
    `Items are plain shadcn registry JSON at \`${origin}${RegistryPath}/<name>.json\`. The index is ${link(origin, 'r/index.json', `${RegistryPath}/index.json`)}.`,
  ]
}

function buildAgentSection(origin: string) {
  return [
    '## For coding agents',
    '',
    `- ${link(origin, 'llms.txt', '/llms.txt')}: every item in one index`,
    `- ${link(origin, 'OpenAPI spec', '/openapi.json')}: the HTTP API`,
    `- Sign in on a user's behalf with the OAuth 2.0 device flow (RFC 8628), no API key to copy. Metadata: ${link(origin, 'authorization server', OAuthPath.AuthorizationServer)}, ${link(origin, 'protected resource', OAuthPath.ProtectedResource)}`,
    `- ${link(origin, 'Agent guide', '/docs/ai-agents')}: MCP server, registry and llms.txt`,
    '- Send `Accept: text/markdown` to any page to get Markdown instead of HTML.',
  ]
}

/** Pure: the Markdown version of the landing page. */
export function buildHomeMarkdown({ origin, title, description, catalog, faqs }: MarkdownInput) {
  return [
    `# ${title}`,
    '',
    `> ${description}`,
    '',
    'Your next UI should not look like AI made it. DitherUI is a library of animated React components, blocks and AI-agent interfaces built on React 19, Tailwind CSS v4, Motion and shadcn/ui. You copy the source into your repo and own it.',
    '',
    ...buildInstallSection(origin),
    '',
    '## What is inside',
    '',
    `- ${link(origin, 'Components', '/docs/components')}: buttons, inputs, dialogs and menus with springs and shared highlights built in`,
    `- ${link(origin, 'Blocks', '/docs/blocks')}: whole screens to paste in, such as dashboards, sign-up, schedules and empty states`,
    `- ${link(origin, 'AI agents', '/docs/agents')}: prompt input, task lists, reasoning trails and tool-call UI`,
    `- ${link(origin, 'Free tools', '/tools')}: dither art, gradients, spring easing and ASCII halftone generators`,
    `- ${link(origin, 'Pricing', MarkdownPath.Pricing)}: free to copy, ${AllAccessPrice.amount} once for everything`,
    '',
    '## Catalog',
    '',
    ...catalog.map((item) => `- ${link(origin, item.title, item.docs)}: ${firstSentence(item.description)}`),
    '',
    '## Frequently asked questions',
    '',
    ...faqs.flatMap((faq) => [`### ${faq.question}`, '', faq.answer, ...(faq.code ? ['', '```bash', faq.code, '```'] : []), '']),
    ...buildAgentSection(origin),
    '',
  ].join('\n')
}

/** Pure: the Markdown version of the pricing page. */
export function buildPricingMarkdown({ origin }: Pick<MarkdownInput, 'origin'>) {
  return [
    '# DitherUI pricing',
    '',
    '> Free to copy. One payment for everything else, no subscription.',
    '',
    '## Free',
    '',
    '- Price: $0, forever',
    "- Includes: every free component's source, live previews and props tables",
    '- License: personal projects',
    '',
    '## All-Access',
    '',
    `- Price: ${AllAccessPrice.amount}, one-time payment (list price ${AllAccessPrice.list}, ${AllAccessPrice.discount})`,
    '- Includes: all components, blocks and templates, Dither Stack and the AI-agent pieces',
    `- Updates: ${FutureIncluded} New drops every week.`,
    '- License: unlimited projects, commercial or not; modify the code freely',
    '- Install: premium items install through the shadcn CLI and MCP server with an API key, or an agent can sign in with the device flow',
    '- Payment: processed by Dodo Payments, the merchant of record, which handles taxes and receipts',
    `- Refunds: ${link(origin, 'refund policy', '/refunds')}`,
    '',
    `Back to ${link(origin, 'the home page', '/')} or the ${link(origin, 'docs', '/docs')}.`,
    '',
  ].join('\n')
}

/** Pure: curated Markdown for `pathname`, or null when the page should be converted from its HTML instead. */
export function buildCuratedMarkdown(pathname: string, input: MarkdownInput): string | null {
  if (pathname === MarkdownPath.Home) return buildHomeMarkdown(input)
  if (pathname === MarkdownPath.Pricing) return buildPricingMarkdown(input)
  return null
}
