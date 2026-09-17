import * as React from "react"
import { motion } from "framer-motion"
import { FileIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { ExpandableCode } from "@/components/expandable-code"

const LANG_LABELS: Record<string, string> = {
  tsx: "TSX",
  typescript: "TS",
  ts: "TS",
  javascript: "JS",
  js: "JS",
  jsx: "JSX",
  css: "CSS",
  json: "JSON",
  bash: "Shell",
  sh: "Shell",
}

const THEME = "github-dark-high-contrast"

// Loaded once and reused by every CodeBlock on the page instead of re-parsing
// grammars/themes per instance. Uses shiki's fine-grained core with explicit
// per-language imports (not the top-level "shiki" bundle, which drags in every
// grammar shiki ships as separate chunks) and the pure-JS regex engine so no
// wasm asset is needed for a handful of docs code samples.
let highlighterPromise: ReturnType<typeof loadHighlighter> | null = null

async function loadHighlighter() {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, theme, tsx, typescript, javascript, jsx, css, json, bash] =
    await Promise.all([
      import("shiki/core"),
      import("shiki/engine/javascript"),
      import("shiki/themes/github-dark-high-contrast.mjs"),
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/typescript.mjs"),
      import("shiki/langs/javascript.mjs"),
      import("shiki/langs/jsx.mjs"),
      import("shiki/langs/css.mjs"),
      import("shiki/langs/json.mjs"),
      import("shiki/langs/bash.mjs"),
    ])

  return createHighlighterCore({
    themes: [theme.default],
    langs: [tsx.default, typescript.default, javascript.default, jsx.default, css.default, json.default, bash.default],
    engine: createJavaScriptRegexEngine(),
  })
}

function getHighlighter() {
  highlighterPromise ??= loadHighlighter()
  return highlighterPromise
}

export function CodeBlock({
  code,
  lang = "tsx",
  filename,
}: {
  code: string
  lang?: string
  filename?: string
}) {
  const trimmed = code.trim()
  const [html, setHtml] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false

    Promise.all([getHighlighter(), import("@shikijs/transformers")]).then(
      ([highlighter, { transformerNotationHighlight, transformerNotationDiff, transformerNotationFocus }]) => {
        if (cancelled) return
        setHtml(
          highlighter.codeToHtml(trimmed, {
            lang,
            theme: THEME,
            transformers: [
              transformerNotationHighlight(),
              transformerNotationDiff(),
              transformerNotationFocus(),
            ],
          })
        )
      }
    )

    return () => {
      cancelled = true
    }
  }, [trimmed, lang])

  const langLabel = LANG_LABELS[lang] ?? lang.toUpperCase()
  const fileDir = filename ? filename.split("/").slice(0, -1).join("/") : null
  const fileName = filename ? filename.split("/").pop() : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="overflow-hidden rounded-xl border bg-card font-mono text-[13px]"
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
        </div>
        <CopyButton text={trimmed} />
      </div>

      <ExpandableCode>
        <div
          className={cn(
            "px-0 py-4 text-[13px] leading-relaxed",
            "[&_pre]:!bg-transparent [&_pre]:!p-0",
            "[&_code]:font-mono [&_code]:text-[13px]",
            "[&_.line]:px-4",
            "[&_.highlighted]:bg-foreground/[0.07] [&_.highlighted]:border-l-2 [&_.highlighted]:border-blue-500 [&_.highlighted]:!pl-[14px]",
            "[&_.diff.add]:bg-green-500/10 [&_.diff.add]:border-l-2 [&_.diff.add]:border-green-500 [&_.diff.add]:!pl-[14px]",
            "[&_.diff.remove]:bg-red-500/10 [&_.diff.remove]:border-l-2 [&_.diff.remove]:border-red-500 [&_.diff.remove]:!pl-[14px]",
            "[&_.focused]:opacity-100 [&_pre:has(.focused)_.line:not(.focused)]:opacity-30 [&_pre:has(.focused)_.line:not(.focused)]:transition-opacity"
          )}
        >
          {html ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <pre className="px-4">
              <code>{trimmed}</code>
            </pre>
          )}
        </div>
      </ExpandableCode>
    </motion.div>
  )
}
