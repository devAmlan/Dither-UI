import * as React from "react"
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

// The outer element is the query container: an element can't query its own width, so the grid lives inside it.
function StatNumberCards({ className, ...props }: StatNumberCardsProps) {
  return (
    <div className={cn("@container w-full max-w-5xl", className)}>
      <motion.div
        data-slot="stat-number-cards"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-2 @md:grid-cols-2 @md:gap-3 @2xl:grid-cols-4"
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
              className="group relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border bg-card p-3 text-card-foreground shadow-sm @md:gap-4 @md:p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
                {stat.label}
                <span
                  className={cn(
                    "flex shrink-0 items-center gap-0.5 text-xs font-medium tabular-nums",
                    isUp ? "text-status-good" : "text-status-bad"
                  )}
                >
                  <DeltaIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  {Math.abs(stat.delta)}%
                </span>
              </div>

              <p className="text-[clamp(1.5rem,8cqw,2.25rem)] font-semibold tracking-tight tabular-nums">
                {stat.prefix}
                <AnimatedNumber value={stat.value} decimals={stat.decimals} />
                <span className="ml-0.5 text-[0.55em] text-muted-foreground">{stat.suffix}</span>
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
    </div>
  )
}

export { StatNumberCards }
