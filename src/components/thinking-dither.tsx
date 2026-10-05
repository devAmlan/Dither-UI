import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { drawDitherOrb } from "@/lib/dither"

const CELL_PX = 2
const ORB_CELLS = 14
const PHRASE_MS = 2200
const DEFAULT_PHRASES = ["Reading your question", "Weighing the options", "Drafting an answer"]

/** The breathing dithered orb on its own, 28px by default. Tint it with a `text-*` class. */
export function DitherOrb({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return
    if (reduceMotion) {
      drawDitherOrb(ctx, ORB_CELLS, 0)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      drawDitherOrb(ctx, ORB_CELLS, (now - start) / 1000)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  return (
    <canvas
      ref={canvasRef}
      width={ORB_CELLS}
      height={ORB_CELLS}
      aria-hidden
      style={{ width: ORB_CELLS * CELL_PX, height: ORB_CELLS * CELL_PX }}
      className={cn("shrink-0 text-violet-500 [image-rendering:pixelated]", className)}
    />
  )
}

export type ThinkingDitherProps = React.ComponentProps<"div"> & {
  /** Status lines that cycle while thinking. */
  phrases?: string[]
}

function ThinkingDither({ className, phrases = DEFAULT_PHRASES, ...props }: ThinkingDitherProps) {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    if (phrases.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), PHRASE_MS)
    return () => clearInterval(id)
  }, [phrases.length])

  return (
    <div data-slot="thinking-dither" role="status" className={cn("flex items-center gap-2", className)} {...props}>
      <DitherOrb />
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

export { ThinkingDither }
