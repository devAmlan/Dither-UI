import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { BAR_SERIES, buildSmoothPath, formatCompact, type AgentRuns, type SeriesKey } from "@/lib/agent-ops-data"

const GRID_LINES = 4
const AXIS_STEP = 100

const barSpring = { type: "spring", stiffness: 220, damping: 24 } as const

type GroupedBarsProps = { data: AgentRuns[]; visible: Record<SeriesKey, boolean> }

// Side-by-side bars per agent: one solid, one hatched, each a different color.
export function GroupedBars({ data, visible }: GroupedBarsProps) {
  const top = Math.max(...data.flatMap((d) => [d.succeeded, d.escalated]))
  const axisMax = Math.ceil(top / AXIS_STEP) * AXIS_STEP

  return (
    <div className="flex gap-2">
      <div className="flex h-56 flex-col justify-between pb-0.5 text-right text-[10px] text-muted-foreground tabular-nums">
        {Array.from({ length: GRID_LINES + 1 }, (_, i) => (
          <span key={i}>{formatCompact(Math.round((axisMax / GRID_LINES) * (GRID_LINES - i)))}</span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative h-56">
          <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
            {Array.from({ length: GRID_LINES + 1 }, (_, i) => (
              <span key={i} className="border-t border-dashed border-border" />
            ))}
          </div>
          <div className="relative flex h-full items-end justify-between gap-1">
            {data.map((group, gi) => (
              <div key={group.name} className="group relative flex h-full flex-1 items-end justify-center gap-1.5">
                {BAR_SERIES.map((series, si) => {
                  const value = group[series.key]
                  return (
                    <motion.span
                      key={series.key}
                      initial={{ height: 0 }}
                      animate={{ height: visible[series.key] ? `${(value / axisMax) * 100}%` : 0 }}
                      transition={{ ...barSpring, delay: visible[series.key] ? gi * 0.05 + si * 0.03 : 0 }}
                      className={cn("relative w-full max-w-7 rounded-t-md border transition-[filter] group-hover:brightness-125", series.className)}
                    >
                      <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-popover px-1.5 py-0.5 text-[10px] font-medium text-popover-foreground tabular-nums opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                        {value.toLocaleString()}
                      </span>
                    </motion.span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex justify-between gap-1">
          {data.map((group) => (
            <span key={group.name} className="flex-1 truncate text-center text-[10px] text-muted-foreground">
              {group.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export type AreaSeries = { key: string; label: string; textClassName: string; values: number[] }

const AREA_W_FALLBACK = 600
const AREA_H = 208
const HATCH = 6
const AREA_PAD = 8

type AreaChartProps = { series: AreaSeries[]; labels: string[]; hovered: number | null; onHover: (index: number | null) => void }

export function AreaChart({ series, labels, hovered, onHover }: AreaChartProps) {
  const id = React.useId()
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(AREA_W_FALLBACK)

  // Draw in real pixels so the hatch pattern is never stretched.
  React.useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(1, Math.round(entry.contentRect.width))))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const max = Math.max(...series.flatMap((s) => s.values)) * 1.1
  const count = labels.length
  const toX = (i: number) => (i / (count - 1)) * width
  const toY = (v: number) => AREA_H - AREA_PAD - (v / max) * (AREA_H - AREA_PAD * 2)

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    onHover(Math.min(count - 1, Math.max(0, Math.round(ratio * (count - 1)))))
  }

  return (
    <div>
      <div ref={wrapRef} className="relative" onMouseMove={handleMove} onMouseLeave={() => onHover(null)}>
        <svg viewBox={`0 0 ${width} ${AREA_H}`} className="block w-full overflow-visible" style={{ height: AREA_H }}>
          <defs>
            {series.map((s) => (
              <pattern key={s.key} id={`${id}-${s.key}`} width={HATCH} height={HATCH} patternUnits="userSpaceOnUse" className={s.textClassName}>
                <path
                  d={`M-1 1 L1 -1 M0 ${HATCH} L${HATCH} 0 M${HATCH - 1} ${HATCH + 1} L${HATCH + 1} ${HATCH - 1} M-1 ${HATCH - 1} L1 ${HATCH + 1} M0 0 L${HATCH} ${HATCH} M${HATCH - 1} -1 L${HATCH + 1} 1`}
                  stroke="currentColor"
                  strokeWidth={0.7}
                  strokeOpacity={0.45}
                  fill="none"
                />
              </pattern>
            ))}
          </defs>
          {Array.from({ length: GRID_LINES }, (_, i) => (
            <line
              key={i}
              x1={0}
              x2={width}
              y1={(AREA_H / GRID_LINES) * i + AREA_PAD}
              y2={(AREA_H / GRID_LINES) * i + AREA_PAD}
              strokeDasharray="3 5"
              vectorEffect="non-scaling-stroke"
              className="stroke-border"
            />
          ))}
          {series.map((s, si) => {
            const points = s.values.map((v, i) => [toX(i), toY(v)] as const)
            const line = buildSmoothPath(points)
            return (
              <g key={s.key} className={s.textClassName}>
                <motion.path
                  d={`${line} L${width} ${AREA_H} L0 ${AREA_H} Z`}
                  fill={`url(#${id}-${s.key})`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + si * 0.15 }}
                />
                <motion.path
                  key={line}
                  d={line}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: si * 0.15, ease: "easeOut" }}
                />
              </g>
            )
          })}
          {hovered !== null && (
            <line x1={toX(hovered)} x2={toX(hovered)} y1={0} y2={AREA_H} vectorEffect="non-scaling-stroke" className="stroke-muted-foreground" strokeDasharray="3 3" />
          )}
        </svg>
        {hovered !== null &&
          series.map((s) => (
            <span
              key={s.key}
              aria-hidden
              className={cn("pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-current", s.textClassName)}
              style={{ left: toX(hovered), top: toY(s.values[hovered]) }}
            />
          ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
        {labels.map((label, i) => (
          <span key={i} className="w-0 flex-1 text-center first:text-left last:text-right">
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
