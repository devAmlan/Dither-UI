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
import { AgentInlineDiff, type DiffLine } from "@/components/ditherui/agent-inline-diff"

const agentInlineDiffCode = `import * as React from "react"
import { CheckIcon, FileIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { getHighlighter, LANG_LABELS, SHIKI_THEME } from "@/lib/shiki-highlighter"

export type DiffLine = {
  type: "add" | "remove" | "context"
  content: string
}

export type AgentInlineDiffProps = {
  lines: DiffLine[]
  lang?: string
  filename?: string
  className?: string
}

function AgentInlineDiff({ lines, lang = "tsx", filename, className }: AgentInlineDiffProps) {
  const [html, setHtml] = React.useState<string | null>(null)
  const [status, setStatus] = React.useState<"pending" | "accepted" | "rejected">("pending")

  const code = React.useMemo(() => lines.map((l) => l.content).join("\\n"), [lines])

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
                const diff = lines[line - 1]
                if (diff?.type === "add") this.addClassToHast(node, "diff-add")
                if (diff?.type === "remove") this.addClassToHast(node, "diff-remove")
                node.properties.style = \`--i:\${line - 1}\`
              },
            },
          ],
        })
      )
    })

    return () => {
      cancelled = true
    }
  }, [code, lang, lines])

  const added = lines.filter((l) => l.type === "add").length
  const removed = lines.filter((l) => l.type === "remove").length
  const afterCode = lines
    .filter((l) => l.type !== "remove")
    .map((l) => l.content)
    .join("\\n")

  const langLabel = LANG_LABELS[lang] ?? lang.toUpperCase()
  const fileDir = filename ? filename.split("/").slice(0, -1).join("/") : null
  const fileName = filename ? filename.split("/").pop() : null

  return (
    <div
      data-slot="agent-inline-diff"
      data-status={status}
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card font-mono text-[13px]",
        className
      )}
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
          <span className="ml-1 flex shrink-0 items-center gap-1.5 tabular-nums">
            <span className="text-status-good">+{added}</span>
            <span className="text-status-bad">-{removed}</span>
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {status === "pending" ? (
            <>
              <button
                aria-label="Reject changes"
                onClick={() => setStatus("rejected")}
                className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-status-bad/10 hover:text-status-bad active:scale-[0.96]"
              >
                <XIcon className="size-3.5" />
              </button>
              <button
                aria-label="Accept changes"
                onClick={() => setStatus("accepted")}
                className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-status-good/10 hover:text-status-good active:scale-[0.96]"
              >
                <CheckIcon className="size-3.5" />
              </button>
            </>
          ) : (
            <span
              className={cn(
                "text-xs font-medium",
                status === "accepted" ? "text-status-good" : "text-status-bad"
              )}
            >
              {status === "accepted" ? "Applied" : "Discarded"}
            </span>
          )}
          <CopyButton text={status === "rejected" ? code : afterCode} />
        </div>
      </div>

      <div
        className={cn(
          "overflow-x-auto py-4 text-[13px] leading-relaxed",
          "[counter-reset:line] [scrollbar-gutter:stable] [scrollbar-width:thin]",
          "[&_pre]:!bg-transparent [&_pre]:!p-0",
          "[&_code]:font-mono [&_code]:text-[13px]",
          "[&_.line]:relative [&_.line]:inline-block [&_.line]:w-full [&_.line]:pr-4 [&_.line]:pl-9 [&_.line]:transition-[background-color,opacity] [&_.line]:duration-300",
          "[&_.line]:before:absolute [&_.line]:before:left-3 [&_.line]:before:w-4 [&_.line]:before:text-center [&_.line]:before:select-none",
          "[&_.diff-add]:before:content-['+'] [&_.diff-remove]:before:content-['−']",
          "[&_.diff-add]:bg-status-good/10 [&_.diff-add]:before:text-status-good",
          "[&_.diff-remove]:bg-status-bad/10 [&_.diff-remove]:before:text-status-bad",
          "[&_.diff-add]:animate-in [&_.diff-add]:fade-in [&_.diff-add]:slide-in-from-left-2 [&_.diff-add]:fill-mode-backwards [&_.diff-add]:duration-300",
          "[&_.diff-remove]:animate-in [&_.diff-remove]:fade-in [&_.diff-remove]:slide-in-from-left-2 [&_.diff-remove]:fill-mode-backwards [&_.diff-remove]:duration-300",
          "[&_.diff-add]:[animation-delay:calc(var(--i)*35ms)] [&_.diff-remove]:[animation-delay:calc(var(--i)*35ms)]",
          "[&[data-status=accepted]_.diff-remove]:bg-transparent [&[data-status=accepted]_.diff-remove]:opacity-40 [&[data-status=accepted]_.diff-remove]:line-through [&[data-status=accepted]_.diff-remove]:before:opacity-0",
          "[&[data-status=accepted]_.diff-add]:bg-transparent",
          "[&[data-status=rejected]_.diff-add]:bg-transparent [&[data-status=rejected]_.diff-add]:opacity-40 [&[data-status=rejected]_.diff-add]:line-through [&[data-status=rejected]_.diff-add]:before:opacity-0",
          "[&[data-status=rejected]_.diff-remove]:bg-transparent"
        )}
      >
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="pr-4 pl-9">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  )
}

export { AgentInlineDiff }`

const agentInlineDiffUsageCode = `import { AgentInlineDiff, type DiffLine } from "@/components/ditherui/agent-inline-diff"

const lines: DiffLine[] = [
  { type: "context", content: "function total(items: Item[]) {" },
  { type: "remove", content: "  return items.reduce((sum, i) => sum + i.price, 0)" },
  { type: "add", content: "  return items.reduce((sum, i) => sum + i.price * i.qty, 0)" },
  { type: "context", content: "}" },
]

export function Example() {
  return <AgentInlineDiff lines={lines} lang="ts" filename="src/lib/total.ts" />
}`

const agentInlineDiffProps = [
  { name: "lines", type: "DiffLine[]", default: "—" },
  { name: "lang", type: "string", default: '"tsx"' },
  { name: "filename", type: "string", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const demoLines: DiffLine[] = [
  { type: "context", content: "export function formatPrice(cents: number) {" },
  { type: "remove", content: "  return `$${(cents / 100).toFixed(2)}`" },
  { type: "add", content: "  const value = (cents / 100).toFixed(2)" },
  { type: "add", content: "  return new Intl.NumberFormat(\"en-US\", {" },
  { type: "add", content: "    style: \"currency\"," },
  { type: "add", content: "    currency: \"USD\"," },
  { type: "add", content: "  }).format(Number(value))" },
  { type: "context", content: "}" },
]

export function AgentInlineDiffPage() {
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
            <BreadcrumbPage>Inline Diff</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Inline Diff"
        description="Shows an agent's proposed code change as a colored inline diff — added and removed lines stagger in on mount, syntax highlighting comes from the shared Shiki highlighter, and Accept/Reject controls resolve the diff with an animated state change."
        component="agent-inline-diff"
        code={agentInlineDiffCode}
        filename="components/ditherui/agent-inline-diff.tsx"
        usageCode={agentInlineDiffUsageCode}
        props={agentInlineDiffProps}
        renderPreview={() => (
          <div className="w-full max-w-lg">
            <AgentInlineDiff lines={demoLines} lang="ts" filename="src/lib/format-price.ts" />
          </div>
        )}
      />
    </div>
  )
}
