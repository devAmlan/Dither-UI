import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type CitationSource = {
  title: string
  url: string
  description: string
  /** Short label shown as a badge, e.g. "Research". */
  kind?: string
}

export type CitationSegment = {
  text: string
  /** Sources backing this text. The first one names the pill; the rest show as "+N". */
  sources?: CitationSource[]
}

// Sources cycle through the chart tokens by position, so the colors follow the theme. Full class names so Tailwind can see them.
const TONES = [
  { logo: "bg-chart-1/15 text-chart-1", bar: "bg-chart-1", text: "text-chart-1", mark: "bg-chart-1/15" },
  { logo: "bg-chart-2/15 text-chart-2", bar: "bg-chart-2", text: "text-chart-2", mark: "bg-chart-2/15" },
  { logo: "bg-chart-3/15 text-chart-3", bar: "bg-chart-3", text: "text-chart-3", mark: "bg-chart-3/15" },
  { logo: "bg-chart-4/15 text-chart-4", bar: "bg-chart-4", text: "text-chart-4", mark: "bg-chart-4/15" },
  { logo: "bg-chart-5/15 text-chart-5", bar: "bg-chart-5", text: "text-chart-5", mark: "bg-chart-5/15" },
]

const getTone = (index: number) => TONES[index % TONES.length]

const SPRING = { type: "spring", stiffness: 500, damping: 32 } as const

const DEFAULT_SEGMENTS: CitationSegment[] = [
  { text: "According to recent studies, artificial intelligence has shown remarkable progress in natural language processing. " },
  {
    text: "The technology continues to evolve rapidly, with new breakthroughs being announced regularly",
    sources: [
      { title: "Advances in Natural Language Processing", url: "https://example.com/nlp-advances", description: "A comprehensive study on the recent developments in natural language processing technologies and their real-world applications.", kind: "Research" },
      { title: "Scaling Laws for Language Models", url: "https://research.example.org/scaling-laws", description: "How model quality improves predictably with more data, parameters and compute.", kind: "Paper" },
      { title: "A Survey of Transformer Architectures", url: "https://papers.example.edu/transformer-survey", description: "A review of the architectures that now underpin most modern language systems.", kind: "Survey" },
      { title: "Evaluating Language Model Reasoning", url: "https://bench.example.ai/reasoning", description: "Benchmarks and methods for measuring multi-step reasoning in large models.", kind: "Benchmark" },
      { title: "Multilingual NLP in Practice", url: "https://blog.example.dev/multilingual-nlp", description: "Lessons from deploying language models across dozens of languages.", kind: "Blog" },
      { title: "The State of AI Report", url: "https://stateof.example.com/ai", description: "A yearly overview of research, industry, policy and safety in AI.", kind: "Report" },
    ],
  },
  { text: "." },
]

function getHostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

/** A letter "logo" for a source, tinted by its position. Swap for a real favicon if you have one. */
function SourceLogo({ source, index, className }: { source: CitationSource; index: number; className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-lg font-semibold uppercase", getTone(index).logo, className)}>
      {getHostname(source.url).charAt(0)}
    </span>
  )
}

export function CitationCard({ sources }: { sources: CitationSource[] }) {
  const [[index, direction], setPage] = React.useState([0, 0])
  const source = sources[index]

  function turn(step: number) {
    setPage(([current]) => [(current + step + sources.length) % sources.length, step])
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg">
      <div className="flex items-center justify-between border-b bg-muted/50 px-2 py-1.5">
        <div className="flex gap-0.5">
          {[-1, 1].map((step) => (
            <motion.button
              key={step}
              type="button"
              aria-label={step < 0 ? "Previous source" : "Next source"}
              onClick={() => turn(step)}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {step < 0 ? <ArrowLeftIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
            </motion.button>
          ))}
        </div>
        <span className="pr-1 text-xs text-muted-foreground tabular-nums">
          {index + 1}/{sources.length}
        </span>
      </div>

      <div className="h-0.5 bg-muted">
        <motion.div
          animate={{ width: `${((index + 1) / sources.length) * 100}%` }}
          transition={SPRING}
          className={cn("h-full", getTone(index).bar)}
        />
      </div>

      <div className="relative h-52 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.a
            key={index}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 24 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -24 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={SPRING}
            className="group absolute inset-0 flex flex-col gap-3 p-4"
          >
            <span className="flex items-center gap-3">
              <SourceLogo source={source} index={index} className="size-10 text-base" />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="line-clamp-2 text-sm leading-snug font-medium">{source.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{getHostname(source.url)}</span>
              </span>
            </span>
            <span className="line-clamp-3 text-sm leading-snug text-muted-foreground">{source.description}</span>
            <span className="mt-auto flex items-center justify-between text-xs">
              {source.kind ? (
                <span className={cn("rounded-full px-2 py-0.5 font-medium", getTone(index).logo)}>{source.kind}</span>
              ) : (
                <span />
              )}
              <span className={cn("flex items-center gap-0.5 font-medium", getTone(index).text)}>
                Visit source
                <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </span>
          </motion.a>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** Cited text plus a pill; hovering the pill (or the card) opens a card that pages through the sources. */
function Citation({ text, sources = [] }: CitationSegment) {
  const [open, setOpen] = React.useState(false)
  if (sources.length === 0) return <>{text}</>
  const extra = sources.length - 1

  return (
    <>
      <span className={cn("rounded-sm transition-colors duration-200", open && getTone(0).mark)}>{text}</span>{" "}
      <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-full bg-muted py-0.5 pr-2 pl-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
        >
          <span className="flex -space-x-1">
            {sources.slice(0, 3).map((source, i) => (
              <SourceLogo key={source.url} source={source} index={i} className="size-4 rounded-full text-[9px] ring-2 ring-muted" />
            ))}
          </span>
          {getHostname(sources[0].url)}
          {extra > 0 && <span className="text-muted-foreground">+{extra}</span>}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={SPRING}
              style={{ transformOrigin: "top right" }}
              className="absolute top-full right-0 z-50 w-80 max-w-[80vw] pt-2"
            >
              <CitationCard sources={sources} />
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </>
  )
}

export type CitationsProps = React.ComponentProps<"p"> & {
  /** Text segments, each optionally carrying sources. */
  segments?: CitationSegment[]
}

function Citations({ className, segments = DEFAULT_SEGMENTS, ...props }: CitationsProps) {
  return (
    <p data-slot="citations" className={cn("max-w-xl text-sm leading-relaxed", className)} {...props}>
      {segments.map((segment, i) => (
        <Citation key={i} {...segment} />
      ))}
    </p>
  )
}

export { Citations }
