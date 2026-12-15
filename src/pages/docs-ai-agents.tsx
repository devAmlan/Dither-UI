import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"
import { ArrowRightIcon, BotIcon } from "lucide-react"

import { Bezel } from "@/components/bezel"
import { GuidePager } from "@/components/guide-pager"
import { SoonBadge } from "@/components/new-badge"
import { SectionPath } from "@/lib/docs-nav"

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
} as const

/** Placeholder for the coding-agent guide while the MCP server is not released. The full page is kept below, commented out. */
export function AiAgentsPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10">
      <motion.div variants={item}>
        <p className="text-sm font-medium text-chart-1">Guides</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">MCP</h1>
        <p className="mt-2 text-muted-foreground">Use DitherUI straight from your coding agent.</p>
      </motion.div>

      <motion.div variants={item}>
        <Bezel>
          <div className="bezel-surface flex flex-col items-center gap-3 px-6 py-16 text-center">
            <motion.span
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.15 }}
              className="flex size-12 items-center justify-center rounded-xl bg-chart-1/15 text-chart-1"
            >
              <BotIcon className="size-6" />
            </motion.span>
            <SoonBadge />
            <h2 className="text-lg font-semibold">The MCP server is on its way</h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Your agent will be able to search the library, read a component and install it for you. Until then, every item installs with the shadcn CLI.
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium">
              <Link to="/docs/installation" className="group inline-flex items-center gap-1 hover:text-chart-1">
                Install with the CLI <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to={SectionPath.Agents} className="group inline-flex items-center gap-1 hover:text-chart-1">
                Browse agent UI components <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Bezel>
      </motion.div>

      <motion.div variants={item}>
        <GuidePager current="/docs/ai-agents" />
      </motion.div>
    </motion.div>
  )
}

// MCP DISABLED: coming soon. The full guide; to restore it, replace everything above with the code below.
//
// import type * as React from "react"
// import { motion } from "motion/react"
//
// import { Bezel } from "@/components/bezel"
// import { GuidePager } from "@/components/guide-pager"
// import { CodeBlock } from "@/components/code-block"
// import { RegistryNamespace, RegistryPath } from "@/lib/site-links"
// import { registryConfig } from "@/lib/registry-snippets"
//
// const McpUrl = "https://mcp.ditherui.dev/mcp"
//
// const Endpoint = {
//   Index: `${RegistryPath}/index.json`,
//   Item: `${RegistryPath}/{name}.json`,
//   Llms: "/llms.txt",
// } as const
//
// const claudeCodeCommand = `claude mcp add --transport http ditherui ${McpUrl}`
//
// const mcpConfig = `{
//   "mcpServers": {
//     "ditherui": {
//       "type": "http",
//       "url": "${McpUrl}"
//     }
//   }
// }`
//
// const installCommand = `pnpm dlx shadcn@latest add ${RegistryNamespace}/switch`
//
// const tools = [
//   { name: "list_components", body: "The full catalog: name, title and kind (component, agent, block)." },
//   { name: "search_components", body: "Filter the catalog by name, description or kind." },
//   { name: "get_component", body: "One item with its source files, dependencies, props table and usage snippet." },
//   { name: "get_install_command", body: "The shadcn command that installs an item and everything it needs." },
// ] as const
//
// const endpoints = [
//   { path: Endpoint.Index, body: "The registry index: every item with its kind and docs link." },
//   { path: Endpoint.Item, body: "A shadcn registry item: files with their full source, npm and registry dependencies, props and usage under meta." },
//   { path: Endpoint.Llms, body: "A markdown index of the whole library for LLMs." },
// ] as const
//
// const steps = [
//   { title: "Discover", body: `Read ${Endpoint.Index} (or call list_components) to find the right item.` },
//   { title: "Fetch", body: `Request ${Endpoint.Item} for its files, dependencies, props and usage.` },
//   { title: "Write", body: "Save the files into the project. Helper files ship inline, so there are no nested imports to chase." },
//   { title: "Install", body: "Install the listed npm packages. Registry dependencies resolve to other items the CLI adds for you." },
// ] as const
//
// const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
// const item = {
//   hidden: { opacity: 0, y: 14 },
//   show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
// } as const
//
// function BezelCode({ code, lang, filename }: { code: string; lang: string; filename?: string }) {
//   return (
//     <Bezel>
//       <CodeBlock code={code} lang={lang} filename={filename} className="bezel-surface" />
//     </Bezel>
//   )
// }
//
// function BezelCard({ children }: { children: React.ReactNode }) {
//   return (
//     <Bezel>
//       <div className="bezel-surface p-3 text-sm">{children}</div>
//     </Bezel>
//   )
// }
//
// function Heading({ children, note }: { children: string; note?: string }) {
//   return (
//     <div className="flex items-center gap-2">
//       <h2 className="text-lg font-semibold">{children}</h2>
//       {note && <span className="bezel-chip rounded-full! px-2 py-0.5 text-[10px] text-muted-foreground">{note}</span>}
//     </div>
//   )
// }
//
// /** Docs page for agent access: the MCP server, the public registry endpoints and the llms.txt index. */
// export function AiAgentsPage() {
//   return (
//     <motion.div variants={container} initial="hidden" animate="show" className="space-y-10">
//       <motion.div variants={item}>
//         <p className="text-sm font-medium text-chart-1">Guides</p>
//         <h1 className="mt-1 text-3xl font-semibold tracking-tight">AI Agents</h1>
//         <p className="mt-2 text-muted-foreground">
//           Let your coding agent use DitherUI directly. It can search the library, read a component's source and props, and install it into your project
//           without you copying anything. Every item is free and public, so there is no key to set up.
//         </p>
//       </motion.div>
//
//       <motion.section variants={item} className="space-y-4">
//         <Heading note="Coming soon">MCP server</Heading>
//         <p className="text-sm text-muted-foreground">
//           A remote MCP server, open to everyone. Add it to Claude Code with one command, or to any client that supports HTTP MCP servers.
//         </p>
//         <BezelCode code={claudeCodeCommand} lang="bash" />
//         <BezelCode code={mcpConfig} lang="json" filename="mcp.json" />
//         <ul className="grid gap-2 sm:grid-cols-2">
//           {tools.map(({ name, body }) => (
//             <li key={name}>
//               <BezelCard>
//                 <code className="font-medium">{name}</code>
//                 <p className="mt-1 text-muted-foreground">{body}</p>
//               </BezelCard>
//             </li>
//           ))}
//         </ul>
//       </motion.section>
//
//       <motion.section variants={item} className="space-y-4">
//         <Heading>Registry</Heading>
//         <p className="text-sm text-muted-foreground">
//           Every item is a standard shadcn registry item, so the CLI can install it directly. Add the namespace to <code>components.json</code> once, then
//           install by name.
//         </p>
//         <BezelCode code={registryConfig} lang="json" filename="components.json" />
//         <BezelCode code={installCommand} lang="bash" />
//         <ul className="space-y-2">
//           {endpoints.map(({ path, body }) => (
//             <li key={path} className="text-sm">
//               <code className="font-medium">{path}</code>
//               <span className="text-muted-foreground"> — {body}</span>
//             </li>
//           ))}
//         </ul>
//       </motion.section>
//
//       <motion.section variants={item} className="space-y-4">
//         <Heading>How an agent installs a component</Heading>
//         <ol className="grid gap-2 sm:grid-cols-2">
//           {steps.map(({ title, body }, index) => (
//             <li key={title}>
//               <BezelCard>
//                 <span className="font-medium">
//                   {index + 1}. {title}
//                 </span>
//                 <p className="mt-1 text-muted-foreground">{body}</p>
//               </BezelCard>
//             </li>
//           ))}
//         </ol>
//       </motion.section>
//       <motion.div variants={item}>
//         <GuidePager current="/docs/ai-agents" />
//       </motion.div>
//     </motion.div>
//   )
// }
