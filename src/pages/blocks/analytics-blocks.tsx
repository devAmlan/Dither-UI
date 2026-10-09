import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { ApiUptimeDashboard } from "@/components/api-uptime-dashboard"
import { FunnelAnalytics } from "@/components/funnel-analytics"
import { StatNumberCards } from "@/components/stat-number-cards"
import { AnalyticsTracker } from "@/components/analytics-tracker"

const analyticsTrackerCode = `import * as React from "react"
import { animate, motion } from "framer-motion"
import { ActivityIcon, GaugeIcon, SearchIcon, TrendingDownIcon, TrendingUpIcon, UsersIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"

const Range = {
  Day: "24h",
  Week: "7d",
  Month: "30d",
} as const
type Range = (typeof Range)[keyof typeof Range]

const RANGES = Object.values(Range)

type Reading = {
  value: number
  /** 0–100, how much of the target is filled */
  fill: number
  /** change vs. the previous period, in percent */
  delta: number
  note: string
}

type Metric = {
  id: string
  label: string
  icon: LucideIcon
  tickClassName: string
  chipClassName: string
  decimals: number
  suffix: string
  readings: Record<Range, Reading>
}

const METRICS: Metric[] = [
  {
    id: "api",
    label: "API uptime",
    icon: ActivityIcon,
    tickClassName: "bg-indigo-500",
    chipClassName: "bg-indigo-500/10 text-indigo-500",
    decimals: 2,
    suffix: "%",
    readings: {
      [Range.Day]: { value: 99.99, fill: 99.99, delta: 0.01, note: "412K requests" },
      [Range.Week]: { value: 99.94, fill: 99.94, delta: -0.03, note: "2.9M requests" },
      [Range.Month]: { value: 99.91, fill: 99.91, delta: 0.12, note: "12.4M requests" },
    },
  },
  {
    id: "seo",
    label: "SEO score",
    icon: SearchIcon,
    tickClassName: "bg-sky-500",
    chipClassName: "bg-sky-500/10 text-sky-500",
    decimals: 0,
    suffix: "/100",
    readings: {
      [Range.Day]: { value: 86, fill: 86, delta: 2, note: "3 issues open" },
      [Range.Week]: { value: 84, fill: 84, delta: 5, note: "5 issues open" },
      [Range.Month]: { value: 79, fill: 79, delta: 11, note: "9 issues open" },
    },
  },
  {
    id: "traffic",
    label: "Visitors",
    icon: UsersIcon,
    tickClassName: "bg-teal-500",
    chipClassName: "bg-teal-500/10 text-teal-500",
    decimals: 1,
    suffix: "K",
    readings: {
      [Range.Day]: { value: 6.8, fill: 68, delta: 9.4, note: "of 10K daily goal" },
      [Range.Week]: { value: 41.2, fill: 59, delta: -3.1, note: "of 70K weekly goal" },
      [Range.Month]: { value: 168.5, fill: 84, delta: 14.8, note: "of 200K monthly goal" },
    },
  },
  {
    id: "latency",
    label: "Error budget left",
    icon: GaugeIcon,
    tickClassName: "bg-violet-500",
    chipClassName: "bg-violet-500/10 text-violet-500",
    decimals: 0,
    suffix: "%",
    readings: {
      [Range.Day]: { value: 92, fill: 92, delta: 4, note: "0.4 min downtime" },
      [Range.Week]: { value: 71, fill: 71, delta: -8, note: "6.2 min downtime" },
      [Range.Month]: { value: 48, fill: 48, delta: -15, note: "22 min downtime" },
    },
  },
]

const TICK_COUNT = 36
const TICK_STAGGER_MS = 14

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 300, damping: 28 } },
}

function AnimatedNumber({ value, decimals }: { value: number; decimals: number }) {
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

// Ticks recolor left-to-right with a CSS transition delay (many instances, so
// no motion component per tick).
function TickBar({ fill, tickClassName }: { fill: number; tickClassName: string }) {
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 60)
    return () => window.clearTimeout(id)
  }, [])

  const filled = ready ? Math.round((fill / 100) * TICK_COUNT) : 0

  return (
    <div className="flex h-8 items-stretch justify-between gap-[3px]" aria-hidden>
      {Array.from({ length: TICK_COUNT }, (_, i) => (
        <span
          key={i}
          style={{ transitionDelay: i * TICK_STAGGER_MS + "ms" }}
          className={cn(
            "w-[3px] origin-bottom rounded-full transition-[background-color,transform] duration-300 hover:scale-y-110",
            i < filled ? tickClassName : "bg-muted"
          )}
        />
      ))}
    </div>
  )
}

export type AnalyticsTrackerProps = React.ComponentProps<"div">

function AnalyticsTracker({ className, ...props }: AnalyticsTrackerProps) {
  const [range, setRange] = React.useState<Range>(Range.Week)

  return (
    <div data-slot="analytics-tracker" className={cn("w-full max-w-3xl space-y-4", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Site tracker</h3>
          <p className="text-sm text-muted-foreground">API, SEO and traffic at a glance</p>
        </div>
        <Tabs value={range} onValueChange={(next) => setRange(next as Range)}>
          <TabsList>
            {RANGES.map((item) => (
              <TabsTrigger key={item} value={item}>
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-4 sm:grid-cols-2">
        {METRICS.map((metric) => {
          const reading = metric.readings[range]
          const Icon = metric.icon
          const isUp = reading.delta >= 0
          const TrendIcon = isUp ? TrendingUpIcon : TrendingDownIcon

          return (
            <motion.div
              key={metric.id}
              variants={cardVariants}
              whileHover={{ y: -3 }}
              className="space-y-4 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className={cn("flex size-7 items-center justify-center rounded-lg", metric.chipClassName)}>
                    <Icon className="size-3.5" />
                  </span>
                  {metric.label}
                </span>
                <motion.span
                  key={range + metric.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                    isUp ? "bg-status-good/10 text-status-good" : "bg-status-bad/10 text-status-bad"
                  )}
                >
                  <TrendIcon className="size-3" />
                  {Math.abs(reading.delta)}%
                </motion.span>
              </div>

              <div className="flex items-baseline justify-between">
                <p className="text-3xl font-semibold tracking-tight tabular-nums">
                  <AnimatedNumber value={reading.value} decimals={metric.decimals} />
                  <span className="ml-0.5 text-base font-medium text-muted-foreground">{metric.suffix}</span>
                </p>
                <span className="text-xs text-muted-foreground">{reading.note}</span>
              </div>

              <TickBar fill={reading.fill} tickClassName={metric.tickClassName} />
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export { AnalyticsTracker }`

const analyticsTrackerUsageCode = `import { Separator } from "@/components/ui/separator"
import { ApiUptimeDashboard } from "@/components/api-uptime-dashboard"
import { StatNumberCards } from "@/components/stat-number-cards"
import { AnalyticsTracker } from "@/components/analytics-tracker"

export function Example() {
  return <AnalyticsTracker />
}`

const analyticsTrackerProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const statNumberCardsCode = `import * as React from "react"
import { animate, motion, type HTMLMotionProps } from "framer-motion"
import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type Stat = {
  id: string
  label: string
  value: number
  prefix: string
  suffix: string
  decimals: number
  /** change vs. last period, in percent */
  delta: number
  strokeClassName: string
  /** recent history, oldest first */
  history: number[]
}

const STATS: Stat[] = [
  {
    id: "revenue",
    label: "Revenue",
    value: 48.2,
    prefix: "$",
    suffix: "K",
    decimals: 1,
    delta: 12.4,
    strokeClassName: "text-indigo-500",
    history: [22, 26, 24, 31, 29, 38, 41, 48],
  },
  {
    id: "users",
    label: "Active users",
    value: 12480,
    prefix: "",
    suffix: "",
    decimals: 0,
    delta: 8.1,
    strokeClassName: "text-sky-500",
    history: [8, 9, 11, 10, 12, 11, 13, 12.5],
  },
  {
    id: "conversion",
    label: "Conversion",
    value: 3.8,
    prefix: "",
    suffix: "%",
    decimals: 1,
    delta: -2.3,
    strokeClassName: "text-teal-500",
    history: [4.4, 4.2, 4.3, 4.1, 3.9, 4, 3.7, 3.8],
  },
  {
    id: "orders",
    label: "Orders",
    value: 1284,
    prefix: "",
    suffix: "",
    decimals: 0,
    delta: 5.6,
    strokeClassName: "text-violet-500",
    history: [900, 980, 940, 1100, 1060, 1180, 1220, 1284],
  },
]

const CHART_WIDTH = 120
const CHART_HEIGHT = 40
const CHART_PAD = 3

// Pure: maps a series onto an SVG polyline inside the chart box.
function buildSparklinePath(points: number[]) {
  const min = Math.min(...points)
  const span = Math.max(...points) - min || 1
  return points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * CHART_WIDTH
      const y = CHART_HEIGHT - CHART_PAD - ((point - min) / span) * (CHART_HEIGHT - CHART_PAD * 2)
      return (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1)
    })
    .join(" ")
}

function AnimatedNumber({ value, decimals }: { value: number; decimals: number }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    })
    return () => controls.stop()
  }, [value])

  return <>{display.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 26 } },
}

export type StatNumberCardsProps = HTMLMotionProps<"div">

function StatNumberCards({ className, ...props }: StatNumberCardsProps) {
  return (
    <motion.div
      data-slot="stat-number-cards"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={cn("grid w-full max-w-5xl grid-cols-2 gap-3 lg:grid-cols-4", className)}
      {...props}
    >
      {STATS.map((stat) => {
        const path = buildSparklinePath(stat.history)
        const isUp = stat.delta >= 0
        const DeltaIcon = isUp ? ArrowUpRightIcon : ArrowDownRightIcon

        return (
          <motion.div
            key={stat.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border bg-card p-4 text-card-foreground shadow-sm"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              {stat.label}
              <span
                className={cn(
                  "flex items-center gap-0.5 text-xs font-medium tabular-nums",
                  isUp ? "text-status-good" : "text-status-bad"
                )}
              >
                <DeltaIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                {Math.abs(stat.delta)}%
              </span>
            </div>

            <p className="text-4xl font-semibold tracking-tight tabular-nums">
              {stat.prefix}
              <AnimatedNumber value={stat.value} decimals={stat.decimals} />
              <span className="ml-0.5 text-xl text-muted-foreground">{stat.suffix}</span>
            </p>

            <svg
              viewBox={"0 0 " + CHART_WIDTH + " " + CHART_HEIGHT}
              className={cn("h-10 w-full overflow-visible", stat.strokeClassName)}
              preserveAspectRatio="none"
              aria-hidden
            >
              <motion.path
                d={path + " L" + CHART_WIDTH + " " + CHART_HEIGHT + " L0 " + CHART_HEIGHT + " Z"}
                fill="currentColor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.12 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              />
              <motion.path
                d={path}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

export { StatNumberCards }`

const statNumberCardsUsageCode = `import { ApiUptimeDashboard } from "@/components/api-uptime-dashboard"
import { StatNumberCards } from "@/components/stat-number-cards"

export function Example() {
  return <StatNumberCards />
}`

const statNumberCardsProps = [
  { name: "className / ...div props", type: 'HTMLMotionProps<"div">', default: "—" },
]

const apiUptimeDashboardCode = `import * as React from "react"
import { AnimatePresence, animate, motion } from "framer-motion"
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  FileDownIcon,
  GlobeIcon,
  ZapIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ditherui/motion-table"

/* ----------------------------------------------------------------- data */

const Range = { Hour: "1h", Day: "24h", Week: "7d" } as const
type Range = (typeof Range)[keyof typeof Range]
const RANGES = Object.values(Range)

const Health = { Healthy: "healthy", Degraded: "degraded", Down: "down" } as const
type Health = (typeof Health)[keyof typeof Health]

const HEALTH_STYLES: Record<Health, { label: string; chip: string; bar: string }> = {
  [Health.Healthy]: { label: "Healthy", chip: "bg-status-good/10 text-status-good", bar: "bg-status-good" },
  [Health.Degraded]: { label: "Degraded", chip: "bg-status-warn/10 text-status-warn", bar: "bg-status-warn" },
  [Health.Down]: { label: "Down", chip: "bg-status-bad/10 text-status-bad", bar: "bg-status-bad" },
}

const UPTIME_READINGS: Record<Range, { value: number; delta: number; incidents: number }> = {
  [Range.Hour]: { value: 100, delta: 0, incidents: 0 },
  [Range.Day]: { value: 99.97, delta: 0.04, incidents: 1 },
  [Range.Week]: { value: 99.92, delta: -0.03, incidents: 3 },
}

const SLA_TARGET = 99.9

type Day = { health: Health; uptime: number }

// Pure + deterministic: a 60-day status strip with a few blemishes.
function buildDays(count: number): Day[] {
  return Array.from({ length: count }, (_, i) => {
    if (i === 41) return { health: Health.Down, uptime: 96.4 }
    if (i % 17 === 5) return { health: Health.Degraded, uptime: 99.3 }
    return { health: Health.Healthy, uptime: 99.99 }
  })
}

const DAYS = buildDays(60)

type Region = { name: string; requests: number; dotClassName: string; strokeClassName: string }

const REGIONS: Region[] = [
  { name: "US East", requests: 412, dotClassName: "bg-indigo-500", strokeClassName: "stroke-indigo-500" },
  { name: "EU West", requests: 236, dotClassName: "bg-sky-500", strokeClassName: "stroke-sky-500" },
  { name: "Asia Pacific", requests: 158, dotClassName: "bg-teal-500", strokeClassName: "stroke-teal-500" },
  { name: "South America", requests: 62, dotClassName: "bg-violet-500", strokeClassName: "stroke-violet-500" },
]

const LATENCY_SERIES = [182, 176, 190, 204, 188, 174, 196, 232, 185]
const LATENCY_MAX = 600
const LATENCY_ZONES = [
  { label: "Fast", upTo: 200, className: "bg-status-good" },
  { label: "Slow", upTo: 500, className: "bg-status-warn" },
  { label: "Critical", upTo: LATENCY_MAX, className: "bg-status-bad" },
]
const LIVE_TICK_MS = 2200

type Endpoint = {
  method: string
  path: string
  health: Health
  uptime: number
  p95: number
  requests: number
  history: number[]
}

const ENDPOINTS: Endpoint[] = [
  { method: "GET", path: "/v1/users", health: Health.Healthy, uptime: 99.99, p95: 112, requests: 184200, history: [3, 4, 3, 5, 4, 6, 5, 7] },
  { method: "POST", path: "/v1/orders", health: Health.Healthy, uptime: 99.97, p95: 241, requests: 96400, history: [4, 3, 5, 5, 6, 5, 7, 6] },
  { method: "GET", path: "/v1/search", health: Health.Degraded, uptime: 99.41, p95: 612, requests: 142800, history: [5, 5, 6, 8, 9, 8, 10, 9] },
  { method: "POST", path: "/v1/payments", health: Health.Healthy, uptime: 99.98, p95: 304, requests: 48100, history: [2, 3, 3, 4, 3, 4, 4, 5] },
  { method: "GET", path: "/v1/reports", health: Health.Down, uptime: 96.42, p95: 0, requests: 12900, history: [6, 6, 5, 4, 3, 1, 0, 0] },
  { method: "PUT", path: "/v1/profile", health: Health.Healthy, uptime: 99.95, p95: 148, requests: 31700, history: [2, 2, 3, 3, 2, 3, 3, 3] },
  { method: "GET", path: "/v1/webhooks", health: Health.Degraded, uptime: 99.62, p95: 488, requests: 22600, history: [4, 5, 5, 6, 7, 6, 8, 7] },
]

const FILTERS = ["all", ...Object.values(Health)] as const
type Filter = (typeof FILTERS)[number]

/* -------------------------------------------------------------- helpers */

function formatCompact(value: number) {
  return value >= 1000 ? (value / 1000).toFixed(value >= 100000 ? 0 : 1).replace(/\\.0$/, "") + "k" : String(value)
}

function getZone(ms: number) {
  return LATENCY_ZONES.find((zone) => ms <= zone.upTo) ?? LATENCY_ZONES[LATENCY_ZONES.length - 1]
}

// Pure: maps a series onto a small SVG polyline.
function buildSparklinePath(points: number[], width: number, height: number) {
  const min = Math.min(...points)
  const span = Math.max(...points) - min || 1
  return points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * width
      const y = height - 2 - ((point - min) / span) * (height - 4)
      return (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1)
    })
    .join(" ")
}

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

function Delta({ value, suffix = "%" }: { value: number; suffix?: string }) {
  if (value === 0) return <span className="text-xs text-muted-foreground">no change</span>
  const isUp = value > 0
  const Icon = isUp ? ArrowUpRightIcon : ArrowDownRightIcon
  return (
    <span className={cn("flex items-center gap-0.5 text-xs font-medium tabular-nums", isUp ? "text-status-good" : "text-status-bad")}>
      <Icon className="size-3.5" />
      {Math.abs(value)}
      {suffix}
    </span>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 280, damping: 28 } },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardClassName = "flex flex-col gap-4 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm"

/* ---------------------------------------------------------------- cards */

function UptimeCard({ range }: { range: Range }) {
  const reading = UPTIME_READINGS[range]
  const [hovered, setHovered] = React.useState<number | null>(null)
  const hoveredDay = hovered === null ? null : DAYS[hovered]

  return (
    <motion.div variants={cardVariants} className={cardClassName}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        Uptime
        <span className="text-xs">SLA {SLA_TARGET}%</span>
      </div>

      <div className="flex items-baseline gap-3">
        <p className="text-4xl font-semibold tracking-tight tabular-nums">
          <AnimatedNumber value={reading.value} decimals={2} />
          <span className="text-xl text-muted-foreground">%</span>
        </p>
        <Delta value={reading.delta} />
      </div>

      <div className="space-y-2" onMouseLeave={() => setHovered(null)}>
        <div className="flex h-10 items-stretch gap-[2px]">
          {DAYS.map((day, i) => (
            <motion.span
              key={i}
              onMouseEnter={() => setHovered(i)}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: hovered === null || hovered === i ? 1 : 0.45 }}
              transition={{ scaleY: { delay: 0.3 + i * 0.012, type: "spring", stiffness: 300, damping: 24 }, opacity: { duration: 0.15 } }}
              className={cn("w-full origin-bottom rounded-[2px]", HEALTH_STYLES[day.health].bar)}
            />
          ))}
        </div>
        <div className="flex h-4 items-center justify-between text-xs text-muted-foreground">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={hovered ?? "range"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.12 }}
            >
              {hoveredDay && hovered !== null
                ? "Day " + (hovered + 1) + " · " + hoveredDay.uptime + "% · " + HEALTH_STYLES[hoveredDay.health].label
                : "Last 60 days"}
            </motion.span>
          </AnimatePresence>
          <span>
            {reading.incidents} {reading.incidents === 1 ? "incident" : "incidents"}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

const DONUT_RADIUS = 42
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS
const DONUT_GAP = 3

function RegionCard() {
  const total = REGIONS.reduce((sum, region) => sum + region.requests, 0)
  const [active, setActive] = React.useState<string | null>(null)
  const activeRegion = REGIONS.find((region) => region.name === active)

  const segments = REGIONS.map((region, i) => {
    const length = (region.requests / total) * DONUT_CIRCUMFERENCE
    const before = REGIONS.slice(0, i).reduce((sum, item) => sum + item.requests, 0)
    return {
      region,
      length: Math.max(length - DONUT_GAP, 0),
      offset: -(before / total) * DONUT_CIRCUMFERENCE,
    }
  })

  return (
    <motion.div variants={cardVariants} className={cardClassName}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        Traffic by region
        <GlobeIcon className="size-4" />
      </div>

      <div className="flex items-center gap-5">
        <div className="relative size-32 shrink-0">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            {segments.map(({ region, length, offset }, i) => (
              <motion.circle
                key={region.name}
                cx={50}
                cy={50}
                r={DONUT_RADIUS}
                fill="none"
                strokeLinecap="round"
                className={region.strokeClassName}
                initial={{ strokeDasharray: "0 " + DONUT_CIRCUMFERENCE, strokeWidth: 10, opacity: 1 }}
                animate={{
                  strokeDasharray: length + " " + (DONUT_CIRCUMFERENCE - length),
                  strokeWidth: active === region.name ? 14 : 10,
                  opacity: active === null || active === region.name ? 1 : 0.3,
                }}
                transition={{ strokeDasharray: { delay: 0.3 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }, default: { duration: 0.2 } }}
                style={{ strokeDashoffset: offset }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active ?? "total"}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.12 }}
              >
                <p className="text-xs text-muted-foreground">{activeRegion ? activeRegion.name : "Requests"}</p>
                <p className="text-lg font-semibold tabular-nums">{formatCompact((activeRegion?.requests ?? total) * 1000)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ul className="min-w-0 flex-1 text-sm" onMouseLeave={() => setActive(null)}>
          {REGIONS.map((region) => (
            <li
              key={region.name}
              onMouseEnter={() => setActive(region.name)}
              className={cn(
                "flex items-center gap-2 border-b py-1.5 transition-opacity last:border-0",
                active !== null && active !== region.name && "opacity-40"
              )}
            >
              <span className={cn("size-2 shrink-0 rounded-full", region.dotClassName)} />
              <span className="min-w-0 flex-1 truncate">{region.name}</span>
              <span className="tabular-nums text-muted-foreground">{Math.round((region.requests / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

function LatencyCard({ live }: { live: boolean }) {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => setIndex((prev) => (prev + 1) % LATENCY_SERIES.length), LIVE_TICK_MS)
    return () => window.clearInterval(id)
  }, [live])

  const ms = LATENCY_SERIES[index]
  const zone = getZone(ms)
  const previous = LATENCY_SERIES[(index + LATENCY_SERIES.length - 1) % LATENCY_SERIES.length]
  const path = buildSparklinePath(LATENCY_SERIES, 200, 36)

  return (
    <motion.div variants={cardVariants} className={cardClassName}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        Latency
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">p95</span>
      </div>

      <div className="flex items-baseline gap-3">
        <p className="text-4xl font-semibold tracking-tight tabular-nums">
          <AnimatedNumber value={ms} />
          <span className="ml-1 text-xl text-muted-foreground">ms</span>
        </p>
        <Delta value={Math.round(((previous - ms) / previous) * 100)} />
      </div>

      <svg viewBox="0 0 200 36" preserveAspectRatio="none" className="h-9 w-full overflow-visible text-sky-500" aria-hidden>
        <motion.path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="space-y-2">
        <div className="relative flex h-1.5 gap-1">
          {LATENCY_ZONES.map((item, i) => {
            const start = i === 0 ? 0 : LATENCY_ZONES[i - 1].upTo
            return (
              <span
                key={item.label}
                style={{ width: ((item.upTo - start) / LATENCY_MAX) * 100 + "%" }}
                className={cn("rounded-full transition-opacity duration-300", item.className, zone.label === item.label ? "opacity-100" : "opacity-25")}
              />
            )
          })}
          <motion.span
            animate={{ left: (ms / LATENCY_MAX) * 100 + "%" }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground shadow"
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          {LATENCY_ZONES.map((item) => (
            <span key={item.label} className={cn("transition-colors", zone.label === item.label && "font-medium text-foreground")}>
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------- explorer */

function EndpointExplorer() {
  const [filter, setFilter] = React.useState<Filter>("all")
  const rows = filter === "all" ? ENDPOINTS : ENDPOINTS.filter((endpoint) => endpoint.health === filter)
  const countFor = (item: Filter) => (item === "all" ? ENDPOINTS.length : ENDPOINTS.filter((e) => e.health === item).length)

  return (
    <motion.div variants={cardVariants} className="rounded-2xl border bg-card text-card-foreground shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Endpoint explorer</h3>
          <p className="text-sm text-muted-foreground">
            {rows.length} visible · {countFor(Health.Degraded)} degraded · {countFor(Health.Down)} down
          </p>
        </div>
        <ActionSwapButton
          variant="outline"
          size="sm"
          idleLabel="Export CSV"
          activeLabel="Exported"
          idleIcon={<FileDownIcon className="size-4" />}
        />
      </div>

      <div className="px-5 pb-3">
        <Tabs value={filter} onValueChange={(next) => setFilter(next as Filter)}>
          <TabsList variant="morph">
            {FILTERS.map((item) => (
              <TabsTrigger key={item} value={item} className="px-3 capitalize">
                <span className="flex items-center gap-2">
                  {item !== "all" && <span className={cn("size-1.5 rounded-full", HEALTH_STYLES[item].bar)} />}
                  {item}
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground/10 px-1.5 text-[11px] leading-none font-medium tabular-nums">
                    {countFor(item)}
                  </span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-5">Endpoint</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Uptime</TableHead>
            <TableHead className="text-right">p95</TableHead>
            <TableHead className="text-right">Requests</TableHead>
            <TableHead className="hidden w-28 pr-5 sm:table-cell">Trend</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence initial={false}>
            {rows.map((endpoint) => (
              <TableRow
                key={endpoint.path}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              >
                <TableCell className="pl-5">
                  <span className="mr-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                    {endpoint.method}
                  </span>
                  <span className="font-mono text-sm">{endpoint.path}</span>
                </TableCell>
                <TableCell>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", HEALTH_STYLES[endpoint.health].chip)}>
                    {HEALTH_STYLES[endpoint.health].label}
                  </span>
                </TableCell>
                <TableCell className="text-right tabular-nums">{endpoint.uptime}%</TableCell>
                <TableCell className="text-right tabular-nums">{endpoint.p95 === 0 ? "—" : endpoint.p95 + " ms"}</TableCell>
                <TableCell className="text-right tabular-nums">{formatCompact(endpoint.requests)}</TableCell>
                <TableCell className="hidden pr-5 sm:table-cell">
                  <svg viewBox="0 0 80 20" preserveAspectRatio="none" className="h-5 w-full overflow-visible" aria-hidden>
                    <path
                      d={buildSparklinePath(endpoint.history, 80, 20)}
                      fill="none"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      className={cn("stroke-current", endpoint.health === Health.Healthy ? "text-status-good" : endpoint.health === Health.Degraded ? "text-status-warn" : "text-status-bad")}
                    />
                  </svg>
                </TableCell>
              </TableRow>
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>
    </motion.div>
  )
}

/* ------------------------------------------------------------ dashboard */

export type ApiUptimeDashboardProps = React.ComponentProps<"div">

function ApiUptimeDashboard({ className, ...props }: ApiUptimeDashboardProps) {
  const [range, setRange] = React.useState<Range>(Range.Day)
  const [live, setLive] = React.useState(true)

  return (
    <div data-slot="api-uptime-dashboard" className={cn("w-full max-w-6xl space-y-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <GlobeIcon className="size-4" />
          <span>Acme API</span>
          <span>/</span>
          <span>Monitors</span>
          <span>/</span>
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            <span className="relative flex size-2">
              <span className={cn("absolute inline-flex size-full rounded-full bg-status-good opacity-75", live && "animate-ping")} />
              <span className="relative inline-flex size-2 rounded-full bg-status-good" />
            </span>
            Production
          </span>
        </nav>

        <div className="flex items-center gap-3">
          <Tabs value={range} onValueChange={(next) => setRange(next as Range)}>
            <TabsList variant="morph">
              {RANGES.map((item) => (
                <TabsTrigger key={item} value={item}>
                  {item}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <motion.button
            type="button"
            aria-pressed={live}
            onClick={() => setLive((prev) => !prev)}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors",
              live ? "bg-foreground text-background" : "bg-background text-muted-foreground"
            )}
          >
            <ZapIcon className={cn("size-4", live && "fill-current")} />
            {live ? "Live" : "Paused"}
          </motion.button>
        </div>
      </div>

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-3">
          <UptimeCard range={range} />
          <RegionCard />
          <LatencyCard live={live} />
        </div>
        <EndpointExplorer />
      </motion.div>
    </div>
  )
}

export { ApiUptimeDashboard }`

const apiUptimeDashboardUsageCode = `import { ApiUptimeDashboard } from "@/components/api-uptime-dashboard"

export function Example() {
  return <ApiUptimeDashboard />
}`

const apiUptimeDashboardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const funnelAnalyticsCode = `import * as React from "react"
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

export { FunnelAnalytics }`

const funnelAnalyticsUsageCode = `import { FunnelAnalytics } from "@/components/funnel-analytics"

export function Example() {
  return <FunnelAnalytics />
}`

const funnelAnalyticsProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function AnalyticsBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Analytics Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Analytics Blocks</h1>
        <p className="text-muted-foreground">Dashboards and trackers that make numbers easy to scan.</p>
      </div>

      <ComponentDocSection
        title="Analytics Tracker"
        description="A four-metric site tracker covering API uptime, SEO score, visitors and error budget. Each card pairs a count-up number and a trend chip with a bar of fine ticks that recolor left to right to show progress against target. A 24h / 7d / 30d switcher (sliding pill) swaps the readings: numbers roll from their previous value, ticks re-sweep, and chips pop in. Cards enter with a staggered blur-in and lift on hover."
        component="analytics-tracker"
        code={analyticsTrackerCode}
        filename="components/analytics-tracker.tsx"
        usageCode={analyticsTrackerUsageCode}
        props={analyticsTrackerProps}
        renderPreview={() => <AnalyticsTracker />}
      />

      <Separator />

      <ComponentDocSection
        title="Stat Number Cards"
        description="Four headline numbers in a single row (two-by-two on medium widths, one column on phones). Each card pairs a large count-up figure with a trend arrow and a sparkline that draws itself in, then fills with a soft tint. Cards enter with a staggered spring, lift on hover, and the trend arrow nudges forward."
        component="stat-number-cards"
        code={statNumberCardsCode}
        filename="components/stat-number-cards.tsx"
        usageCode={statNumberCardsUsageCode}
        props={statNumberCardsProps}
        renderPreview={() => <StatNumberCards />}
      />

      <Separator />

      <ComponentDocSection
        title="API Uptime Dashboard"
        description="A complete monitoring screen for one story: is the API up, where is the traffic, and which endpoints are hurting. A breadcrumb with a pulsing Production dot, a 1h / 24h / 7d range switcher (morph tabs) and a Live toggle sit above three cards. Uptime shows a count-up percentage over a 60-day status strip whose bars grow in sequence and dim around the hovered day. Traffic by region is a donut that draws itself, with a legend that spotlights a segment and swaps the centre readout. Latency tracks p95 against Fast / Slow / Critical zones with a spring-driven marker that moves on every live tick. The Endpoint Explorer below filters with morph tabs, slides rows in and out, and exports through a confirm-swap button."
        component="api-uptime-dashboard"
        code={apiUptimeDashboardCode}
        filename="components/api-uptime-dashboard.tsx"
        usageCode={apiUptimeDashboardUsageCode}
        props={apiUptimeDashboardProps}
        renderPreview={() => <ApiUptimeDashboard />}
      />

      <Separator />

      <ComponentDocSection
        title="Funnel Analytics"
        description="A five-stage signup funnel (Visited to Retained) drawn as columns joined by translucent ribbons, so drop-off reads as a shape, not just a number. Bars grow from the baseline in sequence, counts roll up, and a drop-off chip sits on each ribbon. Hovering a stage spotlights it and its neighbouring ribbons while dimming the rest. The morph tabs switch the traffic source (All, Organic, Paid, Referral): bars and ribbons spring to their new heights, and the summary tiles below recompute overall conversion, the biggest drop-off and the best-retaining stage."
        component="funnel-analytics"
        code={funnelAnalyticsCode}
        filename="components/funnel-analytics.tsx"
        usageCode={funnelAnalyticsUsageCode}
        props={funnelAnalyticsProps}
        renderPreview={() => <FunnelAnalytics />}
      />
    </div>
  )
}
