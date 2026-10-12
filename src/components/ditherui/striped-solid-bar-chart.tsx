import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Bar, BarChart, Cell, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type StripedSolidBarDatum = { label: string; striped: number; solid: number }

type StripedSolidBarChartOwnProps = {
  /** The data points to plot. */
  data: StripedSolidBarDatum[]
  /** Names shown in the tooltip. */
  stripedLabel?: string
  /** Legend label for the solid series. */
  solidLabel?: string
  /** Any CSS color, usually a chart token. The solid bars use it softened. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type StripedSolidBarChartProps = StripedSolidBarChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof StripedSolidBarChartOwnProps>

const STRIPE_TILE = 6
const STRIPE_WIDTH = 2
const DIM_OPACITY = 0.35
const SOLID_OPACITY = 0.55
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
      <rect width={STRIPE_TILE} height={STRIPE_TILE} fill={color} fillOpacity={0.2} />
      {stripe(0, STRIPE_TILE)}
      {stripe(-STRIPE_TILE, 0)}
    </pattern>
  )
}

/** Grouped bars, a striped one beside a solid one for each label; hover a group and its stripes drift while the rest dim. */
export function StripedSolidBarChart({
  data,
  stripedLabel = "Signups",
  solidLabel = "Activated",
  color = "var(--chart-1)",
  className,
  ...props
}: StripedSolidBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [active, setActive] = React.useState<number | null>(null)
  const config = {
    striped: { label: stripedLabel, color },
    solid: { label: solidLabel, color },
  } satisfies ChartConfig
  const opacityOf = (index: number) => (active === null || active === index ? 1 : DIM_OPACITY)

  return (
    <ChartContainer {...props} config={config} className={cn("h-48 w-full", className)}>
      <BarChart
        data={data}
        margin={{ top: 4, left: 0, right: 0 }}
        barCategoryGap="18%"
        barGap={4}
        onMouseLeave={() => setActive(null)}
      >
        <defs>
          <StripePattern id={`${uid}-still`} color="var(--color-striped)" drift={false} />
          <StripePattern id={`${uid}-drift`} color="var(--color-striped)" drift={!reduceMotion} />
        </defs>
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="striped"
          radius={4}
          stroke="var(--color-striped)"
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
        >
          {data.map((datum, index) => (
            <Cell
              key={datum.label}
              fill={`url(#${uid}-${active === index ? "drift" : "still"})`}
              fillOpacity={opacityOf(index)}
              strokeOpacity={opacityOf(index)}
              className="transition-opacity duration-200"
            />
          ))}
        </Bar>
        <Bar
          dataKey="solid"
          radius={4}
          fill="var(--color-solid)"
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
        >
          {data.map((datum, index) => (
            <Cell key={datum.label} fillOpacity={opacityOf(index) * SOLID_OPACITY} className="transition-opacity duration-200" />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
