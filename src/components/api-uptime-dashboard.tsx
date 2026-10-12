import * as React from "react"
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
  return value >= 1000 ? (value / 1000).toFixed(value >= 100000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(value)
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

const cardClassName = "flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm @md:p-5"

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
        <p className="text-[clamp(1.875rem,9cqw,2.25rem)] font-semibold tracking-tight tabular-nums">
          <AnimatedNumber value={reading.value} decimals={2} />
          <span className="text-[0.55em] text-muted-foreground">%</span>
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

      <div className="flex flex-col items-center gap-4 @sm:flex-row @sm:gap-5">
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

        <ul className="w-full min-w-0 text-sm @sm:flex-1" onMouseLeave={() => setActive(null)}>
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
        <p className="text-[clamp(1.875rem,9cqw,2.25rem)] font-semibold tracking-tight tabular-nums">
          <AnimatedNumber value={ms} />
          <span className="ml-1 text-[0.55em] text-muted-foreground">ms</span>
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
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 @md:p-5">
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

      <div className="overflow-x-auto overflow-y-hidden px-4 pb-3 [scrollbar-width:none] @md:px-5 [&::-webkit-scrollbar]:hidden">
        <Tabs className="w-max" value={filter} onValueChange={(next) => setFilter(next as Filter)}>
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
            <TableHead className="pl-4 @md:pl-5">Endpoint</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-4 text-right @md:pr-2">Uptime</TableHead>
            <TableHead className="hidden text-right @lg:table-cell">p95</TableHead>
            <TableHead className="hidden text-right @lg:table-cell">Requests</TableHead>
            <TableHead className="hidden w-28 pr-5 @2xl:table-cell">Trend</TableHead>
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
                <TableCell className="pl-4 @md:pl-5">
                  <span className="mb-1 mr-2 block w-fit rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground @sm:mb-0 @sm:inline-block">
                    {endpoint.method}
                  </span>
                  <span className="font-mono text-xs break-all @sm:text-sm">{endpoint.path}</span>
                </TableCell>
                <TableCell>
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", HEALTH_STYLES[endpoint.health].chip)}>
                    {HEALTH_STYLES[endpoint.health].label}
                  </span>
                </TableCell>
                <TableCell className="pr-4 text-right tabular-nums @md:pr-2">{endpoint.uptime}%</TableCell>
                <TableCell className="hidden text-right tabular-nums @lg:table-cell">{endpoint.p95 === 0 ? "—" : endpoint.p95 + " ms"}</TableCell>
                <TableCell className="hidden text-right tabular-nums @lg:table-cell">{formatCompact(endpoint.requests)}</TableCell>
                <TableCell className="hidden pr-5 @2xl:table-cell">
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
    <div data-slot="api-uptime-dashboard" className={cn("@container w-full max-w-6xl space-y-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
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
        <div className="grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3 @md:gap-4">
          <UptimeCard range={range} />
          <RegionCard />
          <LatencyCard live={live} />
        </div>
        <EndpointExplorer />
      </motion.div>
    </div>
  )
}

export { ApiUptimeDashboard }
