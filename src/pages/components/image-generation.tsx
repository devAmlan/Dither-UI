import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { ImageGeneration } from "@/components/image-generation"

const imageGenerationCode = `import * as React from "react"
import { motion } from "framer-motion"
import { CheckIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/motion-button"
import { TextShimmer } from "@/components/text-shimmer"

const Phase = {
  Generating: "generating",
  Done: "done",
} as const
type Phase = (typeof Phase)[keyof typeof Phase]

const GENERATE_MS = 6000
const TICK_MS = 80

// A step is active once progress passes \`at\` (percent).
const STEPS = [
  { at: 0, label: "Compose" },
  { at: 25, label: "Render" },
  { at: 60, label: "Refine" },
  { at: 88, label: "Upscale" },
] as const

const COLS = 16
const ROWS = 10
const TILE_COUNT = COLS * ROWS
// 17 is coprime with 160, so this visits every tile once in a scattered order.
const TILE_ORDER = Array.from({ length: TILE_COUNT }, (_, i) => (i * 17) % TILE_COUNT)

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
                    layoutId={\`image-generation-step-\${runId}\`}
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
          {isDone ? "100%" : \`\${Math.round(progress)}%\`}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
        <motion.div
          key={runId}
          initial={{ filter: "blur(10px)", scale: 1.06 }}
          animate={isDone ? { filter: "blur(0px)", scale: 1 } : { filter: "blur(10px)", scale: 1.06 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn("absolute inset-0", SceneClassName)}
        >
          <div className={cn("absolute inset-x-0 bottom-0 h-[30%]", SeaClassName)} />
          <div className={cn("absolute inset-x-0 bottom-0 h-[62%]", CliffClassName)} />
          <div className="absolute bottom-[50%] left-[17%] h-[26%] w-[6%] bg-[oklch(0.95_0.02_60)] [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
          <div className="absolute bottom-[75%] left-[18.5%] size-[3%] rounded-full bg-[oklch(0.95_0.15_95)] shadow-[0_0_24px_8px_oklch(0.9_0.15_90)]" />
        </motion.div>

        {/* Tiles peel away in a scattered order as progress passes each threshold. */}
        <div
          className="pointer-events-none absolute inset-0 grid gap-px bg-border/40"
          style={{ gridTemplateColumns: \`repeat(\${COLS}, 1fr)\`, gridTemplateRows: \`repeat(\${ROWS}, 1fr)\` }}
        >
          {TILE_ORDER.map((order, tile) => {
            const cleared = isDone || progress >= ((order + 1) / TILE_COUNT) * 100
            return (
              <span
                key={tile}
                className={cn(
                  "bg-muted transition-[opacity,transform] duration-500 ease-out",
                  cleared ? "scale-75 opacity-0" : "opacity-100"
                )}
              />
            )
          })}
        </div>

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

export { ImageGeneration }`

const imageGenerationUsageCode = `import { ImageGeneration } from "@/components/image-generation"

export function Example() {
  return <ImageGeneration prompt="a lone lighthouse on a cliff at golden hour" size="1024 × 1024" />
}`

const imageGenerationProps = [
  { name: "prompt", type: "string", default: '"a lone lighthouse on a cliff at golden hour"' },
  { name: "size", type: "string", default: '"1024 × 1024"' },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function ImageGenerationPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Image Generation</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Image Generation"
        description="A generation card laid out like a render job. A step bar (Compose, Render, Refine, Upscale) carries a sliding highlight with a shimmering active label and checkmarks on finished steps, next to a live percentage. Below, a wide canvas is covered by a mosaic of tiles (a fine 16×10 mosaic) that peel away in a scattered order as progress climbs, uncovering a softly blurred scene that snaps into focus when the job completes. A hairline progress bar runs along the bottom edge; the footer holds the prompt, output size and a Replay button."
        component="image-generation"
        code={imageGenerationCode}
        filename="components/image-generation.tsx"
        usageCode={imageGenerationUsageCode}
        props={imageGenerationProps}
        renderPreview={() => <ImageGeneration />}
      />
    </div>
  )
}
