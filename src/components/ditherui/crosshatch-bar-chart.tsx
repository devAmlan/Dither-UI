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

export type CrosshatchBarDatum = { label: string; value: number }

type CrosshatchBarChartOwnProps = {
  /** The data points to plot. */
  data: CrosshatchBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

export type CrosshatchBarChartProps = CrosshatchBarChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof CrosshatchBarChartOwnProps>

const TILE = 8
const LINE_WIDTH = 1.25
const DIM_OPACITY = 0.35
const GROW_MS = 700

/** Both hatch directions, each with its corner stubs so the tile repeats without gaps. */
const HATCH_LINES = ["M0 8L8 0", "M-1 1L1 -1", "M7 9L9 7", "M0 0L8 8", "M-1 7L1 9", "M7 -1L9 1"]

function HatchPattern({ id, color }: { id: string; color: string }) {
  return (
    <pattern id={id} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
      <rect width={TILE} height={TILE} fill={color} fillOpacity={0.12} />
      {HATCH_LINES.map((d) => (
        <path key={d} d={d} stroke={color} strokeWidth={LINE_WIDTH} fill="none" />
      ))}
    </pattern>
  )
}

/** A bar chart whose bars are filled with a crosshatch pattern; hover one and the rest dim. */
export function CrosshatchBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-2)",
  className,
  ...props
}: CrosshatchBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <BarChart data={data} margin={{ top: 8, left: 0, right: 0 }} barCategoryGap="18%" onMouseLeave={() => setActive(null)}>
        <defs>
          <HatchPattern id={`${uid}-hatch`} color="var(--color-value)" />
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
              fill={`url(#${uid}-hatch)`}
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
