import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type BasicBarDatum = { label: string; value: number }

type BasicBarChartOwnProps = {
  /** The data points to plot. */
  data: BasicBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type BasicBarChartProps = BasicBarChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof BasicBarChartOwnProps>

const DIM_OPACITY = 0.35
const GROW_MS = 700

/** A plain bar chart with solid rounded bars; hover one and the rest dim. */
export function BasicBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-1)",
  className,
  ...props
}: BasicBarChartProps) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <BarChart data={data} margin={{ top: 8, left: 4, right: 4 }} onMouseLeave={() => setActive(null)}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="value"
          fill="var(--color-value)"
          radius={[6, 6, 0, 0]}
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
        >
          {data.map((datum, index) => (
            <Cell
              key={datum.label}
              fillOpacity={active === null || active === index ? 1 : DIM_OPACITY}
              className="transition-opacity duration-200"
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
