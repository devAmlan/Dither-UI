import * as React from "react"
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
    <div className="flex h-8 items-stretch justify-between gap-[2px] @md:gap-[3px]" aria-hidden>
      {Array.from({ length: TICK_COUNT }, (_, i) => (
        <span
          key={i}
          style={{ transitionDelay: i * TICK_STAGGER_MS + "ms" }}
          className={cn(
            "max-w-1.5 flex-1 origin-bottom rounded-full transition-[background-color,transform] duration-300 hover:scale-y-110",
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
    <div data-slot="analytics-tracker" className={cn("@container w-full max-w-3xl space-y-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-3">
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

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-3 @lg:grid-cols-2 @lg:gap-4">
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
              className="min-w-0 space-y-4 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm @md:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                <span className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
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
                    "flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
                    isUp ? "bg-status-good/10 text-status-good" : "bg-status-bad/10 text-status-bad"
                  )}
                >
                  <TrendIcon className="size-3" />
                  {Math.abs(reading.delta)}%
                </motion.span>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-[clamp(1.75rem,8cqw,2.25rem)] font-semibold tracking-tight tabular-nums">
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

export { AnalyticsTracker }
