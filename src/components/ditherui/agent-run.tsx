import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  CheckIcon,
  ChevronDownIcon,
  LoaderIcon,
  PlayIcon,
  RotateCcwIcon,
  SquareIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

export type AgentRunStep = {
  id: string
  tool: string
  target: string
  output: string
}

const RunStatus = { Idle: "idle", Running: "running", Done: "done" } as const
type RunStatus = (typeof RunStatus)[keyof typeof RunStatus]

const StatusLabels: Record<RunStatus, string> = {
  idle: "Ready",
  running: "Running",
  done: "Completed",
}

const TickMs = 100
const Spring = { type: "spring", stiffness: 400, damping: 30 } as const

type AgentRunOwnProps = {
  /** Name of the agent, shown in the header. */
  name: string
  /** The steps the run walks through. */
  steps: AgentRunStep[]
  /** ms each step stays "running" before the next starts */
  stepMs?: number
  /** Extra classes for the root element. */
  className?: string
}

export type AgentRunProps = AgentRunOwnProps & Omit<React.ComponentProps<"div">, keyof AgentRunOwnProps>

export function AgentRun({ name, steps, stepMs = 1400, className, ...props }: AgentRunProps) {
  const [status, setStatus] = useState<RunStatus>(RunStatus.Idle)
  const [activeIndex, setActiveIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [openId, setOpenId] = useState<string | null>(null)

  useEffect(() => {
    if (status !== RunStatus.Running) return
    const id = setInterval(() => setElapsed((e) => e + TickMs), TickMs)
    return () => clearInterval(id)
  }, [status])

  useEffect(() => {
    if (status !== RunStatus.Running) return
    const id = setTimeout(() => {
      if (activeIndex === steps.length - 1) {
        setActiveIndex(steps.length)
        setStatus(RunStatus.Done)
        return
      }
      setActiveIndex((i) => i + 1)
    }, stepMs)
    return () => clearTimeout(id)
  }, [status, activeIndex, steps.length, stepMs])

  const start = () => {
    setActiveIndex(0)
    setElapsed(0)
    setOpenId(null)
    setStatus(RunStatus.Running)
  }
  const stop = () => setStatus(RunStatus.Idle)
  const running = status === RunStatus.Running
  const progress = status === RunStatus.Done ? 1 : activeIndex / steps.length

  return (
    <div data-slot="agent-run" {...props} className={cn("w-full max-w-md overflow-hidden rounded-2xl border bg-card", className)}>
      <div className="flex items-center gap-3 p-4">
        <div className="relative flex size-9 items-center justify-center rounded-full bg-muted text-sm font-medium">
          {running && (
            <motion.span
              className="absolute inset-0 rounded-full border border-primary"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          {name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{name}</p>
          <div className="relative h-4 overflow-hidden text-xs text-muted-foreground">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={status}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={Spring}
              >
                {StatusLabels[status]} · {(elapsed / 1000).toFixed(1)}s
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          whileHover={{ scale: 1.05 }}
          onClick={running ? stop : start}
          aria-label={running ? "Stop run" : "Start run"}
          className="flex size-8 items-center justify-center rounded-full border transition-colors hover:bg-muted"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {running ? (
                <SquareIcon className="size-3.5" />
              ) : status === RunStatus.Done ? (
                <RotateCcwIcon className="size-3.5" />
              ) : (
                <PlayIcon className="size-3.5" />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      <div className="h-0.5 bg-muted">
        <motion.div
          className="h-full origin-left bg-primary"
          animate={{ scaleX: progress }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
        />
      </div>

      <ul className="divide-y">
        {steps.map((step, i) => {
          const started = status !== RunStatus.Idle && i <= activeIndex
          const stepRunning = running && i === activeIndex
          const finished = started && !stepRunning
          const open = openId === step.id
          return (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: started ? 1 : 0.45, y: 0 }}
              transition={{ ...Spring, delay: i * 0.05 }}
            >
              <button
                type="button"
                disabled={!finished}
                onClick={() => setOpenId(open ? null : step.id)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors enabled:hover:bg-muted/50"
              >
                <span className="flex size-5 items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    {stepRunning ? (
                      <motion.span key="run" initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }} exit={{ scale: 0 }} transition={{ rotate: { repeat: Infinity, duration: 1, ease: "linear" } }}>
                        <LoaderIcon className="size-4" />
                      </motion.span>
                    ) : finished ? (
                      <motion.span key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <CheckIcon className="size-3" />
                      </motion.span>
                    ) : (
                      <span key="wait" className="size-1.5 rounded-full bg-muted-foreground/40" />
                    )}
                  </AnimatePresence>
                </span>
                <span className="font-medium">{step.tool}</span>
                {stepRunning ? (
                  <TextShimmer className="flex-1 truncate text-muted-foreground">{step.target}</TextShimmer>
                ) : (
                  <span className="flex-1 truncate text-muted-foreground">{step.target}</span>
                )}
                {finished && (
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={Spring}>
                    <ChevronDownIcon className="size-4 text-muted-foreground" />
                  </motion.span>
                )}
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.pre
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={Spring}
                    className="overflow-hidden bg-muted/40 px-4 font-mono text-xs whitespace-pre-wrap text-muted-foreground"
                  >
                    <span className="block py-2.5">{step.output}</span>
                  </motion.pre>
                )}
              </AnimatePresence>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
