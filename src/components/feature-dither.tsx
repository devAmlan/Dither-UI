import * as React from "react"
import { animate, motion, useReducedMotion, type AnimationPlaybackControls } from "framer-motion"
import { ArrowRightIcon, BrainIcon, QuoteIcon, ZapIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { drawDitherSpot } from "@/lib/dither"

const Tone = { Emerald: "emerald", Amber: "amber", Sky: "sky" } as const
type Tone = (typeof Tone)[keyof typeof Tone]

// Full class names so Tailwind can see them.
const TONE_CHIP: Record<Tone, string> = {
  emerald: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  sky: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
}

const TONE_LINK: Record<Tone, string> = {
  emerald: "text-emerald-600 dark:text-emerald-400",
  amber: "text-amber-600 dark:text-amber-400",
  sky: "text-sky-600 dark:text-sky-400",
}

const TONE_TEXT: Record<Tone, string> = {
  emerald: "text-emerald-500",
  amber: "text-amber-500",
  sky: "text-sky-500",
}

const CELL_PX = 4
const MAX_DENSITY = 0.6
const SPOT_RADIUS = 0.45 // of the card width

const FEATURES = [
  { id: "reason", title: "Reasoning you can read", description: "Every answer comes with the steps behind it, so you can follow the logic instead of taking it on faith.", tone: Tone.Emerald, icon: BrainIcon },
  { id: "cite", title: "Citations on every claim", description: "Facts link back to their source the moment they appear. Click through, check it, move on.", tone: Tone.Amber, icon: QuoteIcon },
  { id: "flow", title: "Fast enough to stay in flow", description: "First words land in under a second, so a good idea never has to wait for the tool.", tone: Tone.Sky, icon: ZapIcon },
]

const gridVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }

const cardVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 140, damping: 22 },
  },
}

type Feature = (typeof FEATURES)[number]

/** A card with a dithered spotlight that grows under the pointer, follows it, and shrinks away on leave. */
function FeatureCard({ feature }: { feature: Feature }) {
  const { title, description, tone, icon: Icon } = feature
  const index = String(FEATURES.indexOf(feature) + 1).padStart(2, "0")
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const grow = React.useRef(0)
  const pointer = React.useRef({ x: 0, y: 0 })
  const controls = React.useRef<AnimationPlaybackControls>(undefined)

  function paint() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    drawDitherSpot(ctx, canvas.width, canvas.height, pointer.current.x, pointer.current.y, canvas.width * SPOT_RADIUS * grow.current, MAX_DENSITY)
  }

  function track(event: React.PointerEvent<HTMLElement>) {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    pointer.current = { x: (event.clientX - rect.left) / CELL_PX, y: (event.clientY - rect.top) / CELL_PX }
  }

  function setSpot(event: React.PointerEvent<HTMLElement>, target: number) {
    const canvas = canvasRef.current
    if (!canvas || reduceMotion) return
    const rect = canvas.getBoundingClientRect()
    canvas.width = Math.ceil(rect.width / CELL_PX)
    canvas.height = Math.ceil(rect.height / CELL_PX)
    track(event)
    controls.current?.stop()
    controls.current = animate(grow.current, target, {
      type: "spring",
      stiffness: 160,
      damping: 20,
      onUpdate: (value) => {
        grow.current = Math.max(0, value)
        paint()
      },
    })
  }

  function handleMove(event: React.PointerEvent<HTMLElement>) {
    track(event)
    if (grow.current > 0) paint()
  }

  return (
    <motion.article
      variants={cardVariants}
      onPointerEnter={(event) => setSpot(event, 1)}
      onPointerMove={handleMove}
      onPointerLeave={(event) => setSpot(event, 0)}
      className="group relative flex flex-col gap-4 overflow-hidden bg-card p-6"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 size-full opacity-40 [image-rendering:pixelated]", TONE_TEXT[tone])}
      />
      <div className="relative flex items-start justify-between">
        <span className={cn("flex size-11 items-center justify-center border border-current/20", TONE_CHIP[tone])}>
          <Icon className="size-5" />
        </span>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">{index}</span>
      </div>
      <h3 className="relative text-lg font-semibold tracking-tight">{title}</h3>
      <p className="relative flex-1 text-sm leading-relaxed text-foreground/70">{description}</p>
      <span className={cn("relative flex items-center gap-1.5 border-t pt-4 text-sm font-medium", TONE_LINK[tone])}>
        Learn more
        <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </motion.article>
  )
}

export type FeatureDitherProps = React.ComponentProps<"section">

function FeatureDither({ className, ...props }: FeatureDitherProps) {
  return (
    <section data-slot="feature-dither" className={cn("@container w-full px-6 py-16", className)} {...props}>
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="mx-auto max-w-xl space-y-3 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance @md:text-4xl">Everything you need to think clearly</h2>
          <p className="text-base text-foreground/70">Three things Muse does differently, so the answer is one you can use.</p>
        </div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-px border bg-border @2xl:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export { FeatureDither }
