import * as React from "react"
import { animate, motion } from "framer-motion"
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  CheckCircle2Icon,
  CoinsIcon,
  GaugeIcon,
  PlayIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"
import { AgentRoster } from "@/components/agent-ops-roster"
import { AreaChart, GroupedBars } from "@/components/agent-ops-charts"
import {
  BAR_SERIES,
  RANGES,
  Range,
  SPARKLINES,
  type SeriesKey,
  TOKEN_LABELS,
  buildSparklinePath,
  getAgentRuns,
  getStats,
  getTokenSeries,
} from "@/lib/agent-ops-data"

const SPARK_W = 88
const SPARK_H = 36

const cardVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 280, damping: 28 } },
}
const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const cardClassName = "flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm @md:p-5"

function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [display, setDisplay] = React.useState(0)
  const from = React.useRef(0)

  React.useEffect(() => {
    const controls = animate(from.current, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        from.current = v
        setDisplay(v)
      },
    })
    return () => controls.stop()
  }, [value])

  return <>{display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>
}

// `goodWhenDown` flips the color for metrics like latency where lower is better.
function Delta({ value, goodWhenDown = false }: { value: number; goodWhenDown?: boolean }) {
  const isUp = value > 0
  const isGood = isUp !== goodWhenDown
  const Icon = isUp ? ArrowUpRightIcon : ArrowDownRightIcon
  return (
    <span className={cn("flex items-center gap-0.5 text-xs font-medium tabular-nums", isGood ? "text-status-good" : "text-status-bad")}>
      <Icon className="size-3.5" />
      {Math.abs(value)}%
    </span>
  )
}

type StatCardProps = {
  label: string
  icon: LucideIcon
  chipClassName: string
  sparkClassName: string
  points: number[]
  delta: number
  goodWhenDown?: boolean
  children: React.ReactNode
}

function StatCard({ label, icon: Icon, chipClassName, sparkClassName, points, delta, goodWhenDown, children }: StatCardProps) {
  return (
    <motion.div variants={cardVariants} className={cardClassName}>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className={cn("flex size-6 items-center justify-center rounded-md", chipClassName)}>
          <Icon className="size-3.5" />
        </span>
        {label}
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">{children}</p>
          <Delta value={delta} goodWhenDown={goodWhenDown} />
        </div>
        <svg width={SPARK_W} height={SPARK_H} viewBox={`0 0 ${SPARK_W} ${SPARK_H}`} className={cn("shrink-0 overflow-visible", sparkClassName)} aria-hidden>
          <motion.path
            d={buildSparklinePath(points, SPARK_W, SPARK_H)}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          />
        </svg>
      </div>
    </motion.div>
  )
}

function Legend({ visible, onToggle }: { visible: Record<SeriesKey, boolean>; onToggle: (key: SeriesKey) => void }) {
  return (
    <div className="flex items-center gap-1">
      {BAR_SERIES.map((series) => (
        <button
          key={series.key}
          type="button"
          aria-pressed={visible[series.key]}
          onClick={() => onToggle(series.key)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-2 py-1 text-xs transition-colors active:scale-[0.96]",
            visible[series.key] ? "text-foreground hover:bg-muted" : "text-muted-foreground line-through hover:bg-muted",
          )}
        >
          <span className={cn("size-2.5 rounded-sm border", series.className, !visible[series.key] && "opacity-40")} />
          {series.label}
        </button>
      ))}
    </div>
  )
}

export type AgentOpsDashboardProps = React.ComponentProps<"div">

export function AgentOpsDashboard({ className, ...props }: AgentOpsDashboardProps) {
  const [range, setRange] = React.useState<Range>(Range.Day)
  const [visible, setVisible] = React.useState<Record<SeriesKey, boolean>>({ succeeded: true, escalated: true })
  const [hovered, setHovered] = React.useState<number | null>(null)

  const { reading, deltas } = getStats(range)
  const tokens = getTokenSeries(range)
  const labels = TOKEN_LABELS[range]
  const readoutIndex = hovered ?? tokens.input.length - 1

  const handleToggle = (key: SeriesKey) => setVisible((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className={cn("@container w-full space-y-4 p-4 @md:p-6", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Agent Ops</h3>
          <p className="text-sm text-muted-foreground">How your fleet of agents is doing</p>
        </div>
        <Tabs className="w-max" value={range} onValueChange={(next) => setRange(next as Range)}>
          <TabsList variant="morph">
            {RANGES.map((item) => (
              <TabsTrigger key={item} value={item} className="px-3">
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
        <StatCard label="Agent runs" icon={PlayIcon} chipClassName="bg-chart-2/15 text-chart-2" sparkClassName="text-chart-2" points={SPARKLINES.runs} delta={deltas.runs}>
          <AnimatedNumber value={reading.runs} />
        </StatCard>
        <StatCard label="Success rate" icon={CheckCircle2Icon} chipClassName="bg-chart-1/15 text-chart-1" sparkClassName="text-chart-1" points={SPARKLINES.successRate} delta={deltas.successRate}>
          <AnimatedNumber value={reading.successRate} decimals={1} />
          <span className="text-[0.55em] text-muted-foreground">%</span>
        </StatCard>
        <StatCard label="Avg latency" icon={GaugeIcon} chipClassName="bg-chart-3/15 text-chart-3" sparkClassName="text-chart-3" points={SPARKLINES.latencySec} delta={deltas.latencySec} goodWhenDown>
          <AnimatedNumber value={reading.latencySec} decimals={1} />
          <span className="text-[0.55em] text-muted-foreground">s</span>
        </StatCard>
      </motion.div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-4 @4xl:grid-cols-[3fr_2fr]">
        <motion.div variants={cardVariants} className={cardClassName}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="font-medium">Runs by agent</h4>
              <p className="text-xs text-muted-foreground">Succeeded vs. escalated to a human</p>
            </div>
            <Legend visible={visible} onToggle={handleToggle} />
          </div>
          <GroupedBars data={getAgentRuns(range)} visible={visible} />
        </motion.div>

        <motion.div variants={cardVariants} className={cardClassName}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-medium">Token usage</h4>
              <p className="text-xs text-muted-foreground">Thousands of tokens</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs tabular-nums">
              <CoinsIcon className="size-3.5 text-muted-foreground" />
              ${reading.spendUsd.toLocaleString()}
            </span>
          </div>
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-2" />
              Input <b className="font-medium tabular-nums">{tokens.input[readoutIndex]}k</b>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-4" />
              Output <b className="font-medium tabular-nums">{tokens.output[readoutIndex]}k</b>
            </span>
          </div>
          <AreaChart
            key={range}
            hovered={hovered}
            onHover={setHovered}
            labels={labels}
            series={[
              { key: "input", label: "Input", textClassName: "text-chart-2", values: tokens.input },
              { key: "output", label: "Output", textClassName: "text-chart-4", values: tokens.output },
            ]}
          />
        </motion.div>
      </motion.div>

      <motion.div variants={cardVariants} initial="hidden" animate="visible" className={cardClassName}>
        <AgentRoster />
      </motion.div>
    </div>
  )
}
