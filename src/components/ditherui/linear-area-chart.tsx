import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type LinearAreaDatum = { label: string; value: number }

type LinearAreaChartOwnProps = {
  /** The data points to plot. */
  data: LinearAreaDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type LinearAreaChartProps = LinearAreaChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof LinearAreaChartOwnProps>

const FILL_TOP_OPACITY = 0.4
const FILL_BOTTOM_OPACITY = 0.02
const GROW_MS = 900

/** An area chart drawn with straight segments between points, a gradient fill fading to the baseline, and a dot on every data point. */
export function LinearAreaChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-1)",
  className,
  ...props
}: LinearAreaChartProps) {
  const reduceMotion = useReducedMotion()
  const gradientId = `${React.useId().replace(/:/g, "")}-fill`
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <AreaChart data={data} margin={{ top: 8, left: 4, right: 4 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-value)" stopOpacity={FILL_TOP_OPACITY} />
            <stop offset="100%" stopColor="var(--color-value)" stopOpacity={FILL_BOTTOM_OPACITY} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={{ strokeDasharray: "3 4" }} content={<ChartTooltipContent indicator="line" hideLabel />} />
        <Area
          dataKey="value"
          type="linear"
          stroke="var(--color-value)"
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={{ r: 3, fill: "var(--background)", stroke: "var(--color-value)", strokeWidth: 2 }}
          activeDot={{ r: 5 }}
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ChartContainer>
  )
}
