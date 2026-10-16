import * as React from "react"
import { motion } from "motion/react"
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

const EDGE_BAND = 0.22
const NOISE_MIX = 0.35

/** Deterministic per-pixel noise in [0, 1) (integer hash), so the grain is stable between frames. */
function getPixelNoise(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/**
 * Pure: covers the frame in dither pixels; `coverage` 1→0 uncovers it along a wavy diagonal front.
 * Bayer gives the ordered structure, hash noise breaks up the grid, and pixels near the front
 * are drawn in `edgeColor` so the reveal reads as a glowing leading edge.
 */
function drawCover(
  ctx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  coverage: number,
  coverColor: string,
  edgeColor: string
) {
  ctx.clearRect(0, 0, cols, rows)
  for (let y = 0; y < rows; y += 1) {
    const wave = 0.05 * Math.sin((y / rows) * 7)
    for (let x = 0; x < cols; x += 1) {
      const pos = 0.75 * (x / cols) + 0.25 * (y / rows) + wave
      const level = 1.5 * coverage - 0.5 * (1 - pos)
      const threshold = (1 - NOISE_MIX) * getBayerThreshold(x, y) + NOISE_MIX * getPixelNoise(x, y)
      if (threshold >= level) continue
      ctx.fillStyle = level - threshold < EDGE_BAND ? edgeColor : coverColor
      ctx.fillRect(x, y, 1, 1)
    }
  }
}

// Night sky with a full moon and three layered mountain ridges.
const SceneClassName =
  "bg-[radial-gradient(circle_at_70%_28%,_oklch(0.97_0.03_95)_0%,_oklch(0.9_0.05_95)_6%,_oklch(0.6_0.1_280/0.35)_16%,_transparent_40%),linear-gradient(to_bottom,_oklch(0.2_0.07_275),_oklch(0.38_0.12_295)_60%,_oklch(0.55_0.13_340))]"
const RidgeFarClassName =
  "bg-[linear-gradient(to_bottom,_oklch(0.42_0.09_300),_oklch(0.3_0.07_290))] [clip-path:polygon(0_55%,14%_38%,28%_52%,44%_30%,60%_50%,76%_36%,100%_56%,100%_100%,0_100%)]"
const RidgeMidClassName =
  "bg-[linear-gradient(to_bottom,_oklch(0.3_0.07_290),_oklch(0.2_0.05_280))] [clip-path:polygon(0_62%,18%_46%,34%_60%,52%_40%,70%_58%,86%_44%,100%_60%,100%_100%,0_100%)]"
const RidgeNearClassName =
  "bg-[linear-gradient(to_bottom,_oklch(0.18_0.04_275),_oklch(0.1_0.03_270))] [clip-path:polygon(0_72%,22%_58%,40%_70%,62%_54%,82%_68%,100%_60%,100%_100%,0_100%)]"

function getActiveStep(progress: number) {
  return STEPS.reduce((active, step, i) => (progress >= step.at ? i : active), 0)
}

export type ImageGenerationProps = React.ComponentProps<"div"> & {
  /** The prompt shown in the header and caption. */
  prompt?: string
  /** Shown in the footer badge, e.g. "1024 × 1024" */
  size?: string
  /** Milliseconds the generation takes. */
  duration?: number
}

function ImageGeneration({
  prompt = "a misty mountain range under a full moon",
  size = "1024 × 1024",
  duration = GENERATE_MS,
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
        const next = Math.min(100, prev + (TICK_MS / duration) * 100)
        if (next >= 100) {
          window.clearInterval(id)
          setPhase(Phase.Done)
        }
        return next
      })
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [runId, duration])

  React.useEffect(() => {
    const canvas = coverRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    canvas.width = Math.ceil(canvas.clientWidth / DITHER_CELL_PX)
    canvas.height = Math.ceil(canvas.clientHeight / DITHER_CELL_PX)
    const style = getComputedStyle(canvas)
    drawCover(ctx, canvas.width, canvas.height, 1 - progress / 100, style.color, style.getPropertyValue("--dither-edge"))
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
      className={cn("@container w-full max-w-md space-y-3 rounded-2xl border bg-card p-3 text-card-foreground shadow-sm", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-x-3 gap-y-1">
        <div className="flex flex-wrap items-center gap-0.5 @sm:gap-1">
          {STEPS.map((step, i) => {
            const isActive = i === activeStep
            const isComplete = i < activeStep
            return (
              <span
                key={step.label}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-2 py-1 text-xs @sm:px-3 font-medium transition-colors",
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
          <div className={cn("absolute inset-x-0 bottom-0 h-[70%]", RidgeFarClassName)} />
          <div className={cn("absolute inset-x-0 bottom-0 h-[55%]", RidgeMidClassName)} />
          <div className={cn("absolute inset-x-0 bottom-0 h-[40%]", RidgeNearClassName)} />
        </motion.div>

        {/* Ordered-dither cover: pixels switch off against a Bayer threshold as progress rises. */}
        <canvas
          ref={coverRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full text-muted [--dither-edge:var(--color-foreground)] [image-rendering:pixelated]"
        />

        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground/10">
          <motion.div
            className="h-full origin-left bg-foreground"
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="min-w-0 basis-full truncate @sm:basis-0 @sm:flex-1 text-sm text-muted-foreground">&ldquo;{prompt}&rdquo;</p>
        <span className="mr-auto shrink-0 rounded-md border px-2 py-1 font-mono text-xs text-muted-foreground @sm:mr-0">{size}</span>
        <MotionButton size="sm" variant="outline" onClick={handleReplay}>
          <RotateCcwIcon /> Replay
        </MotionButton>
      </div>
    </div>
  )
}

export { ImageGeneration }
