import * as React from "react"
import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { AgentCodeBlock } from "@/components/ditherui/agent-code-block"

const agentCodeBlockCode = `import * as React from "react"
import { motion } from "framer-motion"
import { FileIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { getHighlighter, LANG_LABELS, SHIKI_THEME } from "@/lib/shiki-highlighter"

// How close to the bottom (px) counts as "at the bottom" for auto-follow.
const FOLLOW_THRESHOLD = 48

export type AgentCodeBlockProps = {
  /** Full code so far — pass a growing string as tokens stream in. */
  code: string
  lang?: string
  filename?: string
  /** 1-indexed lines to keep in focus; other lines dim. */
  focusedLines?: number[]
  /** Shows a "Generating" pulse in the header and keeps the view pinned to the newest line. */
  streaming?: boolean
  className?: string
}

function AgentCodeBlock({
  code,
  lang = "tsx",
  filename,
  focusedLines,
  streaming = false,
  className,
}: AgentCodeBlockProps) {
  const [html, setHtml] = React.useState<string | null>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [following, setFollowing] = React.useState(true)

  React.useEffect(() => {
    let cancelled = false

    getHighlighter().then((highlighter) => {
      if (cancelled) return
      setHtml(
        highlighter.codeToHtml(code, {
          lang,
          theme: SHIKI_THEME,
          transformers: [
            {
              line(node, line) {
                if (focusedLines?.includes(line)) {
                  this.addClassToHast(node, "focused")
                }
              },
            },
          ],
        })
      )
    })

    return () => {
      cancelled = true
    }
  }, [code, lang, focusedLines])

  React.useEffect(() => {
    const el = scrollRef.current
    if (!el || !following) return
    // Instant, not smooth: while streaming this fires every few ms, and a
    // smooth scroll retriggered that often fights itself and reads as jitter.
    el.scrollTo({ top: el.scrollHeight, behavior: "auto" })
  }, [html, following])

  function jumpToLatest() {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" })
    setFollowing(true)
  }

  function handleScroll() {
    const el = scrollRef.current
    if (!el) return
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < FOLLOW_THRESHOLD
    setFollowing(atBottom)
  }

  const langLabel = LANG_LABELS[lang] ?? lang.toUpperCase()
  const fileDir = filename ? filename.split("/").slice(0, -1).join("/") : null
  const fileName = filename ? filename.split("/").pop() : null

  return (
    <div
      data-slot="agent-code-block"
      className={cn("relative overflow-hidden rounded-xl border bg-card font-mono text-[13px]", className)}
    >
      <div className="flex items-center justify-between gap-3 border-b bg-muted/40 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs">
          <span className="inline-flex h-5 shrink-0 items-center rounded border bg-card px-1.5 font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            {langLabel}
          </span>
          {filename && (
            <>
              <FileIcon className="size-3.5 shrink-0 text-muted-foreground" />
              <span className="truncate font-mono text-muted-foreground">
                {fileDir && <span className="text-foreground">{fileDir}/</span>}
                <span className="font-medium text-foreground">{fileName}</span>
              </span>
            </>
          )}
          {streaming && (
            <span className="ml-1 flex shrink-0 items-center gap-1.5 text-muted-foreground">
              <motion.span
                animate={{ opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="size-1.5 rounded-full bg-status-good"
              />
              Generating
            </span>
          )}
        </div>
        <CopyButton text={code} />
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={cn(
          "max-h-80 overflow-y-auto py-4 text-[13px] leading-relaxed",
          "[counter-reset:line] [scrollbar-gutter:stable] [scrollbar-width:thin]",
          "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent",
          "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border",
          "[&::-webkit-scrollbar-thumb:hover]:bg-muted-foreground/40",
          "[&_pre]:!bg-transparent [&_pre]:!p-0",
          "[&_code]:font-mono [&_code]:text-[13px]",
          "[&_.line]:relative [&_.line]:inline-block [&_.line]:w-full [&_.line]:pr-4 [&_.line]:pl-12",
          "[&_.line]:before:absolute [&_.line]:before:left-4 [&_.line]:before:w-6 [&_.line]:before:[counter-increment:line] [&_.line]:before:content-[counter(line)] [&_.line]:before:text-right [&_.line]:before:text-muted-foreground/40 [&_.line]:before:select-none [&_.line]:before:tabular-nums",
          "[&_.focused]:bg-foreground/[0.07]",
          "[&_pre:has(.focused)_.line:not(.focused)]:opacity-40 [&_pre:has(.focused)_.line:not(.focused)]:transition-opacity"
        )}
      >
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="pr-4 pl-12">
            <code>{code}</code>
          </pre>
        )}
      </div>

      {!following && (
        <motion.button
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          whileTap={{ scale: 0.96 }}
          onClick={jumpToLatest}
          className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full border bg-card px-3 py-1 text-xs font-medium shadow-md hover:bg-muted"
        >
          Jump to latest
        </motion.button>
      )}
    </div>
  )
}

export { AgentCodeBlock }`

const agentCodeBlockUsageCode = `import * as React from "react"
import { AgentCodeBlock } from "@/components/ditherui/agent-code-block"

export function Example() {
  const [code, setCode] = React.useState("")

  // e.g. inside a useChat/useCompletion onToken handler:
  // setCode((prev) => prev + delta)

  return (
    <AgentCodeBlock
      code={code}
      lang="tsx"
      filename="agent/output.tsx"
      streaming
      focusedLines={[3, 4]}
    />
  )
}`

const agentCodeBlockProps = [
  { name: "code", type: "string", default: "—" },
  { name: "lang", type: "string", default: '"tsx"' },
  { name: "filename", type: "string", default: "—" },
  { name: "focusedLines", type: "number[]", default: "—" },
  { name: "streaming", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const DEMO_SNIPPET = `export function greet(name: string) {
  const trimmed = name.trim()
  if (!trimmed) {
    return "Hello, stranger!"
  }
  return \`Hello, \${trimmed}!\`
}`

const REVEAL_INTERVAL = 55
const REVEAL_CHUNK = 1
const HOLD_DURATION = 2600

function CodeBlockDemo() {
  const [length, setLength] = React.useState(0)
  const streaming = length < DEMO_SNIPPET.length

  React.useEffect(() => {
    const timer = setTimeout(
      () => {
        setLength((n) => (n >= DEMO_SNIPPET.length ? 0 : Math.min(n + REVEAL_CHUNK, DEMO_SNIPPET.length)))
      },
      streaming ? REVEAL_INTERVAL : HOLD_DURATION
    )
    return () => clearTimeout(timer)
  }, [length, streaming])

  return (
    <div className="w-full max-w-md">
      <AgentCodeBlock
        code={DEMO_SNIPPET.slice(0, length)}
        lang="tsx"
        filename="agent/greet.ts"
        streaming={streaming}
        focusedLines={[2, 3, 4]}
      />
    </div>
  )
}

export function CodeBlockPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Code Block</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Code Block"
        description="A syntax-highlighted code surface with stable streaming updates, line numbers, focused lines, smooth following, and copy feedback."
        component="agent-code-block"
        code={agentCodeBlockCode}
        filename="components/ditherui/agent-code-block.tsx"
        usageCode={agentCodeBlockUsageCode}
        props={agentCodeBlockProps}
        renderPreview={() => <CodeBlockDemo />}
      />
    </div>
  )
}
