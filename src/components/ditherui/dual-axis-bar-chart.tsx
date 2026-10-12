import * as React from "react"
import { useReducedMotion } from "framer-motion"
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts"

import { cn } from "@/lib/utils"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export type DualAxisBarDatum = { label: string; primary: number; secondary: number }

type DualAxisBarChartOwnProps = {
  /** The data points to plot. */
  data: DualAxisBarDatum[]
  /** Series on the left axis. */
  primaryLabel?: string
  /** Series on the right axis. */
  secondaryLabel?: string
  /** Any CSS color, usually a chart token. */
  primaryColor?: string
  /** Color of the secondary series. */
  secondaryColor?: string
  /** Formats the primary value in the tooltip. */
  formatPrimary?: (value: number) => string
  /** Formats the secondary value in the tooltip. */
  formatSecondary?: (value: number) => string
  /** Extra classes for the root element. */
  className?: string
}

export type DualAxisBarChartProps = DualAxisBarChartOwnProps & Omit<Omit<React.ComponentProps<typeof ChartContainer>, "config" | "children">, keyof DualAxisBarChartOwnProps>

const PrimaryAxis = "primary"
const SecondaryAxis = "secondary"
const DIM_OPACITY = 0.35
const GROW_MS = 700

/** Grouped bars where each series reads against its own y-axis: the first on the left, the second on the right. */
export function DualAxisBarChart({
  data,
  primaryLabel = "Revenue",
  secondaryLabel = "Conversion",
  primaryColor = "var(--chart-1)",
  secondaryColor = "var(--chart-3)",
  formatPrimary = (v) => `$${v}k`,
  formatSecondary = (v) => `${v}%`,
  className,
  ...props
}: DualAxisBarChartProps) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = React.useState<number | null>(null)
  const config = {
    primary: { label: primaryLabel, color: primaryColor },
    secondary: { label: secondaryLabel, color: secondaryColor },
  } satisfies ChartConfig
  const opacityOf = (index: number) => (active === null || active === index ? 1 : DIM_OPACITY)

  return (
    <ChartContainer {...props} config={config} className={cn("h-64 w-full", className)}>
      <BarChart
        data={data}
        margin={{ top: 4, left: 0, right: 0 }}
        barCategoryGap="24%"
        barGap={4}
        onMouseLeave={() => setActive(null)}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis
          yAxisId={PrimaryAxis}
          orientation="left"
          tickLine={false}
          axisLine={false}
          width={40}
          tickFormatter={formatPrimary}
          stroke="var(--color-primary)"
        />
        <YAxis
          yAxisId={SecondaryAxis}
          orientation="right"
          tickLine={false}
          axisLine={false}
          width={36}
          tickFormatter={formatSecondary}
          stroke="var(--color-secondary)"
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <ChartLegend content={<ChartLegendContent />} />
        {[
          { key: "primary", axis: PrimaryAxis },
          { key: "secondary", axis: SecondaryAxis },
        ].map(({ key, axis }) => (
          <Bar
            key={key}
            dataKey={key}
            yAxisId={axis}
            radius={4}
            isAnimationActive={!reduceMotion}
            animationDuration={GROW_MS}
            animationEasing="ease-out"
            onMouseEnter={(_, index) => setActive(index)}
          >
            {data.map((datum, index) => (
              <Cell
                key={datum.label}
                fill={`var(--color-${key})`}
                fillOpacity={opacityOf(index)}
                className="transition-opacity duration-200"
              />
            ))}
          </Bar>
        ))}
      </BarChart>
    </ChartContainer>
  )
}
