import * as React from "react"
import { animate, useReducedMotion, type AnimationPlaybackControls } from "framer-motion"

import { drawDitherSpot } from "@/lib/dither"

type DitherSpotOptions = {
  /** Screen pixels per dither cell. */
  cellPx: number
  /** Spotlight radius as a fraction of the element's width. */
  radius: number
  /** Dither density at the spotlight's center, 0–1. */
  density: number
}

/** A dithered spotlight that springs up under the pointer, follows it, and shrinks away on leave. Spread `handlers` on the hover target and put `canvasRef` on an absolutely-positioned canvas inside it. */
export function useDitherSpot({ cellPx, radius, density }: DitherSpotOptions) {
  const reduceMotion = useReducedMotion()
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const grow = React.useRef(0)
  const pointer = React.useRef({ x: 0, y: 0 })
  const controls = React.useRef<AnimationPlaybackControls>(undefined)

  function paint() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    drawDitherSpot(ctx, canvas.width, canvas.height, pointer.current.x, pointer.current.y, canvas.width * radius * grow.current, density)
  }

  function track(event: React.PointerEvent<HTMLElement>) {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    pointer.current = { x: (event.clientX - rect.left) / cellPx, y: (event.clientY - rect.top) / cellPx }
  }

  function setSpot(event: React.PointerEvent<HTMLElement>, target: number) {
    const canvas = canvasRef.current
    if (!canvas || reduceMotion) return
    const rect = canvas.getBoundingClientRect()
    canvas.width = Math.ceil(rect.width / cellPx)
    canvas.height = Math.ceil(rect.height / cellPx)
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

  const handlers = {
    onPointerEnter: (event: React.PointerEvent<HTMLElement>) => setSpot(event, 1),
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      track(event)
      if (grow.current > 0) paint()
    },
    onPointerLeave: (event: React.PointerEvent<HTMLElement>) => setSpot(event, 0),
  }

  return { canvasRef, handlers }
}
