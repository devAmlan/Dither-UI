import * as React from "react"
import { useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"
import { getBayerThreshold } from "@/lib/dither"

const CELL_PX = 6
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

/** A full-bleed dithered backdrop: crests of pixels drift across the bottom of its parent and swell toward the pointer. Colored by the text color. */
export function DitherWaves({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef<{ x: number; y: number } | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !parent || !ctx) return

    const resize = () => {
      canvas.width = Math.ceil(parent.clientWidth / CELL_PX)
      canvas.height = Math.ceil(parent.clientHeight / CELL_PX)
    }
    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(canvas).color
      for (let row = 0; row < canvas.height; row += 1) {
        for (let col = 0; col < canvas.width; col += 1) {
          if (getBayerThreshold(col, row) < getWaveLevel(col, row, canvas.height, time, pointer.current)) ctx.fillRect(col, row, 1, 1)
        }
      }
    }
    const track = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.current = { x: (event.clientX - rect.left) / CELL_PX, y: (event.clientY - rect.top) / CELL_PX }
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

    parent.addEventListener("pointermove", track)
    parent.addEventListener("pointerleave", leave)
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
  }, [reduceMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]", className)}
    />
  )
}
