import type * as React from "react"
import { motion } from "motion/react"

import { Bezel } from "@/components/bezel"
import { GuidePager } from "@/components/guide-pager"
import { CodeBlock } from "@/components/code-block"
import { RegistryNamespace, RegistryPath } from "@/lib/site-links"
import { registryConfig } from "@/lib/registry-snippets"
import { DeviceGrant, OAuthPath } from "@/server/oauth-metadata"

const McpUrl = "https://mcp.ditherui.dev/mcp"

const Endpoint = {
  Index: `${RegistryPath}/index.json`,
  Item: `${RegistryPath}/{name}.json`,
  Llms: "/llms.txt",
} as const

const claudeCodeCommand = `claude mcp add --transport http ditherui ${McpUrl} --header "Authorization: Bearer <your-api-key>"`

const mcpConfig = `{
  "mcpServers": {
    "ditherui": {
      "type": "http",
      "url": "${McpUrl}",
      "headers": { "Authorization": "Bearer <your-api-key>" }
    }
  }
}`

const deviceCodeRequest = `curl -X POST https://ditherui.dev${OAuthPath.DeviceCode} \\
  -H "content-type: application/json" \\
  -d '{"client_id":"my-agent"}'`

const deviceTokenRequest = `curl -X POST https://ditherui.dev${OAuthPath.DeviceToken} \\
  -H "content-type: application/json" \\
  -d '{"grant_type":"${DeviceGrant}","device_code":"<device_code>","client_id":"my-agent"}'`

const installCommand = `pnpm dlx shadcn@latest add ${RegistryNamespace}/switch`

const tools = [
  { name: "list_components", body: "The full catalog: name, title, kind (component, agent, block) and tier." },
  { name: "search_components", body: "Filter the catalog by name, description or kind." },
  { name: "get_component", body: "One item with its source files, dependencies, props table and usage snippet." },
  { name: "get_install_command", body: "The shadcn command that installs an item and everything it needs." },
] as const

const endpoints = [
  { path: Endpoint.Index, body: "The registry index: every item with its kind, tier and docs link." },
  { path: Endpoint.Item, body: "A shadcn registry item: files with their full source, npm and registry dependencies, props and usage under meta." },
  { path: Endpoint.Llms, body: "A markdown index of the whole library for LLMs." },
] as const

const steps = [
  { title: "Discover", body: `Read ${Endpoint.Index} (or call list_components) to find the right item.` },
  { title: "Fetch", body: `Request ${Endpoint.Item} for its files, dependencies, props and usage.` },
  { title: "Write", body: "Save the files into the project. Helper files ship inline, so there are no nested imports to chase." },
  { title: "Install", body: "Install the listed npm packages. Registry dependencies resolve to other items the CLI adds for you." },
] as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
} as const

function BezelCode({ code, lang, filename }: { code: string; lang: string; filename?: string }) {
  return (
    <Bezel>
      <CodeBlock code={code} lang={lang} filename={filename} className="bezel-surface" />
    </Bezel>
  )
}

function BezelCard({ children }: { children: React.ReactNode }) {
  return (
    <Bezel>
      <div className="bezel-surface p-3 text-sm">{children}</div>
    </Bezel>
  )
}

function Heading({ children, note }: { children: string; note?: string }) {
  return (
    <div className="flex items-center gap-2">
      <h2 className="text-lg font-semibold">{children}</h2>
      {note && <span className="bezel-chip rounded-full! px-2 py-0.5 text-[10px] text-muted-foreground">{note}</span>}
    </div>
  )
}

/** Docs page for agent access: the MCP server, the public registry endpoints and the llms.txt index. */
export function AiAgentsPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10">
      <motion.div variants={item}>
        <p className="text-sm font-medium text-chart-1">Guides</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">AI Agents</h1>
        <p className="mt-2 text-muted-foreground">
          Let your coding agent use DitherUI directly. It can search the library, read a component's source and props, and install it into your project
          without you copying anything. Each item's <code>meta.tier</code> says whether it is free or premium.
        </p>
      </motion.div>

      <motion.section variants={item} className="space-y-4">
        <Heading note="Coming soon">MCP server</Heading>
        <p className="text-sm text-muted-foreground">
          A remote MCP server for All-Access members. Create an API key on your profile page, then add the server to Claude Code with one command, or to any client that supports HTTP MCP servers.
        </p>
        <BezelCode code={claudeCodeCommand} lang="bash" />
        <BezelCode code={mcpConfig} lang="json" filename="mcp.json" />
        <ul className="grid gap-2 sm:grid-cols-2">
          {tools.map(({ name, body }) => (
            <li key={name}>
              <BezelCard>
                <code className="font-medium">{name}</code>
                <p className="mt-1 text-muted-foreground">{body}</p>
              </BezelCard>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section variants={item} className="space-y-4">
        <Heading>Agent sign-in</Heading>
        <p className="text-sm text-muted-foreground">
          An agent can sign in on its own with the OAuth 2.0 device flow (RFC 8628), no API key to copy. Discovery documents live at <code>{OAuthPath.AuthorizationServer}</code> and <code>{OAuthPath.ProtectedResource}</code>. Request a code, show the user the
          link, and poll until they approve it on <code>{OAuthPath.DeviceVerify}</code>.
        </p>
        <BezelCode code={deviceCodeRequest} lang="bash" />
        <p className="text-sm text-muted-foreground">
          The response holds a <code>user_code</code>, a <code>verification_uri_complete</code> to show the user and an <code>interval</code> in seconds. Poll the token endpoint no faster than that. It answers <code>authorization_pending</code> until the user approves, then returns an
          <code>access_token</code> to send as <code>Authorization: Bearer</code> to the registry.
        </p>
        <BezelCode code={deviceTokenRequest} lang="bash" />
      </motion.section>

      <motion.section variants={item} className="space-y-4">
        <Heading>Registry</Heading>
        <p className="text-sm text-muted-foreground">
          Every item is a standard shadcn registry item, so the CLI can install it directly. Add the namespace to <code>components.json</code> once, then
          install by name.
        </p>
        <BezelCode code={registryConfig} lang="json" filename="components.json" />
        <BezelCode code={installCommand} lang="bash" />
        <ul className="space-y-2">
          {endpoints.map(({ path, body }) => (
            <li key={path} className="text-sm">
              <code className="font-medium">{path}</code>
              <span className="text-muted-foreground"> — {body}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section variants={item} className="space-y-4">
        <Heading>How an agent installs a component</Heading>
        <ol className="grid gap-2 sm:grid-cols-2">
          {steps.map(({ title, body }, index) => (
            <li key={title}>
              <BezelCard>
                <span className="font-medium">
                  {index + 1}. {title}
                </span>
                <p className="mt-1 text-muted-foreground">{body}</p>
              </BezelCard>
            </li>
          ))}
        </ol>
      </motion.section>
      <motion.div variants={item}>
        <GuidePager current="/docs/ai-agents" />
      </motion.div>
    </motion.div>
  )
}
