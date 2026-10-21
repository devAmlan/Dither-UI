import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import { DitherVariant, getBayerThreshold, getHalftoneAlpha, HalftoneDot } from "@/lib/dither"

const FRAME_MS = 50
const WAVE_SPEED = 0.0006
const POINTER_RADIUS = 14 // in cells
const POINTER_LEVEL = 0.6

/** Pure: dither level (0–1) of the cell at (col, row) at `time` ms; a rising field with drifting wave crests, plus a bump under the pointer cell. */
function getWaveLevel(col: number, row: number, rows: number, time: number, pointer: { x: number; y: number } | null) {
  const rise = Math.pow(row / rows, 1.7) * 1.15 - 0.3
  const t = time * WAVE_SPEED
  const waves = 0.14 * Math.sin(col * 0.07 + t * 3) + 0.1 * Math.sin(col * 0.17 - t * 4 + row * 0.06)
  const bump = pointer ? Math.max(0, 1 - Math.hypot(col - pointer.x, row - pointer.y) / POINTER_RADIUS) * POINTER_LEVEL : 0
  return rise + waves + bump
}

const HALFTONE_FADE = 0.25 // share of the parent height over which the top and bottom edges fade out

/** Pure: soft elliptical blob of density centered at (cx, cy), in 0–1 of the parent; 1 at the center, 0 at the rim, fading with `falloff`. */
function getBlobLevel(x: number, y: number, cx: number, cy: number, rx: number, ry: number, falloff: number) {
  return Math.pow(Math.max(0, 1 - Math.hypot((x - cx) / rx, (y - cy) / ry)), falloff)
}

/** Pure: dither level (0–1) of the cell at (col, row) at `time` ms. Two soft blobs sit on the side edges, a larger one low on the left and a smaller one higher on the right, each fading out above and below; the tails break into lone dots and the middle of the hero stays clear. Slow ripples rough up the boundary; it ignores the pointer. */
function getHalftoneLevel(col: number, row: number, cols: number, rows: number, time: number) {
  const x = col / cols
  const y = row / rows
  const t = time * WAVE_SPEED
  const ripple = 0.02 * Math.sin(row * 0.09 + t * 3) + 0.015 * Math.sin(col * 0.13 - t * 4 + row * 0.05)
  const left = getBlobLevel(x, y, 0, 0.52, 0.26, 0.42, 1.7) * 0.9
  const right = getBlobLevel(x, y, 1, 0.46, 0.2, 0.4, 1.8) * 0.75
  const blobs = Math.max(left, right)
  // Ease to nothing before the parent's top and bottom edges so the dots never end in a hard line.
  const fade = Math.min(1, y / HALFTONE_FADE, (1 - y) / HALFTONE_FADE)
  return (blobs + (blobs > 0 ? ripple : 0)) * fade
}

const AURORA_REACH = 0.34 // share of the parent width each side's aurora reaches in from its edge
const AURORA_SLANT = 0.55 // how far the ribbons lean: cells of sideways travel per row

/** Pure: dither level (0–1) of the cell at (col, row) at `time` ms. Mirrored on both sides, slanted ribbons of dots flow down and inward from the edges; the ribbons wobble as they go and the whole effect thins out toward the middle of the hero and before the top and bottom edges. It ignores the pointer. */
function getAuroraLevel(col: number, row: number, cols: number, rows: number, time: number) {
  const x = col / cols
  const y = row / rows
  const t = time * WAVE_SPEED
  const edge = Math.min(col, cols - 1 - col)
  const reach = Math.max(0, 1 - Math.min(x, 1 - x) / AURORA_REACH)
  const phase = (edge + row * AURORA_SLANT) * 0.085 - t * 2.4 + 0.9 * Math.sin(row * 0.035 + t * 1.6)
  const ribbon = Math.pow(0.5 + 0.5 * Math.sin(phase), 2.2)
  const fade = Math.min(1, y / HALFTONE_FADE, (1 - y) / HALFTONE_FADE)
  return Math.pow(reach, 1.3) * (0.12 + 0.88 * ribbon) * fade
}

/** A full-bleed dithered backdrop, colored by the text color. `waves` (default): crests of dots drift across the bottom of its parent and swell toward the pointer. `halftone`: an ordered-dither screen of square dots, two soft blobs on the side edges, breaking into lone dots. `aurora`: slanted ribbons of dots flow down and inward from both side edges. */
export function DitherWaves({ className, variant = DitherVariant.Waves }: { className?: string; variant?: DitherVariant }) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef<{ x: number; y: number } | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return

    const cell = HalftoneDot.cellPx
    const resize = () => {
      // Dots are sub-cell, so the canvas is one pixel per CSS pixel.
      canvas.width = parent.clientWidth
      canvas.height = parent.clientHeight
    }
    const getLevel = (col: number, row: number, cols: number, rows: number, time: number) => {
      if (variant === DitherVariant.Halftone) return getHalftoneLevel(col, row, cols, rows, time)
      if (variant === DitherVariant.Aurora) return getAuroraLevel(col, row, cols, rows, time)
      return getWaveLevel(col, row, rows, time, pointer.current)
    }
    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      const cols = Math.ceil(canvas.width / cell)
      const rows = Math.ceil(canvas.height / cell)
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const level = getLevel(col, row, cols, rows, time)
          if (getBayerThreshold(col, row) >= level) continue
          ctx.globalAlpha = getHalftoneAlpha(level)
          ctx.fillRect(col * cell, row * cell, HalftoneDot.dotPx, HalftoneDot.dotPx)
        }
      }
      ctx.globalAlpha = 1
    }
    const track = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.current = { x: (event.clientX - rect.left) / cell, y: (event.clientY - rect.top) / cell }
    }
    const leave = () => {
      pointer.current = null
    }

    resize()
    const observer = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw(0)
    })
    observer.observe(parent)
    if (reduceMotion) {
      draw(0)
      return () => observer.disconnect()
    }

    if (variant === DitherVariant.Waves) {
      parent.addEventListener("pointermove", track)
      parent.addEventListener("pointerleave", leave)
    }
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      if (now - last >= FRAME_MS) {
        last = now
        draw(now)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      parent.removeEventListener("pointermove", track)
      parent.removeEventListener("pointerleave", leave)
    }
  }, [reduceMotion, variant])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]", className)}
    />
  )
}
