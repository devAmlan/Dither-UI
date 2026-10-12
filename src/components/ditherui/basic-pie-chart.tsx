import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Pie, PieChart, Sector } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type BasicPieDatum = { label: string; value: number }

export type BasicPieChartProps = {
  /** The data points to plot. */
  data: BasicPieDatum[]
  /** Any CSS colors, one per slice in order; falls back to the chart tokens. */
  colors?: string[]
  /** Extra classes for the root element. */
  className?: string
}

const DefaultColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"]
const POP_SCALE = 1.06
const DIM_OPACITY = 0.4
const GROW_MS = 900
const LEGEND_STAGGER_S = 0.06
const Spring = { type: "spring", stiffness: 300, damping: 22 } as const
const NoMotion = { duration: 0 } as const

/** A plain pie chart: the pie sweeps in, a hovered slice springs out while the rest dim, and the legend below is linked to it, so hovering either one highlights the other. */
export function BasicPieChart({ data, colors = DefaultColors, className }: BasicPieChartProps) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = React.useState<number | null>(null)
  const slices = data.map((d, i) => ({ ...d, fill: colors[i % colors.length] }))
  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const config = Object.fromEntries(
    slices.map((s) => [s.label, { label: s.label, color: s.fill }])
  ) satisfies ChartConfig
  const transition = reduceMotion ? NoMotion : Spring
  const dimmed = (index: number) => active !== null && active !== index

  return (
    <div className={cn("w-full space-y-4", className)} onMouseLeave={() => setActive(null)}>
      <ChartContainer config={config} className="aspect-auto h-80 w-full">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="label" />} />
          <Pie
            data={slices}
            dataKey="value"
            nameKey="label"
            outerRadius="88%"
            stroke="var(--card)"
            strokeWidth={2}
            isAnimationActive={!reduceMotion}
            animationDuration={GROW_MS}
            animationEasing="ease-out"
            onMouseEnter={(_, index) => setActive(index)}
            shape={(props) => (
              <motion.g
                initial={false}
                animate={{ scale: active === props.index ? POP_SCALE : 1, opacity: dimmed(props.index) ? DIM_OPACITY : 1 }}
                transition={transition}
                style={{ transformOrigin: `${props.cx}px ${props.cy}px` }}
              >
                <Sector {...props} />
              </motion.g>
            )}
          />
        </PieChart>
      </ChartContainer>

      <motion.ul
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: LEGEND_STAGGER_S, delayChildren: 0.3 } } }}
        className="flex flex-wrap justify-center gap-x-2 gap-y-1"
      >
        {slices.map((s, i) => (
          <motion.li
            key={s.label}
            variants={{ hidden: { opacity: 0, y: 6 }, visible: { opacity: 1, y: 0 } }}
          >
            <motion.button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              whileTap={{ scale: 0.96 }}
              animate={{ scale: active === i ? 1.05 : 1, opacity: dimmed(i) ? DIM_OPACITY : 1 }}
              transition={transition}
              className="flex items-center gap-1.5 rounded-full px-2 py-1 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: s.fill }} />
              <span className={cn(active === i ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
              <span className="tabular-nums text-muted-foreground">{Math.round((s.value / total) * 100)}%</span>
            </motion.button>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
