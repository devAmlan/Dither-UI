import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RotateCcwIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { DitherBarChart, type DitherBarDatum } from "@/components/ditherui/dither-bar-chart"
import { DitherLoader } from "@/components/ditherui/dither-loader"
import { MotionButton } from "@/components/ditherui/motion-button"

const Phase = { Generating: "generating", Ready: "ready" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

const GENERATE_MS = 1800
const GENERATING_PHRASES = ["Querying the data", "Picking a chart type", "Writing the takeaway"]

export type AiChartRange = {
  key: string
  label: string
  data: DitherBarDatum[]
  /** The one-line takeaway the "agent" writes under the chart. */
  insight: string
}

const DEFAULT_RANGES: AiChartRange[] = [
  {
    key: "week",
    label: "Week",
    data: [
      { label: "Mon", value: 120 },
      { label: "Tue", value: 168 },
      { label: "Wed", value: 142 },
      { label: "Thu", value: 215 },
      { label: "Fri", value: 189 },
      { label: "Sat", value: 96 },
      { label: "Sun", value: 74 },
    ],
    insight: "Signups peak on Thursday, up 51% on Monday, and drop sharply over the weekend.",
  },
  {
    key: "month",
    label: "Month",
    data: [
      { label: "W1", value: 640 },
      { label: "W2", value: 720 },
      { label: "W3", value: 910 },
      { label: "W4", value: 860 },
    ],
    insight: "Week 3 was the strongest at 910 signups; growth has levelled off since.",
  },
  {
    key: "quarter",
    label: "Quarter",
    data: [
      { label: "Jul", value: 2400 },
      { label: "Aug", value: 2950 },
      { label: "Sep", value: 3130 },
    ],
    insight: "Each month beat the last, with September up 30% on July.",
  },
]

export type AiChartCardProps = React.ComponentProps<"div"> & {
  /** The request shown as the user's message. */
  prompt?: string
  /** Selectable ranges, each with its own data and insight. */
  ranges?: AiChartRange[]
  /** Controlled range key. */
  range?: string
  /** Initial range key when uncontrolled. Defaults to the first range. */
  defaultRange?: string
  /** Called with the new range key. */
  onRangeChange?: (key: string) => void
}

function AiChartCard({
  prompt = "Show me signups over time",
  ranges = DEFAULT_RANGES,
  range: rangeProp,
  defaultRange,
  onRangeChange,
  className,
  ...props
}: AiChartCardProps) {
  const [rangeKey, setRangeKey] = useControllableState<string | undefined>({
    value: rangeProp,
    defaultValue: defaultRange ?? ranges[0]?.key,
    onChange: (key) => {
      if (key !== undefined) onRangeChange?.(key)
    },
  })
  const [runId, setRunId] = React.useState(0)
  const [phase, setPhase] = React.useState<Phase>(Phase.Generating)
  const range = ranges.find((r) => r.key === rangeKey) ?? ranges[0]

  // Every range change or replay re-runs the "generation"; the handlers flip the phase back to Generating.
  React.useEffect(() => {
    const id = window.setTimeout(() => setPhase(Phase.Ready), GENERATE_MS)
    return () => window.clearTimeout(id)
  }, [rangeKey, runId])

  function handleSelect(key: string) {
    setPhase(Phase.Generating)
    setRangeKey(key)
  }

  function handleRegenerate() {
    setPhase(Phase.Generating)
    setRunId((prev) => prev + 1)
  }

  if (!range) return null

  return (
    <div
      data-slot="ai-chart-card"
      className={cn("w-full max-w-lg space-y-4 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm">
          <SparklesIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate">{prompt}</span>
        </div>
        <div className="flex shrink-0 items-center gap-0.5 rounded-full border p-0.5">
          {ranges.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => handleSelect(r.key)}
              className={cn(
                "relative rounded-full px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.96]",
                r.key === range.key ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r.key === range.key && (
                <motion.span
                  layoutId="ai-chart-card-range"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  className="absolute inset-0 rounded-full bg-muted"
                />
              )}
              <span className="relative">{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-64">
        <AnimatePresence mode="wait" initial={false}>
          {phase === Phase.Generating ? (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex h-64 items-center justify-center"
            >
              <DitherLoader phrases={GENERATING_PHRASES} pattern="ripple" color="violet" />
            </motion.div>
          ) : (
            <motion.div
              key={`${range.key}-${runId}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="space-y-3"
            >
              <DitherBarChart data={range.data} seriesLabel="Signups" />
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="text-sm text-muted-foreground"
              >
                {range.insight}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Generated by AI · check the numbers</span>
        <MotionButton size="sm" variant="outline" onClick={handleRegenerate}>
          <RotateCcwIcon /> Regenerate
        </MotionButton>
      </div>
    </div>
  )
}

export { AiChartCard }
