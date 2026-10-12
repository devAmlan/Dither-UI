import * as React from "react"
import { animate, motion } from "framer-motion"
import { TrendingDownIcon, TrophyIcon, UsersIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"

const Source = {
  All: "All traffic",
  Organic: "Organic",
  Paid: "Paid",
  Referral: "Referral",
} as const
type Source = (typeof Source)[keyof typeof Source]
const SOURCES = Object.values(Source)

const STAGES = ["Visited", "Signed up", "Activated", "Subscribed", "Retained"] as const

const COUNTS: Record<Source, number[]> = {
  [Source.All]: [24800, 9920, 5950, 1785, 1250],
  [Source.Organic]: [12400, 5580, 3720, 1300, 980],
  [Source.Paid]: [8600, 2580, 1290, 300, 160],
  [Source.Referral]: [3800, 1760, 940, 185, 110],
}

// Everything is drawn in one 0–100 coordinate box so bars and ribbons line up.
const BAR_WIDTH_RATIO = 0.56
const MIN_BAR_PCT = 4
// The ribbon tucks this far behind each bar's rounded top corner (x in the
// 0–100 box), so the corner curves over a continuous fill instead of a notch.
const RIBBON_TUCK_X = 1.6
const RIBBON_TUCK_Y = 6

// Pure helpers ---------------------------------------------------------------

function getBarPercents(counts: number[]) {
  const top = counts[0] || 1
  return counts.map((count) => Math.max((count / top) * 100, MIN_BAR_PCT))
}

function getDropOff(from: number, to: number) {
  return from === 0 ? 0 : Math.round(((from - to) / from) * 100)
}

function getBiggestDrop(counts: number[]) {
  let worst = { index: 0, drop: -1 }
  for (let i = 0; i < counts.length - 1; i++) {
    const drop = getDropOff(counts[i], counts[i + 1])
    if (drop > worst.drop) worst = { index: i, drop }
  }
  return worst
}

// Index of the stage that keeps the highest share of the one before it.
function getBestStage(counts: number[]) {
  let best = { index: 1, rate: -1 }
  for (let i = 1; i < counts.length; i++) {
    const rate = counts[i - 1] === 0 ? 0 : counts[i] / counts[i - 1]
    if (rate > best.rate) best = { index: i, rate }
  }
  return best.index
}

// Ribbon between bar i and bar i+1, in the shared 0–100 box (y grows downward).
function buildRibbonPath(percents: number[], i: number) {
  const slot = 100 / percents.length
  const half = (slot * BAR_WIDTH_RATIO) / 2
  const x1 = slot * (i + 0.5) + half
  const x2 = slot * (i + 1.5) - half
  const y1 = 100 - percents[i]
  const y2 = 100 - percents[i + 1]
  const tuckY = Math.min(y1 + RIBBON_TUCK_Y, 100)
  const points = [
    [x1 - RIBBON_TUCK_X, y1],
    [x2, y2],
    [x2, 100],
    [x1, 100],
    [x1, tuckY],
    [x1 - RIBBON_TUCK_X, tuckY],
  ]
  return "M" + points.map(([x, y]) => x + " " + y).join(" L") + " Z"
}

function formatCount(value: number) {
  return Math.round(value).toLocaleString()
}

function AnimatedNumber({ value }: { value: number }) {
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

  return <>{formatCount(display)}</>
}

const SPRING = { type: "spring", stiffness: 140, damping: 22 } as const

export type FunnelAnalyticsProps = React.ComponentProps<"div">

function FunnelAnalytics({ className, ...props }: FunnelAnalyticsProps) {
  const [source, setSource] = React.useState<Source>(Source.All)
  const [hovered, setHovered] = React.useState<number | null>(null)

  const counts = COUNTS[source]
  const percents = getBarPercents(counts)
  const slot = 100 / STAGES.length
  const overall = (counts[counts.length - 1] / counts[0]) * 100
  const biggest = getBiggestDrop(counts)

  return (
    <div
      data-slot="funnel-analytics"
      className={cn("w-full max-w-4xl space-y-6 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm sm:p-6", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Signup funnel</h3>
          <p className="text-sm text-muted-foreground">From first visit to retained customer</p>
        </div>
        <Tabs value={source} onValueChange={(next) => setSource(next as Source)}>
          <TabsList variant="morph">
            {SOURCES.map((item) => (
              <TabsTrigger key={item} value={item}>
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="relative h-60 sm:h-72" onMouseLeave={() => setHovered(null)}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full text-indigo-500" aria-hidden>
          {STAGES.slice(0, -1).map((stage, i) => (
            <motion.path
              key={stage}
              initial={{ opacity: 0, d: buildRibbonPath(percents.map(() => 0), i) }}
              animate={{
                opacity: hovered === null || hovered === i || hovered === i + 1 ? 0.18 : 0.07,
                d: buildRibbonPath(percents, i),
              }}
              transition={{ d: SPRING, opacity: { duration: 0.2, delay: hovered === null ? 0.5 + i * 0.1 : 0 } }}
              fill="currentColor"
            />
          ))}
        </svg>

        {STAGES.map((stage, i) => (
          <motion.div
            key={stage}
            onMouseEnter={() => setHovered(i)}
            initial={{ height: "0%" }}
            animate={{ height: percents[i] + "%", opacity: hovered === null || hovered === i ? 1 : 0.5 }}
            transition={{ height: { ...SPRING, delay: hovered === null ? i * 0.09 : 0 }, opacity: { duration: 0.2 } }}
            style={{ left: slot * (i + 0.5 - BAR_WIDTH_RATIO / 2) + "%", width: slot * BAR_WIDTH_RATIO + "%" }}
            className="absolute bottom-0 rounded-t-xl bg-gradient-to-t from-indigo-500/60 to-indigo-500"
          />
        ))}

        {STAGES.slice(0, -1).map((stage, i) => {
          const drop = getDropOff(counts[i], counts[i + 1])
          return (
            <motion.span
              key={stage}
              animate={{
                left: slot * (i + 1) + "%",
                top: 100 - (percents[i] + percents[i + 1]) / 2 + "%",
                scale: hovered === i || hovered === i + 1 ? 1.12 : 1,
              }}
              transition={SPRING}
              className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-full border bg-card px-2 py-0.5 text-[11px] font-medium text-status-bad tabular-nums shadow-sm"
            >
              −{drop}%
            </motion.span>
          )
        })}
      </div>

      <div className="grid grid-cols-5">
        {STAGES.map((stage, i) => (
          <div
            key={stage}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={cn("space-y-0.5 text-center transition-opacity", hovered !== null && hovered !== i && "opacity-50")}
          >
            <p className="truncate text-xs text-muted-foreground">{stage}</p>
            <p className="text-base font-semibold tabular-nums sm:text-xl">
              <AnimatedNumber value={counts[i]} />
            </p>
            <p className="text-xs text-muted-foreground tabular-nums">{Math.round((counts[i] / counts[0]) * 100)}%</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 border-t pt-5 sm:grid-cols-3">
        {[
          { icon: UsersIcon, label: "Overall conversion", value: overall.toFixed(1) + "%" },
          {
            icon: TrendingDownIcon,
            label: "Biggest drop-off",
            value: STAGES[biggest.index] + " → " + STAGES[biggest.index + 1] + " (−" + biggest.drop + "%)",
          },
          {
            icon: TrophyIcon,
            label: "Best stage",
            value: STAGES[getBestStage(counts)],
          },
        ].map((insight) => (
          <motion.div
            key={insight.label + source}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="flex items-center gap-3 rounded-xl bg-muted/50 p-3"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground">
              <insight.icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{insight.label}</p>
              <p className="truncate text-sm font-medium">{insight.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export { FunnelAnalytics }
