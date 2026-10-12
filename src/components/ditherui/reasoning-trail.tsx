import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { DitherOrb } from "@/components/ditherui/dither-loader"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

export type TrailResult = { domain: string; title: string }

export type TrailStep = {
  id: string
  label: string
  detail?: string
  /** Search hits shown as chips under the step. */
  results?: TrailResult[]
  /** Tailwind gradient classes, one per image tile (swap for real thumbnails). */
  images?: string[]
}

const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const
const STEP_MS = 1800
const COLLAPSE_DELAY_MS = 900

const DEFAULT_STEPS: TrailStep[] = [
  { id: "understand", label: "Understanding the question", detail: "You want to know why consistent sleep helps memory — I'll look for studies and keep the answer practical." },
  {
    id: "search",
    label: "Searching the web",
    results: [
      { domain: "nature.com", title: "How sleep consolidates memory" },
      { domain: "sleepfoundation.org", title: "The adolescent sleep gap" },
      { domain: "cell.com", title: "Light exposure and circadian timing" },
    ],
  },
  { id: "visuals", label: "Reviewing visual references", images: ["from-sky-400/40 to-violet-400/40", "from-emerald-400/40 to-sky-400/40", "from-amber-400/40 to-rose-400/40"] },
  { id: "draft", label: "Drafting the answer", detail: "Lead with the mechanism, then give three habits that make it stick." },
]

const stepVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: SPRING },
}

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
}

const popVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 6 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 500, damping: 28 } },
}

function StepNode({ state }: { state: "done" | "active" }) {
  return (
    <span className="relative flex size-5 shrink-0 items-center justify-center">
      {state === "active" && (
        <motion.span
          aria-hidden
          animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
          className="absolute size-3 rounded-full bg-violet-500"
        />
      )}
      <motion.span
        layout
        transition={SPRING}
        className={cn(
          "relative flex items-center justify-center rounded-full border",
          state === "done" ? "size-5 border-status-good bg-status-good text-background" : "size-3 border-violet-500 bg-violet-500"
        )}
      >
        <AnimatePresence>
          {state === "done" && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 20 }} className="flex">
              <CheckIcon className="size-3" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </span>
  )
}

const TILE_LOAD_MS = 500
const TILE_LOAD_STAGGER_MS = 250

function ImageTile({ gradient, index, total, dimmed, selected, onHover, onSelect, ringId }: {
  gradient: string
  index: number
  total: number
  dimmed: boolean
  selected: boolean
  onHover: (hovering: boolean) => void
  onSelect: () => void
  ringId: string
}) {
  const [loaded, setLoaded] = React.useState(false)

  // Fake "fetching" so the skeleton → image reveal is visible; swap for a real onLoad.
  React.useEffect(() => {
    const id = window.setTimeout(() => setLoaded(true), TILE_LOAD_MS + index * TILE_LOAD_STAGGER_MS)
    return () => window.clearTimeout(id)
  }, [index])

  return (
    <motion.button
      type="button"
      variants={popVariants}
      animate={{ opacity: dimmed ? 0.45 : 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      onHoverStart={() => onHover(true)}
      onHoverEnd={() => onHover(false)}
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Reference ${index + 1} of ${total}`}
      className="group relative h-14 w-20 overflow-hidden rounded-lg border bg-muted"
    >
      <AnimatePresence initial={false}>
        {loaded ? (
          <motion.span
            key="image"
            initial={{ opacity: 0, filter: "blur(8px)", scale: 1.15 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn("absolute inset-0 bg-gradient-to-br", gradient)}
          />
        ) : (
          <motion.span
            key="skeleton"
            exit={{ opacity: 0 }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.span
              aria-hidden
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
            />
          </motion.span>
        )}
      </AnimatePresence>

      <span className="pointer-events-none absolute bottom-1 left-1 rounded-full bg-background/80 px-1.5 text-[10px] leading-4 font-medium tabular-nums opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
        {index + 1}/{total}
      </span>

      {selected && (
        <motion.span layoutId={ringId} transition={SPRING} className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-inset ring-violet-500" />
      )}
      <AnimatePresence>
        {selected && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
            className="pointer-events-none absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-violet-500 text-background"
          >
            <CheckIcon className="size-2.5" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

function ImageTiles({ images }: { images: string[] }) {
  const ringId = React.useId()
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  return (
    <motion.div variants={staggerVariants} initial="hidden" animate="visible" className="flex gap-2 py-1">
      {images.map((gradient, i) => (
        <ImageTile
          key={gradient}
          gradient={gradient}
          index={i}
          total={images.length}
          ringId={ringId}
          dimmed={hovered !== null && hovered !== i}
          selected={selected === i}
          onHover={(h) => setHovered(h ? i : null)}
          onSelect={() => setSelected((s) => (s === i ? null : i))}
        />
      ))}
    </motion.div>
  )
}

export type ReasoningTrailProps = React.ComponentProps<"div"> & {
  /** Reasoning steps, played in order. */
  steps?: TrailStep[]
  /** Milliseconds each step stays active before the next begins. */
  stepMs?: number
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
}

function ReasoningTrail({ className, steps = DEFAULT_STEPS, stepMs = STEP_MS, open: openProp, defaultOpen = true, onOpenChange, ...props }: ReasoningTrailProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const [active, setActive] = React.useState(0)
  const [runId, setRunId] = React.useState(0)
  const isDone = active >= steps.length

  React.useEffect(() => {
    if (active >= steps.length) return
    const id = window.setTimeout(() => setActive((i) => i + 1), stepMs)
    return () => window.clearTimeout(id)
  }, [active, steps.length, stepMs, runId])

  // Auto-collapse once the last step lands, after a beat so the final check is seen.
  React.useEffect(() => {
    if (!isDone) return
    const id = window.setTimeout(() => setOpen(false), COLLAPSE_DELAY_MS)
    return () => window.clearTimeout(id)
  }, [isDone, runId, setOpen])

  function replay() {
    setActive(0)
    setRunId((i) => i + 1)
    setOpen(true)
  }

  const reached = steps.slice(0, Math.min(active + 1, steps.length))

  return (
    <div data-slot="reasoning-trail" data-state={open ? "open" : "closed"} className={cn("w-full max-w-lg overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center">
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex flex-1 items-center gap-3 px-4 py-3 text-left">
          <span className="flex size-7 shrink-0 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {isDone ? (
                <motion.span
                  key="done"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={SPRING}
                  className="flex size-6 items-center justify-center rounded-full bg-status-good/10 text-status-good"
                >
                  <CheckIcon className="size-3.5" />
                </motion.span>
              ) : (
                <motion.span key="thinking" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={SPRING} className="flex">
                  <DitherOrb />
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          <span className="flex-1 text-sm font-medium">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={isDone ? "done" : "thinking"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.14 }} className="block">
                {isDone ? `Reasoned in ${steps.length} steps` : <TextShimmer duration={1800}>Thinking…</TextShimmer>}
              </motion.span>
            </AnimatePresence>
          </span>

          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SPRING} className="flex text-muted-foreground">
            <ChevronDownIcon className="size-4" />
          </motion.span>
        </button>

        <AnimatePresence>
          {isDone && (
            <motion.button
              type="button"
              onClick={replay}
              aria-label="Replay"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              whileTap={{ scale: 0.85, rotate: -90 }}
              transition={SPRING}
              className="mr-3 flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <RotateCcwIcon className="size-3.5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 36 }}
            className="overflow-hidden"
          >
            <ol className="border-t px-4 py-4">
              <AnimatePresence initial={false}>
                {reached.map((step, i) => {
                  const state = i < active ? "done" : "active"
                  const isLast = i === steps.length - 1
                  return (
                    <motion.li key={`${runId}-${step.id}`} variants={stepVariants} initial="hidden" animate="visible" className="relative flex gap-3 pb-5 last:pb-0">
                      {!isLast && (
                        <span aria-hidden className="absolute top-6 bottom-0 left-2.5 w-px -translate-x-1/2 bg-border">
                          <motion.span
                            initial={false}
                            animate={{ scaleY: state === "done" ? 1 : 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            style={{ originY: 0 }}
                            className="block size-full bg-status-good"
                          />
                        </span>
                      )}
                      <StepNode state={state} />
                      <div className="min-w-0 flex-1 space-y-2">
                        <p className={cn("text-sm font-medium", state === "done" && "text-muted-foreground")}>
                          {state === "active" ? <TextShimmer duration={1800}>{step.label}</TextShimmer> : step.label}
                        </p>
                        {step.detail && (
                          <motion.p variants={stepVariants} className="text-sm text-muted-foreground">
                            {step.detail}
                          </motion.p>
                        )}
                        {step.results && (
                          <motion.div variants={staggerVariants} initial="hidden" animate="visible" className="flex flex-wrap gap-1.5">
                            {step.results.map((result) => (
                              <motion.span
                                key={result.domain}
                                variants={popVariants}
                                whileHover={{ y: -2 }}
                                className="inline-flex items-center gap-1.5 rounded-full border bg-muted/50 py-1 pr-2.5 pl-1 text-xs"
                              >
                                <span className="flex size-4 items-center justify-center rounded-full bg-background text-[9px] font-semibold uppercase">{result.domain.charAt(0)}</span>
                                {result.domain}
                              </motion.span>
                            ))}
                          </motion.div>
                        )}
                        {step.images && (
                          <ImageTiles images={step.images} />
                        )}
                      </div>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { ReasoningTrail }
