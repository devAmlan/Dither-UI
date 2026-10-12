import * as React from "react"
import { useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { getBayerThreshold } from "@/lib/dither"

const CELL_PX = 5
const RADIUS_CELLS = 16
const PEAK_LEVEL = 0.95
const FOLLOW = 0.28 // how much of the gap to the pointer closes each frame
const FADE_IN = 0.18
const FADE_OUT = 0.1
const IDLE_STRENGTH = 0.01

/** Pure: dither level (0-1) of the cell at (col, row) for a spot centred on (cx, cy): densest at the centre, thinning to nothing at the edge of a square, not a circle. */
function getSpotLevel(col: number, row: number, cx: number, cy: number, strength: number) {
  const falloff = Math.max(0, 1 - Math.max(Math.abs(col - cx), Math.abs(row - cy)) / RADIUS_CELLS)
  return falloff ** 1.4 * PEAK_LEVEL * strength
}

/** A small square dither spot that glides under the pointer while it is over the parent, and fades out when it leaves. Colored by the text color; draws nothing while idle. */
export function DitherSpotlight({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return

    const target = { x: 0, y: 0 }
    const spot = { x: 0, y: 0 }
    let wanted = 0
    let strength = 0
    let frame = 0

    const resize = () => {
      canvas.width = Math.ceil(parent.clientWidth / CELL_PX)
      canvas.height = Math.ceil(parent.clientHeight / CELL_PX)
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      const x0 = Math.max(0, Math.floor(spot.x - RADIUS_CELLS))
      const x1 = Math.min(canvas.width, Math.ceil(spot.x + RADIUS_CELLS))
      const y0 = Math.max(0, Math.floor(spot.y - RADIUS_CELLS))
      const y1 = Math.min(canvas.height, Math.ceil(spot.y + RADIUS_CELLS))
      for (let row = y0; row < y1; row += 1) {
        for (let col = x0; col < x1; col += 1) {
          if (getBayerThreshold(col, row) < getSpotLevel(col, row, spot.x, spot.y, strength)) ctx.fillRect(col, row, 1, 1)
        }
      }
    }
    const tick = () => {
      strength += (wanted - strength) * (wanted === 1 ? FADE_IN : FADE_OUT)
      spot.x += (target.x - spot.x) * FOLLOW
      spot.y += (target.y - spot.y) * FOLLOW
      draw()
      if (wanted === 1 || strength > IDLE_STRENGTH) frame = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    const aim = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      target.x = (event.clientX - rect.left) / CELL_PX
      target.y = (event.clientY - rect.top) / CELL_PX
    }
    const enter = (event: PointerEvent) => {
      aim(event)
      if (wanted === 0 && strength <= IDLE_STRENGTH) {
        spot.x = target.x
        spot.y = target.y
      }
      wanted = 1
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(tick)
    }
    const leave = () => {
      wanted = 0
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    if (!reduceMotion) {
      parent.addEventListener("pointerenter", enter)
      parent.addEventListener("pointermove", aim)
      parent.addEventListener("pointerleave", leave)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointerenter", enter)
      parent.removeEventListener("pointermove", aim)
      parent.removeEventListener("pointerleave", leave)
    }
  }, [reduceMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]", className)}
    />
  )
}
