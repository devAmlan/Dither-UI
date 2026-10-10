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

export type StripedStepAreaDatum = { label: string; value: number }

type StripedStepAreaChartOwnProps = {
  /** The data points to plot. */
  data: StripedStepAreaDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type StripedStepAreaChartProps = StripedStepAreaChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof StripedStepAreaChartOwnProps>

const STRIPE_TILE = 8
const STRIPE_WIDTH = 4
const GROW_MS = 900

/** Two stripes sliding one tile across, so the loop is seamless. */
function StripePattern({ id, color, drift }: { id: string; color: string; drift: boolean }) {
  const stripe = (from: number, to: number) => (
    <rect x={from} width={STRIPE_WIDTH} height={STRIPE_TILE} fill={color}>
      {drift && <animate attributeName="x" from={from} to={to} dur="0.8s" repeatCount="indefinite" />}
    </rect>
  )

  return (
    <pattern id={id} width={STRIPE_TILE} height={STRIPE_TILE} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={STRIPE_TILE} height={STRIPE_TILE} fill={color} fillOpacity={0.15} />
      {stripe(0, STRIPE_TILE)}
      {stripe(-STRIPE_TILE, 0)}
    </pattern>
  )
}

/** A step area chart filled with diagonal stripes; the stripes drift while the pointer is over the chart. */
export function StripedStepAreaChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-3)",
  className,
  ...props
}: StripedStepAreaChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [hovered, setHovered] = React.useState(false)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <AreaChart
        data={data}
        margin={{ top: 8, left: 4, right: 4 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <defs>
          <StripePattern id={`${uid}-still`} color="var(--color-value)" drift={false} />
          <StripePattern id={`${uid}-drift`} color="var(--color-value)" drift={!reduceMotion} />
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={{ strokeDasharray: "3 4" }} content={<ChartTooltipContent indicator="line" hideLabel />} />
        <Area
          dataKey="value"
          type="stepAfter"
          stroke="var(--color-value)"
          strokeWidth={2}
          fill={`url(#${uid}-${hovered ? "drift" : "still"})`}
          activeDot={{ r: 5 }}
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ChartContainer>
  )
}
