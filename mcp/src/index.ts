import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js"
import { z } from "zod"

import { GUIDELINES } from "./guidelines"
import { fetchIndex, fetchItem, hasAccess, type IndexEntry, type RegistryItem } from "./registry"

type Env = { REGISTRY_URL: string }

const McpPath = "/mcp"
const InstallPrefix = "pnpm dlx shadcn@latest add"
const KindSchema = z.enum(["component", "agent", "block"])

const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] })
const notFound = (name: string) => ({ ...text(`No item named "${name}". Use search_components or list_components to find the right name.`), isError: true })

const installCommand = (registryUrl: string, name: string) => `${InstallPrefix} ${registryUrl}/r/${name}.json`

function formatEntry(entry: IndexEntry) {
  return `- ${entry.name} [${entry.kind}, ${entry.tier}] ${entry.title}: ${entry.description.split(/(?<=[.!?])\s/)[0]}`
}

function formatItem(item: RegistryItem, registryUrl: string) {
  const props = item.meta.props.map((prop) => `- ${prop.name}: ${prop.type} (default ${prop.default})`).join("\n")
  const files = item.files.map((file) => `### ${file.path}\n\`\`\`tsx\n${file.content}\n\`\`\``).join("\n\n")
  return [
    `# ${item.title} (${item.name})`,
    `${item.meta.kind}, ${item.meta.tier}. Docs: ${item.meta.docs}`,
    item.description,
    `## Install\n${installCommand(registryUrl, item.name)}`,
    `## npm dependencies\n${item.dependencies.join(", ") || "none"}`,
    `## Registry dependencies (installed automatically)\n${item.registryDependencies.join("\n") || "none"}`,
    `## Props\n${props || "none"}`,
    `## Usage\n\`\`\`tsx\n${item.meta.usage}\n\`\`\``,
    `## Source\n${files}`,
  ].join("\n\n")
}

function createServer(registryUrl: string, token: string) {
  const server = new McpServer({ name: "ditherui", version: "1.0.0" })

  server.registerTool(
    "list_components",
    {
      description: "List every DitherUI item (components, AI-agent primitives, blocks) with its kind and tier. Optionally filter by kind.",
      inputSchema: { kind: KindSchema.optional() },
    },
    async ({ kind }) => {
      const entries = (await fetchIndex(registryUrl)).filter((entry) => !kind || entry.kind === kind)
      return text(entries.map(formatEntry).join("\n"))
    },
  )

  server.registerTool(
    "search_components",
    {
      description: "Search DitherUI by name, title or description, e.g. 'date picker', 'chat input', 'pricing card'. Optionally filter by kind.",
      inputSchema: { query: z.string().min(1), kind: KindSchema.optional() },
    },
    async ({ query, kind }) => {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean)
      const scored = (await fetchIndex(registryUrl))
        .filter((entry) => !kind || entry.kind === kind)
        .map((entry) => {
          const name = `${entry.name} ${entry.title}`.toLowerCase()
          const body = entry.description.toLowerCase()
          // Name hits outweigh description hits; every word must appear somewhere.
          const score = words.reduce((sum, word) => (name.includes(word) ? sum + 3 : body.includes(word) ? sum + 1 : -Infinity), 0)
          return { entry, score }
        })
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
      return text(scored.length ? scored.map(({ entry }) => formatEntry(entry)).join("\n") : `No matches for "${query}".`)
    },
  )

  server.registerTool(
    "get_component",
    {
      description: "Get one item: description, props table, usage snippet, dependencies and the full source files. Call this before using or installing an item.",
      inputSchema: { name: z.string().describe("The item name from list_components or search_components, e.g. 'switch'") },
    },
    async ({ name }) => {
      const item = await fetchItem(registryUrl, name, token)
      return item ? text(formatItem(item, registryUrl)) : notFound(name)
    },
  )

  server.registerTool(
    "get_install_command",
    {
      description: "The shadcn CLI command that installs an item and everything it depends on into the user's project.",
      inputSchema: { name: z.string() },
    },
    async ({ name }) => {
      const item = await fetchItem(registryUrl, name, token)
      return item ? text(installCommand(registryUrl, item.name)) : notFound(name)
    },
  )

  server.registerTool(
    "get_guidelines",
    { description: "How to install and use DitherUI correctly: stack, conventions, motion and layout rules. Read once before building with it." },
    async () => text(GUIDELINES),
  )

  return server
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname !== McpPath) return new Response("Not found", { status: 404 })

    // The whole server is All-Access only; the registry decides, so the key never needs to be checked here.
    const [scheme, token] = (request.headers.get("authorization") ?? "").split(" ")
    // ponytail: one registry round-trip per request, cache the verdict per key if latency matters.
    if (scheme?.toLowerCase() !== "bearer" || !token || !(await hasAccess(env.REGISTRY_URL, token))) {
      return new Response("The DitherUI MCP server is part of All-Access. Create an API key on your profile page and send it as a Bearer token.", {
        status: 401,
        headers: { "WWW-Authenticate": "Bearer" },
      })
    }

    // Stateless: a fresh server and transport per request, no sessions to store.
    const server = createServer(env.REGISTRY_URL, token)
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true })
    await server.connect(transport)
    return transport.handleRequest(request)
  },
} satisfies ExportedHandler<Env>
