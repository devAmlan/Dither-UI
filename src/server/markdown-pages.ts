// Hand-written Markdown for the pages agents ask for first. Everything else is converted from its HTML (see content-negotiation.ts).
import { GithubUrl, RegistryNamespace, RegistryPath } from '../lib/site-links.ts'

export type MarkdownCatalogItem = { name: string; title: string; description: string; docs: string }
export type MarkdownFaq = { question: string; answer: string; code?: string }
export type MarkdownInput = { origin: string; title: string; description: string; catalog: ReadonlyArray<MarkdownCatalogItem>; faqs: ReadonlyArray<MarkdownFaq> }

export const MarkdownPath = { Home: '/' } as const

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
    '- Every item is public: no account or API key needed.',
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
    `- [Source on GitHub](${GithubUrl}): free and open source under the MIT license`,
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

/** Pure: curated Markdown for `pathname`, or null when the page should be converted from its HTML instead. */
export function buildCuratedMarkdown(pathname: string, input: MarkdownInput): string | null {
  if (pathname === MarkdownPath.Home) return buildHomeMarkdown(input)
  return null
}
