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

export type GradientBarDatum = { label: string; value: number }

export type GradientBarChartProps = {
  /** The data points to plot. */
  data: GradientBarDatum[]
  /** Series name shown in the tooltip. */
  seriesLabel?: string
  /** Any CSS color, usually a chart token. */
  color?: string
  /** Extra classes for the root element. */
  className?: string
}

const RADIUS = 10
const DIM_OPACITY = 0.35
const REST_BOTTOM_OPACITY = 0.08
const ACTIVE_BOTTOM_OPACITY = 0.3
const GLOW_BLUR_PX = 14
const GROW_MS = 700

type GradientBarProps = BarShapeProps & { gradientId: string; active: boolean; dimmed: boolean }

/** A flat bar with rounded top corners: solid color at the top fading to almost nothing at the base, with a bright cap and a soft glow when active. */
function GradientBar({ x, y, width, height, gradientId, active, dimmed }: GradientBarProps) {
  if (height <= 0 || width <= 0) return null
  const r = Math.min(RADIUS, width / 2, height)
  const path = `M${x},${y + height} V${y + r} Q${x},${y} ${x + r},${y} H${x + width - r} Q${x + width},${y} ${x + width},${y + r} V${y + height} Z`

  return (
    <g
      className="transition-[opacity,filter] duration-300 ease-out"
      style={{
        opacity: dimmed ? DIM_OPACITY : 1,
        filter: active ? `drop-shadow(0 0 ${GLOW_BLUR_PX}px var(--color-value))` : "none",
      }}
    >
      <path d={path} fill={`url(#${gradientId}-${active ? "active" : "rest"})`} />
      <rect x={x + r} y={y} width={Math.max(width - r * 2, 0)} height={2} rx={1} fill="var(--color-value)" />
    </g>
  )
}

/** A bar chart of rounded gradient bars; hover one and it brightens and glows while the rest dim. */
export function GradientBarChart({
  data,
  seriesLabel = "Value",
  color = "var(--chart-1)",
  className,
}: GradientBarChartProps) {
  const reduceMotion = useReducedMotion()
  const uid = React.useId().replace(/:/g, "")
  const gradientId = `${uid}-bar`
  const [active, setActive] = React.useState<number | null>(null)
  const config = { value: { label: seriesLabel, color } } satisfies ChartConfig

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <BarChart
        data={data}
        margin={{ top: 16, left: 4, right: 4 }}
        barCategoryGap="22%"
        onMouseLeave={() => setActive(null)}
      >
        <defs>
          {[
            { key: "rest", bottom: REST_BOTTOM_OPACITY },
            { key: "active", bottom: ACTIVE_BOTTOM_OPACITY },
          ].map(({ key, bottom }) => (
            <linearGradient key={key} id={`${gradientId}-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-value)" stopOpacity={1} />
              <stop offset="100%" stopColor="var(--color-value)" stopOpacity={bottom} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="value"
          isAnimationActive={!reduceMotion}
          animationDuration={GROW_MS}
          animationEasing="ease-out"
          onMouseEnter={(_, index) => setActive(index)}
          shape={(props: BarShapeProps) => (
            <GradientBar
              {...props}
              gradientId={gradientId}
              active={active === props.index}
              dimmed={active !== null && active !== props.index}
            />
          )}
        />
      </BarChart>
    </ChartContainer>
  )
}
