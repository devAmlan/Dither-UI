import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type CrosshatchAreaDatum = { label: string; [seriesKey: string]: string | number }

export type CrosshatchAreaSeries = {
  /** Key of the value in each data row. */
  key: string
  /** Name shown in the tooltip and legend. */
  label: string
  /** Any CSS color, usually a chart token. */
  color: string
}

type CrosshatchAreaChartOwnProps = {
  /** The data points to plot. */
  data: CrosshatchAreaDatum[]
  /** Listed bottom to top in the stack. */
  series: CrosshatchAreaSeries[]
  /** Extra classes for the root element. */
  className?: string
}

export type CrosshatchAreaChartProps = CrosshatchAreaChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof CrosshatchAreaChartOwnProps>

const TILE = 8
const LINE_WIDTH = 1.25
const WASH_OPACITY = 0.12
const DIM_OPACITY = 0.3
const GROW_MS = 900

/** Both hatch directions, each with its corner stubs so the tile repeats without gaps. */
const HATCH_LINES = ["M0 8L8 0", "M-1 1L1 -1", "M7 9L9 7", "M0 0L8 8", "M-1 7L1 9", "M7 -1L9 1"]

function HatchPattern({ id, color }: { id: string; color: string }) {
  return (
    <pattern id={id} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
      <rect width={TILE} height={TILE} fill={color} fillOpacity={WASH_OPACITY} />
      {HATCH_LINES.map((d) => (
        <path key={d} d={d} stroke={color} strokeWidth={LINE_WIDTH} fill="none" />
      ))}
    </pattern>
  )
}

/** A stacked area chart whose layers are filled with a crosshatch pattern in each series' color; hover a layer and the others dim. */
export function CrosshatchAreaChart({ data, series, className, ...props }: CrosshatchAreaChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [active, setActive] = React.useState<string | null>(null)
  const config = Object.fromEntries(
    series.map((s) => [s.key, { label: s.label, color: s.color }])
  ) satisfies ChartConfig

  return (
    <ChartContainer {...props} config={config} className={cn("h-72 w-full", className)}>
      <AreaChart data={data} margin={{ top: 8, left: 4, right: 4 }} onMouseLeave={() => setActive(null)}>
        <defs>
          {series.map((s) => (
            <HatchPattern key={s.key} id={`${uid}-${s.key}`} color={`var(--color-${s.key})`} />
          ))}
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={{ strokeDasharray: "3 4" }} content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        {series.map((s) => {
          const dimmed = active !== null && active !== s.key
          return (
            <Area
              key={s.key}
              dataKey={s.key}
              type="monotone"
              stackId="stack"
              stroke={`var(--color-${s.key})`}
              strokeWidth={1.5}
              fill={`url(#${uid}-${s.key})`}
              fillOpacity={dimmed ? DIM_OPACITY : 1}
              strokeOpacity={dimmed ? DIM_OPACITY : 1}
              className="transition-opacity duration-200"
              isAnimationActive={!reduceMotion}
              animationDuration={GROW_MS}
              animationEasing="ease-out"
              activeDot={{ r: 4 }}
              onMouseEnter={() => setActive(s.key)}
            />
          )
        })}
      </AreaChart>
    </ChartContainer>
  )
}
