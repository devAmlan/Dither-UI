import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { CitationCard, type CitationSegment } from "@/components/ditherui/citations"

const SPRING = { type: "spring", stiffness: 500, damping: 32 } as const

const DEFAULT_SEGMENTS: CitationSegment[] = [
  { text: "Sleep plays a central role in memory, because the brain replays and strengthens new connections overnight" },
  {
    text: "",
    sources: [
      { title: "How sleep consolidates memory", url: "https://nature.example.com/sleep-memory", description: "Replay during slow-wave sleep moves fresh memories from short-term storage into long-term networks.", kind: "Research" },
      { title: "Sleep and learning in adults", url: "https://journal.example.org/sleep-learning", description: "Participants who slept after studying recalled markedly more than those who stayed awake.", kind: "Study" },
    ],
  },
  { text: ". Even a short nap can help, and skipping sleep after learning erases much of the gain" },
  {
    text: "",
    sources: [
      { title: "Naps and memory retention", url: "https://health.example.edu/naps", description: "A 90-minute nap improved recall about as much as a full night's sleep in a controlled trial.", kind: "Trial" },
    ],
  },
  { text: "." },
]

type NumberedCitationProps = CitationSegment & {
  /** Footnote number shown in the chip. */
  number: number
}

/** Cited text, then a small numbered chip; hovering the chip opens the sources card. */
function NumberedCitation({ text, sources = [], number }: NumberedCitationProps) {
  const [open, setOpen] = React.useState(false)
  if (sources.length === 0) return <>{text}</>

  return (
    <>
      <span
        className={cn(
          "underline decoration-dotted decoration-1 underline-offset-4 transition-colors duration-200",
          open ? "decoration-foreground" : "decoration-muted-foreground/50"
        )}
      >
        {text}
      </span>
      <span className="relative inline-block align-super" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <motion.button
          type="button"
          aria-label={"Sources for note " + number}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING}
          className={cn(
            "mx-0.5 inline-flex size-4 items-center justify-center rounded-full text-[10px] leading-none font-semibold tabular-nums transition-colors",
            open ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
          )}
        >
          {number}
        </motion.button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              transition={SPRING}
              style={{ transformOrigin: "top center" }}
              className="absolute top-full left-1/2 z-50 w-80 max-w-[80vw] -translate-x-1/2 pt-2 align-baseline text-sm leading-normal font-normal"
            >
              <CitationCard sources={sources} />
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    </>
  )
}

export type CitationsNumberedProps = React.ComponentProps<"p"> & {
  /** Text segments, each optionally carrying sources. */
  segments?: CitationSegment[]
}

function CitationsNumbered({ className, segments = DEFAULT_SEGMENTS, ...props }: CitationsNumberedProps) {
  // Pure pass: each cited segment gets the next footnote number.
  const numbers = segments.reduce<number[]>((acc, segment) => {
    const last = acc[acc.length - 1] ?? 0
    return [...acc, segment.sources && segment.sources.length > 0 ? last + 1 : last]
  }, [])

  return (
    <p data-slot="citations-numbered" className={cn("max-w-xl text-sm leading-relaxed", className)} {...props}>
      {segments.map((segment, i) => (
        <NumberedCitation key={i} {...segment} number={numbers[i]} />
      ))}
    </p>
  )
}

export { CitationsNumbered }
