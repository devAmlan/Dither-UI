import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Bar, BarChart, CartesianGrid, XAxis, type BarShapeProps } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type DitherBarDatum = { label: string; value: number }

export type DitherBarChartProps = {
  data: DitherBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  className?: string
}

const CELL_PX = 3
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]
const BAYER_SIZE = BAYER.length
const BAYER_LEVELS = BAYER_SIZE * BAYER_SIZE
const BASE_DENSITY = 0.1 // sparsest at the base of a bar, solid at its top so the top edge reads the value
const ACTIVE_BOOST = 0.2
const DIM_OPACITY = 0.35
const GROW_MS = 700

/** Cells that are "on" for a bar `rows` tall: Bayer thresholds against a density that fades toward the base. */
function buildDitherCells(rows: number, boost: number) {
  const cells: { col: number; row: number }[] = []
  for (let row = 0; row < rows; row++) {
    const height = rows > 1 ? 1 - row / (rows - 1) : 1
    const density = Math.min(1, BASE_DENSITY + (1 - BASE_DENSITY) * height + boost)
    for (let col = 0; col < BAYER_SIZE; col++) {
      if ((BAYER[row % BAYER_SIZE][col] + 0.5) / BAYER_LEVELS < density) cells.push({ col, row })
    }
  }
  return cells
}

type DitherBarProps = BarShapeProps & { patternId: string; boost: number; dimmed: boolean }

/** A bar filled with an ordered-dither pattern sized to the bar itself, so the fade always spans its full height. */
function DitherBar({ x, y, width, height, patternId, boost, dimmed }: DitherBarProps) {
  if (height <= 0 || width <= 0) return null
  const rows = Math.ceil(height / CELL_PX)

  return (
    <g className="transition-opacity duration-200" style={{ opacity: dimmed ? DIM_OPACITY : 1 }}>
      <pattern id={patternId} x={x} y={y} width={BAYER_SIZE * CELL_PX} height={rows * CELL_PX} patternUnits="userSpaceOnUse">
        {buildDitherCells(rows, boost).map(({ col, row }) => (
          <rect key={`${col}-${row}`} x={col * CELL_PX} y={row * CELL_PX} width={CELL_PX} height={CELL_PX} fill="var(--color-value)" shapeRendering="crispEdges" />
        ))}
      </pattern>
      <rect x={x} y={y} width={width} height={height} fill={`url(#${patternId})`} />
    </g>
  )
}

/** A bar chart of ordered-dither bars solid at the top that thin out toward their bases; hover one and it fills in denser while the rest dim. */
export function DitherBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-5)",
  className,
}: DitherBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <BarChart data={data} margin={{ top: 8, left: 4, right: 4 }} onMouseLeave={() => setActive(null)}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="value"
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
          shape={(props: BarShapeProps) => (
            <DitherBar
              {...props}
              patternId={`${uid}-${props.index}`}
              boost={active === props.index ? ACTIVE_BOOST : 0}
              dimmed={active !== null && active !== props.index}
            />
          )}
        />
      </BarChart>
    </ChartContainer>
  )
}
