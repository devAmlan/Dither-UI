import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

const PHRASE_MS = 2400
const DEFAULT_PHRASES = ["Thinking", "Reading the context", "Weighing options", "Drafting a reply"]

export type ThinkingTextProps = React.ComponentProps<"div"> & {
  /** Status lines that cycle while the agent works; one phrase stays put. */
  phrases?: string[]
  /** Show a live "4s" counter after the phrase. */
  showElapsed?: boolean
  /** Milliseconds each phrase stays before the next. */
  interval?: number
  /** Freeze the shimmer, the phrase rotation and the timer. */
  paused?: boolean
}

/** Shimmering "the agent is thinking" label: phrases crossfade into one another, a dot trail pulses, and an optional timer counts up. */
function ThinkingText({ phrases = DEFAULT_PHRASES, showElapsed = true, interval = PHRASE_MS, paused = false, className, ...props }: ThinkingTextProps) {
  const [index, setIndex] = React.useState(0)
  const [elapsed, setElapsed] = React.useState(0)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    if (phrases.length < 2 || paused) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval)
    return () => window.clearInterval(id)
  }, [phrases.length, interval, paused])

  React.useEffect(() => {
    if (!showElapsed || paused) return
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [showElapsed, paused])

  return (
    <div
      data-slot="thinking-text"
      role="status"
      className={cn("inline-flex items-baseline gap-2 text-sm font-medium", className)}
      {...props}
    >
      {/* All phrases share one grid cell, so the box keeps the widest width and a crossfade never shifts the layout. */}
      <span className="inline-grid">
        {phrases.map((phrase, i) => (
          <motion.span
            key={phrase}
            aria-hidden={i !== index}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="col-start-1 row-start-1 inline-flex items-baseline"
          >
            <TextShimmer paused={paused}>{phrase}</TextShimmer>
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={reduceMotion || paused ? undefined : { opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: dot * 0.2 }}
                className="text-muted-foreground"
              >
                .
              </motion.span>
            ))}
          </motion.span>
        ))}
      </span>
      {showElapsed && <span className="font-mono text-xs text-muted-foreground tabular-nums">{elapsed}s</span>}
    </div>
  )
}

export { ThinkingText }
