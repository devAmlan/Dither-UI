import * as React from "react"
import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion"
import { CheckIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const Vote = { Up: "up", Down: "down" } as const
type Vote = (typeof Vote)[keyof typeof Vote]

const THANKS_DELAY_MS = 750
const SPARK_COUNT = 6
const SPARK_DISTANCE_PX = 18

// Per-vote icon motion: the thumb tilts and pops (up) or dips (down), like YouTube's like button.
const IconMotion: Record<Vote, TargetAndTransition> = {
  [Vote.Up]: { rotate: [0, -28, 8, 0], scale: [1, 1.5, 0.95, 1] },
  [Vote.Down]: { rotate: [0, 18, -6, 0], y: [0, 3, 0], scale: [1, 1.25, 1] },
}

const REASONS = ["Hard to follow", "Out of date", "Missing example", "Other"] as const

export type HelpfulVoteProps = {
  question?: string
  onSubmit?: (vote: Vote, reasons: string[]) => void
  className?: string
}

/** An inline "Was this helpful?" bar. Thumbs up thanks you straight away; thumbs down opens a row of reason chips, then Send. Everything lives in one framed strip that grows and shrinks with the content. */
function HelpfulVote({ question = "Was this page helpful?", onSubmit, className }: HelpfulVoteProps) {
  const [vote, setVote] = React.useState<Vote | null>(null)
  const [reasons, setReasons] = React.useState<string[]>([])
  const [sent, setSent] = React.useState(false)

  function toggleReason(reason: string) {
    setReasons((prev) => (prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]))
  }

  // Thumbs up plays its animation first, then flips to the thanks row.
  React.useEffect(() => {
    if (vote !== Vote.Up || sent) return
    const timer = window.setTimeout(() => {
      setSent(true)
      onSubmit?.(Vote.Up, [])
    }, THANKS_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [vote, sent, onSubmit])

  function handleVote(next: Vote) {
    if (vote === Vote.Up) return
    setVote(next)
  }

  function handleSend() {
    setSent(true)
    onSubmit?.(Vote.Down, reasons)
  }

  function handleUndo() {
    setVote(null)
    setReasons([])
    setSent(false)
  }

  return (
    <motion.div layout data-slot="helpful-vote" transition={{ type: "spring", stiffness: 380, damping: 34 }} className={cn("w-full max-w-md", className)}>
      <motion.div layout className="overflow-hidden rounded-2xl border bg-card px-4 py-3">
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="thanks" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-sm">
              <span className="flex size-5 items-center justify-center rounded-full bg-status-good/15 text-status-good">
                <CheckIcon className="size-3" />
              </span>
              <span className="flex-1">Thanks for the feedback.</span>
              <button type="button" onClick={handleUndo} className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
                Undo
              </button>
            </motion.div>
          ) : (
            <motion.div key="ask" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm">{question}</p>
                <div className="flex items-center rounded-xl bg-muted p-1">
                  {([Vote.Up, Vote.Down] as const).map((option) => {
                    const Icon = option === Vote.Up ? ThumbsUpIcon : ThumbsDownIcon
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-label={option === Vote.Up ? "Yes, helpful" : "No, not helpful"}
                        aria-pressed={vote === option}
                        onClick={() => handleVote(option)}
                        className="relative flex size-6 items-center justify-center rounded-lg outline-none"
                      >
                        {vote === option && (
                          <motion.span layoutId="helpful-vote-active" transition={{ type: "spring", stiffness: 400, damping: 30 }} className="absolute inset-0 rounded-lg border bg-background shadow-sm" />
                        )}
                        {vote === option && option === Vote.Up &&
                          Array.from({ length: SPARK_COUNT }, (_, i) => {
                            const angle = (i / SPARK_COUNT) * Math.PI * 2
                            return (
                              <motion.span
                                key={i}
                                aria-hidden
                                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                animate={{ x: Math.cos(angle) * SPARK_DISTANCE_PX, y: Math.sin(angle) * SPARK_DISTANCE_PX, opacity: 0, scale: 0.3 }}
                                transition={{ duration: 0.55, ease: "easeOut", delay: 0.12 }}
                                className="pointer-events-none absolute size-1 rounded-full bg-foreground"
                              />
                            )
                          })}
                        <motion.span
                          key={vote === option ? "active" : "idle"}
                          animate={vote === option ? IconMotion[option] : undefined}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="relative z-10 flex"
                        >
                          <Icon className={cn("size-3.5 transition-colors", vote === option ? "fill-current text-foreground" : "text-muted-foreground")} />
                        </motion.span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {vote === Vote.Down && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 340, damping: 34 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center gap-2 pb-1">
                      {REASONS.map((reason) => {
                        const on = reasons.includes(reason)
                        return (
                          <motion.button
                            key={reason}
                            type="button"
                            aria-pressed={on}
                            onClick={() => toggleReason(reason)}
                            whileTap={{ scale: 0.94 }}
                            className={cn(
                              "rounded-full border px-3 py-1 text-xs transition-colors",
                              on ? "border-foreground/30 bg-foreground/10 text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {reason}
                          </motion.button>
                        )
                      })}
                      <button
                        type="button"
                        onClick={handleSend}
                        className="ml-auto rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground transition-transform active:scale-95"
                      >
                        Send
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

export { HelpfulVote }
