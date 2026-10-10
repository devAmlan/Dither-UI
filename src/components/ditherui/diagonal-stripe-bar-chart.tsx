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

export type DiagonalStripeBarDatum = { label: string; value: number }

type DiagonalStripeBarChartOwnProps = {
  /** The data points to plot. */
  data: DiagonalStripeBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type DiagonalStripeBarChartProps = DiagonalStripeBarChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof DiagonalStripeBarChartOwnProps>

const STRIPE_TILE = 8
const STRIPE_WIDTH = 4
const DIM_OPACITY = 0.35
const GROW_MS = 700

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

/** A bar chart whose bars are filled with diagonal stripes; the hovered bar's stripes drift while the rest dim. */
export function DiagonalStripeBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-1)",
  className,
  ...props
}: DiagonalStripeBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <BarChart data={data} margin={{ top: 8, left: 4, right: 4 }} onMouseLeave={() => setActive(null)}>
        <defs>
          <StripePattern id={`${uid}-still`} color="var(--color-value)" drift={false} />
          <StripePattern id={`${uid}-drift`} color="var(--color-value)" drift={!reduceMotion} />
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="value"
          radius={[6, 6, 0, 0]}
          stroke="var(--color-value)"
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
        >
          {data.map((datum, index) => (
            <Cell
              key={datum.label}
              fill={`url(#${uid}-${active === index ? "drift" : "still"})`}
              strokeOpacity={active === null || active === index ? 1 : DIM_OPACITY}
              fillOpacity={active === null || active === index ? 1 : DIM_OPACITY}
              className="transition-opacity duration-200"
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
