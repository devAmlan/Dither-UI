import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"

const PARTICLE_COUNT = 10
const DISTANCE_PX = 44
const LIFETIME_MS = 650

type Burst = {
  id: number
  x: number
  y: number
  /** One random 0–1 jitter per particle, drawn once at click time. */
  jitter: number[]
}

/** Pure: where particle `index` of a burst lands, relative to the click point. */
function getParticleOffset(index: number, jitter: number, count: number, distancePx: number) {
  const angle = (index / count) * Math.PI * 2 + jitter * 0.6
  const distance = distancePx * (0.6 + jitter * 0.8)
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance }
}

export type PixelBurstProps = React.ComponentProps<"div"> & {
  /** Particles per burst. */
  count?: number
  /** How far particles travel, in px. */
  distance?: number
  /** Milliseconds a burst lasts. */
  duration?: number
  /** Turn the burst off. */
  animated?: boolean
}

/** Wraps anything: each click sprays a ring of square pixels from the pointer. */
function PixelBurst({ count = PARTICLE_COUNT, distance = DISTANCE_PX, duration = LIFETIME_MS, animated = true, className, children, onPointerDown, ...props }: PixelBurstProps) {
  const [bursts, setBursts] = React.useState<Burst[]>([])
  const nextId = React.useRef(0)
  const reduceMotion = useReducedMotion()

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event)
    if (reduceMotion || !animated) return
    const rect = event.currentTarget.getBoundingClientRect()
    const id = nextId.current
    nextId.current += 1
    const burst: Burst = {
      id,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      jitter: Array.from({ length: count }, () => Math.random()),
    }
    setBursts((prev) => [...prev, burst])
    window.setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== id)), duration)
  }

  return (
    <div
      data-slot="pixel-burst"
      className={cn("relative overflow-hidden", className)}
      onPointerDown={handlePointerDown}
      {...props}
    >
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <AnimatePresence>
          {bursts.map((burst) =>
            burst.jitter.map((jitter, i) => {
              const { x, y } = getParticleOffset(i, jitter, count, distance)
              return (
                <motion.span
                  key={`${burst.id}-${i}`}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x, y, opacity: 0, scale: 0.3 }}
                  transition={{ duration: duration / 1000, ease: [0.16, 1, 0.3, 1] }}
                  style={{ left: burst.x, top: burst.y }}
                  className={cn("absolute -ml-0.5 -mt-0.5 size-1.5 bg-foreground", i % 2 === 0 && "bg-primary")}
                />
              )
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export { PixelBurst }
