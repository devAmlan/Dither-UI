import * as React from "react"
import { motion } from "framer-motion"
import { FileIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { ExpandableCode } from "@/components/expandable-code"
import { getHighlighter, LANG_LABELS, SHIKI_THEME as THEME } from "@/lib/shiki-highlighter"

export function CodeBlock({
  code,
  lang = "tsx",
  filename,
  className,
}: {
  code: string
  lang?: string
  filename?: string
  className?: string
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
      className={cn("overflow-hidden rounded-xl border bg-card font-mono text-[13px]", className)}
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
            "[&_pre]:[scrollbar-width:none] [&_pre::-webkit-scrollbar]:hidden",
            "[&_code]:font-mono [&_code]:text-[13px]",
            "[&_.line]:px-4",
            "[&_.highlighted]:bg-foreground/[0.07] [&_.highlighted]:border-l-2 [&_.highlighted]:border-blue-500 [&_.highlighted]:!pl-[14px]",
            "[&_.diff.add]:bg-status-good/10 [&_.diff.add]:border-l-2 [&_.diff.add]:border-status-good [&_.diff.add]:!pl-[14px]",
            "[&_.diff.remove]:bg-status-bad/10 [&_.diff.remove]:border-l-2 [&_.diff.remove]:border-status-bad [&_.diff.remove]:!pl-[14px]",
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
