import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

export type ThinkingSource = {
  id: string
  label: string
  icon?: React.ReactNode
}

export type ThinkingStep = {
  id: string
  label: string
}

export type AgentThinkingProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Everything the agent looked at. The first `visibleSources` show as chips, the rest collapse into "+N more". */
  sources: ThinkingSource[]
  /** What the agent does after searching, one line each, in order. */
  steps: ThinkingStep[]
  /** How many source chips to show before "+N more". */
  visibleSources?: number
  /** ms each phase of the run lasts. */
  stepDuration?: number
  /** ms the finished state is held before the run restarts. */
  holdDuration?: number
}

const spring = { type: "spring", stiffness: 420, damping: 30 } as const

const chipVariants = {
  hidden: { opacity: 0, y: 6, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: spring },
}

function SourceChip({ source }: { source: ThinkingSource }) {
  return (
    <motion.li variants={chipVariants} layout className="flex items-center gap-2 rounded-lg bg-muted px-2 py-1 text-sm text-muted-foreground">
      {source.icon && <span className="flex size-5 items-center justify-center rounded-md bg-background text-foreground [&_svg]:size-3">{source.icon}</span>}
      {source.label}
    </motion.li>
  )
}

/** An agent's reasoning, the way chat apps show it: a collapsible "Thinking 3s" header, a search row with source chips, then the steps it takes, ending in "Finished thinking". Plays as a looping demo. */
function AgentThinking({
  sources,
  steps,
  visibleSources = 4,
  stepDuration = 1200,
  holdDuration = 3000,
  className,
  ...props
}: AgentThinkingProps) {
  // phase 0: searching, 1: searched, 2..steps.length + 1: one more step each, steps.length + 2: finished
  const finalPhase = steps.length + 2
  const [phase, setPhase] = React.useState(0)
  const [open, setOpen] = React.useState(true)

  React.useEffect(() => {
    const done = phase === finalPhase
    const timer = setTimeout(() => setPhase(done ? 0 : phase + 1), done ? holdDuration : stepDuration)
    return () => clearTimeout(timer)
  }, [phase, finalPhase, stepDuration, holdDuration])

  const done = phase === finalPhase
  const seconds = Math.round((Math.min(phase, finalPhase) * stepDuration) / 1000)
  const shownSources = phase === 0 ? sources.slice(0, 1) : sources.slice(0, visibleSources)
  const hiddenCount = phase === 0 ? 0 : sources.length - shownSources.length
  const shownSteps = steps.slice(0, Math.max(0, phase - 1))

  return (
    <div data-slot="agent-thinking" className={cn("w-full text-sm", className)} {...props}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground"
      >
        <motion.span animate={{ rotate: open ? 0 : -90 }} transition={spring} className="flex">
          <ChevronDownIcon className="size-4" />
        </motion.span>
        {done ? (
          <span className="tabular-nums">Worked for {seconds}s</span>
        ) : (
          <span className="flex items-baseline gap-2">
            <TextShimmer>Thinking</TextShimmer>
            <span className="tabular-nums">{seconds}s</span>
          </span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="overflow-hidden"
          >
            <div className="relative mt-4 space-y-4">
              {phase > 1 && <span aria-hidden className="absolute top-3 bottom-3 left-2 w-px bg-border" />}

              <div className="flex gap-3">
                <GlobeIcon className="relative mt-0.5 size-4 shrink-0 bg-background text-muted-foreground" />
                <div className="min-w-0 space-y-3">
                  <p className={cn(phase > 0 && "text-muted-foreground")}>
                    {phase === 0 ? <TextShimmer>Searching</TextShimmer> : "Searched"}
                  </p>
                  <motion.ul initial="hidden" animate="show" transition={{ staggerChildren: 0.06 }} className="flex flex-wrap gap-2">
                    {shownSources.map((source) => (
                      <SourceChip key={source.id} source={source} />
                    ))}
                    {hiddenCount > 0 && (
                      <motion.li variants={chipVariants} layout className="px-1 py-1 text-muted-foreground">
                        +{hiddenCount} more
                      </motion.li>
                    )}
                  </motion.ul>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {shownSteps.map((step, index) => {
                  const active = !done && index === shownSteps.length - 1
                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={spring}
                      className="flex items-center gap-3"
                    >
                      <span className="relative flex size-4 shrink-0 items-center justify-center bg-background">
                        <span className="size-1.5 rounded-full bg-muted-foreground/60" />
                      </span>
                      {active ? <TextShimmer>{step.label}</TextShimmer> : <span className="text-muted-foreground">{step.label}</span>}
                    </motion.div>
                  )
                })}
                {done && (
                  <motion.div key="finished" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ ...spring, delay: 0.1 }}
                      className="relative flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                    >
                      <CheckIcon className="size-3" />
                    </motion.span>
                    Finished thinking
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { AgentThinking }
