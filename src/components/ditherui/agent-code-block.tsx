import * as React from "react"
import { motion } from "framer-motion"
import { FileIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { getHighlighter, LANG_LABELS, SHIKI_THEME } from "@/lib/shiki-highlighter"

// How close to the bottom (px) counts as "at the bottom" for auto-follow.
const FOLLOW_THRESHOLD = 48

type AgentCodeBlockOwnProps = {
  /** Full code so far — pass a growing string as tokens stream in. */
  code: string
  /** Language used for syntax highlighting. */
  lang?: string
  /** File name shown in the header. */
  filename?: string
  /** 1-indexed lines to keep in focus; other lines dim. */
  focusedLines?: number[]
  /** Shows a "Generating" pulse in the header and keeps the view pinned to the newest line. */
  streaming?: boolean
  /** Extra classes for the root element. */
  className?: string
}

export type AgentCodeBlockProps = AgentCodeBlockOwnProps & Omit<React.ComponentProps<"div">, keyof AgentCodeBlockOwnProps>

function AgentCodeBlock({
  code,
  lang = "tsx",
  filename,
  focusedLines,
  streaming = false,
  className,
  ...props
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
    <div {...props}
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
          "[counter-reset:line] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "[&_pre]:[scrollbar-width:none] [&_pre::-webkit-scrollbar]:hidden",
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

export { AgentCodeBlock }
