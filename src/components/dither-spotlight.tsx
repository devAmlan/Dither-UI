import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { getBayerThreshold, getHalftoneAlpha, HalftoneDot } from "@/lib/dither"

const CELL_PX = HalftoneDot.cellPx
const RADIUS_CELLS = 20 // 80px, as before the finer screen
const PEAK_LEVEL = 0.95
const FOLLOW = 0.22 // how much of the gap to the pointer closes each frame; the lag is what stretches the tail
const FADE_IN = 0.18
const FADE_OUT = 0.1
const IDLE_STRENGTH = 0.01
const TRAIL_STEP_CELLS = 0.6 // the head drops a trail point after moving this far
const TRAIL_DECAY = 0.055 // life lost per frame; a point lives about 18 frames
const TRAIL_MAX_POINTS = 28
const TRAIL_PEAK = 0.8 // trail points are a touch lighter than the head
const TRAIL_MIN_RADIUS = 0.3 // share of the radius a trail point keeps as it dies

type TrailPoint = { x: number; y: number; life: number }

/** Pure: dither level (0-1) of the cell at (col, row) for one round blob centred on (cx, cy) with `radius` cells: densest at the centre, thinning to nothing at the rim. */
function getBlobLevel(col: number, row: number, cx: number, cy: number, radius: number, peak: number) {
  const falloff = Math.max(0, 1 - Math.hypot(col - cx, row - cy) / radius)
  return falloff ** 1.4 * peak
}

/** Pure: dither level of a cell for the head at (hx, hy) at `strength`, plus a comet tail: every trail point is a blob that shrinks and lightens as its life runs out, so the head drags a tapering streak behind it. */
function getSpotLevel(col: number, row: number, head: { x: number; y: number }, strength: number, trail: readonly TrailPoint[]) {
  let level = getBlobLevel(col, row, head.x, head.y, RADIUS_CELLS, PEAK_LEVEL * strength)
  for (const point of trail) {
    const radius = RADIUS_CELLS * (TRAIL_MIN_RADIUS + (1 - TRAIL_MIN_RADIUS) * point.life)
    level = Math.max(level, getBlobLevel(col, row, point.x, point.y, radius, TRAIL_PEAK * point.life))
  }
  return level
}

/** A small dither spot of fine square dots, the same screen as the hero backdrop, that glides under the pointer while it is over the parent, drags a fading tail behind it, and fades out when it leaves. Colored by the text color; draws nothing while idle. */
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
    let trail: TrailPoint[] = []
    let lastDrop = { x: 0, y: 0 }
    let wanted = 0
    let strength = 0
    let frame = 0

    const resize = () => {
      // One canvas pixel per CSS pixel: dots are sub-cell, so the screen is drawn at full size.
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      const reach = RADIUS_CELLS
      const xs = [spot.x, ...trail.map((point) => point.x)]
      const ys = [spot.y, ...trail.map((point) => point.y)]
      const x0 = Math.max(0, Math.floor(Math.min(...xs) - reach))
      const x1 = Math.min(Math.ceil(canvas.width / CELL_PX), Math.ceil(Math.max(...xs) + reach))
      const y0 = Math.max(0, Math.floor(Math.min(...ys) - reach))
      const y1 = Math.min(Math.ceil(canvas.height / CELL_PX), Math.ceil(Math.max(...ys) + reach))
      for (let row = y0; row < y1; row += 1) {
        for (let col = x0; col < x1; col += 1) {
          const level = getSpotLevel(col, row, spot, strength, trail)
          if (getBayerThreshold(col, row) >= level) continue
          ctx.globalAlpha = getHalftoneAlpha(level)
          ctx.fillRect(col * CELL_PX, row * CELL_PX, HalftoneDot.dotPx, HalftoneDot.dotPx)
        }
      }
      ctx.globalAlpha = 1
    }
    const tick = () => {
      strength += (wanted - strength) * (wanted === 1 ? FADE_IN : FADE_OUT)
      spot.x += (target.x - spot.x) * FOLLOW
      spot.y += (target.y - spot.y) * FOLLOW
      trail = trail.map((point) => ({ ...point, life: point.life - TRAIL_DECAY })).filter((point) => point.life > 0)
      if (wanted === 1 && Math.hypot(spot.x - lastDrop.x, spot.y - lastDrop.y) >= TRAIL_STEP_CELLS) {
        trail = [...trail, { x: spot.x, y: spot.y, life: 1 }].slice(-TRAIL_MAX_POINTS)
        lastDrop = { x: spot.x, y: spot.y }
      }
      draw()
      if (wanted === 1 || strength > IDLE_STRENGTH || trail.length > 0) frame = requestAnimationFrame(tick)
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
        lastDrop = { x: target.x, y: target.y }
        trail = []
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
