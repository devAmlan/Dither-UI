import { useReducedMotion } from "framer-motion"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type StepAreaDatum = { label: string; value: number }

type StepAreaChartOwnProps = {
  /** The data points to plot. */
  data: StepAreaDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type StepAreaChartProps = StepAreaChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof StepAreaChartOwnProps>

const FILL_OPACITY = 0.18
const GROW_MS = 900

/** An area chart that holds each value flat until the next point, then jumps: right for counts that change in discrete events, like plans or stock. */
export function StepAreaChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-2)",
  className,
  ...props
}: StepAreaChartProps) {
  const reduceMotion = useReducedMotion()
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <AreaChart data={data} margin={{ top: 8, left: 4, right: 4 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={{ strokeDasharray: "3 4" }} content={<ChartTooltipContent indicator="line" hideLabel />} />
        <Area
          dataKey="value"
          type="stepAfter"
          stroke="var(--color-value)"
          strokeWidth={2}
          fill="var(--color-value)"
          fillOpacity={FILL_OPACITY}
          activeDot={{ r: 5 }}
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ChartContainer>
  )
}
