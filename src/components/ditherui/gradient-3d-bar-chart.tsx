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

export type Gradient3DBarDatum = { label: string; value: number }

export type Gradient3DBarChartProps = {
  /** The data points to plot. */
  data: Gradient3DBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

const DEPTH_RATIO = 0.28
const MAX_DEPTH = 14
const LIFT_PX = 6
const DIM_OPACITY = 0.4
const TOP_SHADE = 0.35
const SIDE_SHADE = 0.3
const GROW_MS = 700

type Bar3DProps = BarShapeProps & { gradientId: string; lifted: boolean; dimmed: boolean }

/** A bar drawn as a box: gradient front face plus a lightened top and a darkened side. */
function Bar3D({ x, y, width, height, gradientId, lifted, dimmed }: Bar3DProps) {
  if (height <= 0 || width <= 0) return null
  const d = Math.min(MAX_DEPTH, width * DEPTH_RATIO)
  const front = width - d
  const fill = "var(--color-value)"

  return (
    <g
      className="transition-[transform,opacity] duration-200 ease-out"
      style={{ transform: `translateY(${lifted ? -LIFT_PX : 0}px)`, opacity: dimmed ? DIM_OPACITY : 1 }}
    >
      <rect x={x} y={y + d} width={front} height={Math.max(height - d, 0)} fill={`url(#${gradientId})`} />
      <polygon points={`${x},${y + d} ${x + d},${y} ${x + width},${y} ${x + front},${y + d}`} fill={fill} />
      <polygon points={`${x},${y + d} ${x + d},${y} ${x + width},${y} ${x + front},${y + d}`} fill="white" fillOpacity={TOP_SHADE} />
      <polygon points={`${x + front},${y + d} ${x + width},${y} ${x + width},${y + height - d} ${x + front},${y + height}`} fill={fill} />
      <polygon points={`${x + front},${y + d} ${x + width},${y} ${x + width},${y + height - d} ${x + front},${y + height}`} fill="black" fillOpacity={SIDE_SHADE} />
    </g>
  )
}

/** A bar chart of 3D gradient boxes; hover one and it lifts while the rest dim. */
export function Gradient3DBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-4)",
  className,
}: Gradient3DBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const gradientId = `${uid}-front`
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <BarChart data={data} margin={{ top: 16, left: 4, right: 4 }} onMouseLeave={() => setActive(null)}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-value)" stopOpacity={1} />
            <stop offset="100%" stopColor="var(--color-value)" stopOpacity={0.35} />
          </linearGradient>
        </defs>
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
            <Bar3D
              {...props}
              gradientId={gradientId}
              lifted={active === props.index}
              dimmed={active !== null && active !== props.index}
            />
          )}
        />
      </BarChart>
    </ChartContainer>
  )
}
