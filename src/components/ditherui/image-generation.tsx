import * as React from "react"
import { motion } from "framer-motion"
import { CheckIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { getBayerThreshold } from "@/lib/dither"
import { MotionButton } from "@/components/ditherui/motion-button"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

const Phase = {
  Generating: "generating",
  Done: "done",
} as const
type Phase = (typeof Phase)[keyof typeof Phase]

const GENERATE_MS = 6000
const TICK_MS = 80

// A step is active once progress passes `at` (percent).
const STEPS = [
  { at: 0, label: "Compose" },
  { at: 25, label: "Render" },
  { at: 60, label: "Refine" },
  { at: 88, label: "Upscale" },
] as const

const DITHER_CELL_PX = 3

/** Pure: covers the frame in dither pixels; `coverage` 1→0 uncovers it, left edge first. */
function drawCover(ctx: CanvasRenderingContext2D, cols: number, rows: number, coverage: number) {
  ctx.clearRect(0, 0, cols, rows)
  ctx.fillStyle = getComputedStyle(ctx.canvas).color
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const level = 1.3 * coverage - 0.3 * (1 - x / cols)
      if (getBayerThreshold(x, y) < level) ctx.fillRect(x, y, 1, 1)
    }
  }
}

// Golden-hour sky with a low sun, and a cliff rising from the lower left.
const SceneClassName =
  "bg-[radial-gradient(circle_at_68%_62%,_oklch(0.95_0.12_90)_0%,_oklch(0.85_0.15_70)_8%,_transparent_38%),linear-gradient(to_bottom,_oklch(0.55_0.1_265),_oklch(0.72_0.14_40)_55%,_oklch(0.85_0.13_75)_70%)]"
const CliffClassName =
  "bg-[linear-gradient(to_bottom,_oklch(0.3_0.04_40),_oklch(0.16_0.03_30))] [clip-path:polygon(0_38%,18%_34%,36%_46%,48%_62%,60%_100%,0_100%)]"
const SeaClassName = "bg-[linear-gradient(to_bottom,_oklch(0.6_0.1_50),_oklch(0.28_0.06_250))]"

function getActiveStep(progress: number) {
  return STEPS.reduce((active, step, i) => (progress >= step.at ? i : active), 0)
}

export type ImageGenerationProps = React.ComponentProps<"div"> & {
  prompt?: string
  /** Shown in the footer badge, e.g. "1024 × 1024" */
  size?: string
}

function ImageGeneration({
  prompt = "a lone lighthouse on a cliff at golden hour",
  size = "1024 × 1024",
  className,
  ...props
}: ImageGenerationProps) {
  const [phase, setPhase] = React.useState<Phase>(Phase.Generating)
  const [progress, setProgress] = React.useState(0)
  const [runId, setRunId] = React.useState(0)
  const coverRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + (TICK_MS / GENERATE_MS) * 100)
        if (next >= 100) {
          window.clearInterval(id)
          setPhase(Phase.Done)
        }
        return next
      })
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [runId])

  React.useEffect(() => {
    const canvas = coverRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    canvas.width = Math.ceil(canvas.clientWidth / DITHER_CELL_PX)
    canvas.height = Math.ceil(canvas.clientHeight / DITHER_CELL_PX)
    drawCover(ctx, canvas.width, canvas.height, 1 - progress / 100)
  }, [progress])

  function handleReplay() {
    setProgress(0)
    setPhase(Phase.Generating)
    setRunId((prev) => prev + 1)
  }

  const isDone = phase === Phase.Done
  const activeStep = isDone ? STEPS.length : getActiveStep(progress)

  return (
    <div
      data-slot="image-generation"
      className={cn("w-full max-w-md space-y-3 rounded-2xl border bg-card p-3 text-card-foreground shadow-sm", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          {STEPS.map((step, i) => {
            const isActive = i === activeStep
            const isComplete = i < activeStep
            return (
              <span
                key={step.label}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  isActive ? "text-foreground" : isComplete ? "text-foreground/70" : "text-muted-foreground/60"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`image-generation-step-${runId}`}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    className="absolute inset-0 -z-0 rounded-full bg-muted"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  {isComplete && <CheckIcon className="size-3" />}
                  {isActive ? <TextShimmer duration={1800}>{step.label}</TextShimmer> : step.label}
                </span>
              </span>
            )
          })}
        </div>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {isDone ? "100%" : `${Math.round(progress)}%`}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
        <motion.div
          key={runId}
          initial={{ scale: 1.06 }}
          animate={{ scale: isDone ? 1 : 1.06 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn("absolute inset-0", SceneClassName)}
        >
          <div className={cn("absolute inset-x-0 bottom-0 h-[30%]", SeaClassName)} />
          <div className={cn("absolute inset-x-0 bottom-0 h-[62%]", CliffClassName)} />
          <div className="absolute bottom-[50%] left-[17%] h-[26%] w-[6%] bg-[oklch(0.95_0.02_60)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
          <div className="absolute bottom-[75%] left-[18.5%] size-[3%] rounded-full bg-[oklch(0.95_0.15_95)] shadow-[0_0_24px_8px_oklch(0.9_0.15_90)]" />
        </motion.div>

        {/* Ordered-dither cover: pixels switch off against a Bayer threshold as progress rises. */}
        <canvas
          ref={coverRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full text-muted [image-rendering:pixelated]"
        />

        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground/10">
          <motion.div
            className="h-full origin-left bg-foreground"
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 truncate text-sm text-muted-foreground">&ldquo;{prompt}&rdquo;</p>
        <span className="shrink-0 rounded-md border px-2 py-1 font-mono text-xs text-muted-foreground">{size}</span>
        <MotionButton size="sm" variant="outline" onClick={handleReplay}>
          <RotateCcwIcon /> Replay
        </MotionButton>
      </div>
    </div>
  )
}

export { ImageGeneration }
