import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { drawDitherGlobe } from "@/lib/dither"

const ORB_CELLS = 40
const DEFAULT_SIZE = 160
const SMOOTHING = 0.025
const IDLE_LEVEL = 0.04
const THINKING_LEVEL = 0.3

const VoiceState = { Idle: "idle", Listening: "listening", Thinking: "thinking", Speaking: "speaking" } as const
export type VoiceState = (typeof VoiceState)[keyof typeof VoiceState]

const VoiceColor = { Indigo: "indigo", Violet: "violet", Emerald: "emerald", Sky: "sky", Amber: "amber", Rose: "rose" } as const
export type VoiceColor = (typeof VoiceColor)[keyof typeof VoiceColor]

// Full class names so Tailwind can see them.
const COLOR_CLASSES: Record<VoiceColor, string> = {
  indigo: "text-indigo-500",
  violet: "text-violet-500",
  emerald: "text-emerald-500",
  sky: "text-sky-500",
  amber: "text-amber-500",
  rose: "text-rose-500",
}

const DEFAULT_LABELS: Record<VoiceState, string> = {
  idle: "Tap to talk",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
}

export type DitherVoiceOrbProps = Omit<React.ComponentProps<"button">, "color"> & {
  /** What the assistant is doing; drives the orb's motion and the label. */
  state?: VoiceState
  /** Live voice level from 0 to 1, used while listening or speaking. */
  level?: number
  /** Orb color. */
  color?: VoiceColor
  /** Rendered size in px; a multiple of 40 keeps the dither pixels crisp. */
  size?: number
  /** Text under the orb per state; pass `null` to hide the label. */
  labels?: Record<VoiceState, string> | null
}

function getTargetLevel(state: VoiceState, level: number) {
  if (state === VoiceState.Idle) return IDLE_LEVEL
  if (state === VoiceState.Thinking) return THINKING_LEVEL
  return Math.min(1, Math.max(0, level))
}

/** A tappable dithered globe that swells and shrinks smoothly with the voice level. */
function DitherVoiceOrb({
  state = VoiceState.Idle,
  level = 0,
  color = VoiceColor.Indigo,
  size = DEFAULT_SIZE,
  labels = DEFAULT_LABELS,
  className,
  ...props
}: DitherVoiceOrbProps) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const targetRef = React.useRef(IDLE_LEVEL)

  React.useEffect(() => {
    targetRef.current = getTargetLevel(state, level)
  }, [state, level])

  React.useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return
    if (reduceMotion) {
      drawDitherGlobe(ctx, ORB_CELLS, 0, targetRef.current)
      return
    }
    const start = performance.now()
    let shown = targetRef.current
    let frame = 0
    const tick = (now: number) => {
      shown += (targetRef.current - shown) * SMOOTHING
      drawDitherGlobe(ctx, ORB_CELLS, (now - start) / 1000, shown)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  return (
    <button
      type="button"
      data-slot="dither-voice-orb"
      data-state={state}
      aria-label={labels?.[state] ?? DEFAULT_LABELS[state]}
      className={cn("group inline-flex flex-col items-center gap-3 rounded-2xl p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
      {...props}
    >
      <motion.span
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="flex"
      >
        <canvas
          ref={canvasRef}
          width={ORB_CELLS}
          height={ORB_CELLS}
          aria-hidden
          style={{ width: size, height: size }}
          className={cn("[image-rendering:pixelated]", COLOR_CLASSES[color])}
        />
      </motion.span>
      {labels && (
        <span className="relative h-5 min-w-24 overflow-hidden text-sm text-muted-foreground">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {labels[state]}
            </motion.span>
          </AnimatePresence>
        </span>
      )}
    </button>
  )
}

export { DitherVoiceOrb }
