import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { drawDitherOrb, drawDitherRipple, drawDitherSwirl } from "@/lib/dither"

const CELL_PX = 2
const ORB_CELLS = 14
const PHRASE_MS = 2200
const DEFAULT_PHRASES = ["Reading your question", "Weighing the options", "Drafting an answer"]

const DitherPattern = { Orb: "orb", Swirl: "swirl", Ripple: "ripple" } as const
export type DitherPattern = (typeof DitherPattern)[keyof typeof DitherPattern]

const DitherColor = { Violet: "violet", Emerald: "emerald", Sky: "sky", Amber: "amber", Rose: "rose" } as const
export type DitherColor = (typeof DitherColor)[keyof typeof DitherColor]

const DRAWERS: Record<DitherPattern, typeof drawDitherOrb> = {
  orb: drawDitherOrb,
  swirl: drawDitherSwirl,
  ripple: drawDitherRipple,
}

// Full class names so Tailwind can see them.
const COLOR_CLASSES: Record<DitherColor, string> = {
  violet: "text-violet-500",
  emerald: "text-emerald-500",
  sky: "text-sky-500",
  amber: "text-amber-500",
  rose: "text-rose-500",
}

export type DitherOrbProps = {
  /** Dither pattern drawn in the orb. */
  pattern?: DitherPattern
  /** Orb color. */
  color?: DitherColor
  /** Rendered size in px; a multiple of 14 keeps the dither pixels crisp. */
  size?: number
  /** Animation speed multiplier; 2 is twice as fast. */
  speed?: number
  /** Freeze on a still frame. */
  paused?: boolean
  /** Extra classes for the root element. */
  className?: string
}

/** A dithered orb on its own, 28px by default: a breathing orb, a turning swirl, or travelling ripples. */
export function DitherOrb({ pattern = DitherPattern.Orb, color = DitherColor.Violet, size = ORB_CELLS * CELL_PX, speed = 1, paused = false, className }: DitherOrbProps) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return
    const draw = DRAWERS[pattern]
    if (reduceMotion || paused) {
      draw(ctx, ORB_CELLS, 0)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      draw(ctx, ORB_CELLS, ((now - start) / 1000) * speed)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion, paused, pattern, speed])

  return (
    <canvas
      ref={canvasRef}
      width={ORB_CELLS}
      height={ORB_CELLS}
      aria-hidden
      style={{ width: size, height: size }}
      className={cn("shrink-0 [image-rendering:pixelated]", COLOR_CLASSES[color], className)}
    />
  )
}

export type DitherLoaderProps = React.ComponentProps<"div"> & {
  /** Status lines that cycle while thinking. */
  phrases?: string[]
  /** Dither pattern drawn in the orb. */
  pattern?: DitherPattern
  /** Orb color. */
  color?: DitherColor
  /** Milliseconds each phrase stays before the next. */
  interval?: number
  /** Orb animation speed multiplier. */
  speed?: number
  /** Freeze the orb and the phrase rotation. */
  paused?: boolean
}

function DitherLoader({ className, phrases = DEFAULT_PHRASES, pattern, color, interval = PHRASE_MS, speed, paused, ...props }: DitherLoaderProps) {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (phrases.length < 2 || paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), interval)
    return () => clearInterval(id)
  }, [phrases.length, interval, paused])

  return (
    <div data-slot="dither-loader" role="status" className={cn("flex items-center gap-2", className)} {...props}>
      <DitherOrb pattern={pattern} color={color} speed={speed} paused={paused} />
      <div className="relative h-5 min-w-44 overflow-hidden text-sm text-muted-foreground">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="absolute inset-0 flex items-center gap-0.5"
          >
            {phrases[index]}
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: dot * 0.2 }}
              >
                .
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}

export { DitherLoader }
