import { RegistryNamespace } from "@/lib/site-links"

export type SectionMarkdownInput = {
  title: string
  description: string
  /** Absolute URL of the page, so a pasted copy still links back. */
  url: string
  /** Registry name used in the install command. */
  component: string
  filename: string
  code: string
  usageCode: string
  props: { name: string; type: string; default: string }[]
}

const INSTALL_COMMAND = "pnpm dlx shadcn@latest add"
const FENCE = "```"

function escapeCell(text: string) {
  return text.replaceAll("|", "\\|")
}

/** Pure: the whole section as one markdown document, for pasting into an editor or an AI chat. */
export function buildSectionMarkdown({ title, description, url, component, filename, code, usageCode, props }: SectionMarkdownInput) {
  const rows = props.map((prop) => `| \`${prop.name}\` | \`${escapeCell(prop.type)}\` | \`${escapeCell(prop.default)}\` |`)

  return [
    `# ${title}`,
    "",
    description,
    "",
    `Source: ${url}`,
    "",
    "## Install",
    "",
    `${FENCE}bash`,
    `${INSTALL_COMMAND} ${RegistryNamespace}/${component}`,
    FENCE,
    "",
    "## Usage",
    "",
    `${FENCE}tsx`,
    usageCode,
    FENCE,
    "",
    "## Props",
    "",
    "| Prop | Type | Default |",
    "| --- | --- | --- |",
    ...rows,
    "",
    `## Source (${filename})`,
    "",
    `${FENCE}tsx`,
    code,
    FENCE,
    "",
  ].join("\n")
}

export const AssistantTarget = { V0: "v0", ChatGpt: "chatgpt", Claude: "claude" } as const
export type AssistantTarget = (typeof AssistantTarget)[keyof typeof AssistantTarget]

const ASSISTANT_URLS: Record<AssistantTarget, string> = {
  v0: "https://v0.dev/chat?q=",
  chatgpt: "https://chatgpt.com/?q=",
  claude: "https://claude.ai/new?q=",
}

const PRODUCT_NAME = "DitherUI"

/** Pure: the opening message sent to an assistant; it points at the page rather than pasting the source. */
export function buildAssistantPrompt(pageUrl: string) {
  return [
    `I'm looking at this ${PRODUCT_NAME} component documentation: ${pageUrl}.`,
    "Help me understand how to use it. Be ready to explain the API, give examples, or help debug an implementation based on it.",
  ].join("\n")
}

/** Pure: a deep link that opens `target` with `prompt` already filled in. */
export function buildAssistantUrl(target: AssistantTarget, prompt: string) {
  return `${ASSISTANT_URLS[target]}${encodeURIComponent(prompt)}`
}
