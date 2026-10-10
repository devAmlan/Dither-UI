import * as React from "react"
import { animate, motion } from "framer-motion"
import { ActivityIcon, CheckCircle2Icon, SparklesIcon, ZapIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const SCORE = 94

const STATS = [
  {
    icon: CheckCircle2Icon,
    label: "Tasks completed",
    value: 1482,
    format: (n: number) => Math.round(n).toLocaleString(),
    iconClassName: "bg-indigo-400/15 text-indigo-300",
  },
  {
    icon: SparklesIcon,
    label: "Tokens used",
    value: 84.2,
    format: (n: number) => `${n.toFixed(1)}K`,
    iconClassName: "bg-rose-400/15 text-rose-300",
  },
  {
    icon: ZapIcon,
    label: "Tool calls",
    value: 312,
    format: (n: number) => Math.round(n).toLocaleString(),
    iconClassName: "bg-amber-400/15 text-amber-300",
  },
  {
    icon: ActivityIcon,
    label: "Uptime",
    value: 99.9,
    format: (n: number) => `${n.toFixed(1)}%`,
    iconClassName: "bg-emerald-400/15 text-emerald-300",
  },
]

const GRID_COLUMNS = 9
const GRID_ROWS = 5
// bottom-left 3x2 block reads as "current streak" of successful runs
const STREAK_CELLS = new Set([27, 28, 29, 36, 37, 38])
const LEVEL_CLASS = ["bg-white/10", "bg-violet-500/30", "bg-violet-500/55", "bg-violet-400"]

function levelFor(i: number) {
  if (STREAK_CELLS.has(i)) return 3
  const row = Math.floor(i / GRID_COLUMNS)
  const col = i % GRID_COLUMNS
  const seed = (row * 5 + col * 3) % 7
  if (seed === 0) return 2
  if (seed <= 2) return 1
  return 0
}

function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [value])

  return <>{format(display)}</>
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.006 } },
}

const dotVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 400, damping: 26 } },
}

const rowListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
}

const rowVariants = {
  hidden: { opacity: 0, x: 8 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

export type AgentScoreCardProps = React.ComponentProps<"div">

function AgentScoreCard({ className, ...props }: AgentScoreCardProps) {
  return (
    <div
      data-slot="agent-score-card"
      className={cn(
        "group relative w-full max-w-md rounded-[28px] border border-border/60 p-1.5 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-violet-400/40",
        className
      )}
      {...props}
    >
      <div className="relative flex gap-6 overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-6 text-white transition-colors duration-300 group-hover:border-white/20">
        <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative w-36 shrink-0">
          <p className="text-xs font-medium tracking-wide text-neutral-500">AGENT SCORE</p>
          <p className="mt-1 bg-gradient-to-br from-white to-violet-200 bg-clip-text text-6xl font-semibold tracking-tight text-transparent">
            <AnimatedNumber value={SCORE} format={(n) => Math.round(n).toString()} />
          </p>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: GRID_COLUMNS * GRID_ROWS }).map((_, i) => {
              const level = levelFor(i)
              const active = level === 3
              return (
                <motion.span
                  key={i}
                  variants={dotVariants}
                  animate={active ? { opacity: [0.6, 1, 0.6] } : undefined}
                  transition={active ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined}
                  className={cn("size-2 rounded-[3px]", LEVEL_CLASS[level])}
                />
              )
            })}
          </motion.div>
        </div>

        <motion.div
          variants={rowListVariants}
          initial="hidden"
          animate="visible"
          className="relative flex min-w-0 flex-1 flex-col divide-y divide-white/10"
        >
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                variants={rowVariants}
                className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/5"
              >
                <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", stat.iconClassName)}>
                  <Icon className="size-4" />
                </span>
                <span className="text-xs font-medium tracking-wide text-neutral-400 uppercase">
                  {stat.label}
                </span>
                <span className="ml-auto text-lg font-semibold tabular-nums">
                  <AnimatedNumber value={stat.value} format={stat.format} />
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export { AgentScoreCard }
