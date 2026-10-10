import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RefreshCwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ditherui/motion-skeleton"
import { BasicBarChart, type BasicBarDatum } from "@/components/ditherui/basic-bar-chart"
import { ChartStoryCard } from "@/components/ditherui/chart-story-card"

// Relative bar heights, repeated for as many bars as asked for; uneven on purpose so it reads as a chart, not a grid.
const BAR_HEIGHTS = [45, 80, 60, 90, 52, 100]
const LABEL_ROW = "h-7"
const RISE_STAGGER_S = 0.07
const LOAD_MS = 2000

type BarChartSkeletonOwnProps = {
  /** How many skeleton bars to draw. */
  bars?: number
  /** Extra classes for the root element. */
  className?: string
}

export type BarChartSkeletonProps = BarChartSkeletonOwnProps & Omit<React.ComponentProps<"div">, keyof BarChartSkeletonOwnProps>

/** The placeholder for a bar chart: bars rise in one after another and shimmer, with label stubs underneath. Same height as the real chart so nothing jumps when data arrives. */
export function BarChartSkeleton({ bars = BAR_HEIGHTS.length, className, ...props }: BarChartSkeletonProps) {
  const heights = Array.from({ length: bars }, (_, i) => BAR_HEIGHTS[i % BAR_HEIGHTS.length])

  return (
    <div data-slot="bar-chart-skeleton" {...props} role="status" aria-label="Loading chart" className={cn("flex h-64 w-full flex-col", className)}>
      <div className="flex flex-1 items-end gap-3 px-1 pb-2">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * RISE_STAGGER_S }}
            style={{ height: `${h}%`, transformOrigin: "bottom" }}
            className="flex-1"
          >
            <Skeleton className="size-full rounded-t-md rounded-b-none" />
          </motion.div>
        ))}
      </div>
      <div className={cn("flex items-center gap-3 px-1", LABEL_ROW)}>
        {heights.map((_, i) => (
          <div key={i} className="flex flex-1 justify-center">
            <Skeleton className="h-3 w-6" />
          </div>
        ))}
      </div>
    </div>
  )
}

const Phase = { Loading: "loading", Ready: "ready" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

/** A chart card that shows skeleton placeholders for its heading and bars, then crossfades to the real chart once the data has "loaded". Reload replays it. */
export type LoadingBarChartCardProps = { data: BasicBarDatum[] } & Omit<React.ComponentProps<"div">, "data">

export function LoadingBarChartCard({ data, className, ...props }: LoadingBarChartCardProps) {
  const [phase, setPhase] = React.useState<Phase>(Phase.Loading)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    const id = setTimeout(() => setPhase(Phase.Ready), LOAD_MS)
    return () => clearTimeout(id)
  }, [run])

  function handleReload() {
    setPhase(Phase.Loading)
    setRun((r) => r + 1)
  }

  return (
    <div data-slot="loading-bar-chart-card" {...props} className={cn("w-full overflow-hidden rounded-2xl border bg-card text-card-foreground", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {phase === Phase.Loading ? (
          <motion.div key="loading" exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="space-y-6 p-5">
            <div className="space-y-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
            <BarChartSkeleton />
          </motion.div>
        ) : (
          <motion.div
            key="ready"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            <ChartStoryCard title="Site Visitors" description="Unique visitors per month" change={12} className="rounded-none border-0">
              <BasicBarChart data={data} seriesLabel="Visitors" />
            </ChartStoryCard>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex justify-end border-t p-3">
        <Button size="sm" variant="outline" disabled={phase === Phase.Loading} onClick={handleReload}>
          <RefreshCwIcon className={cn(phase === Phase.Loading && "animate-spin")} />
          Reload
        </Button>
      </div>
    </div>
  )
}
