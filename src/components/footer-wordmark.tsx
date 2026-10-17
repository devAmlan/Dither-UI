import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const WordmarkClassName =
  "select-none bg-clip-text text-center text-[clamp(4rem,19vw,16rem)] leading-none font-bold tracking-tighter text-transparent [background-size:7px_7px]"

const HEAD_RADIUS_PX = 190
const FOLLOW = 0.22 // share of the gap to the pointer closed each frame; the lag is what stretches the tail
const FADE_IN = 0.18
const FADE_OUT = 0.1
const IDLE_STRENGTH = 0.01
const TRAIL_STEP_PX = 14 // the head drops a trail point after moving this far
const TRAIL_DECAY = 0.055 // life lost per frame; a point lives about 18 frames
const TRAIL_MAX_POINTS = 28
const TRAIL_PEAK = 0.8
const TRAIL_MIN_RADIUS = 0.3 // share of the radius a trail point keeps as it dies

type TrailPoint = { x: number; y: number; life: number }

/** Pure: one soft round mask layer centred on (x, y). */
const buildMaskLayer = (x: number, y: number, radius: number, alpha: number) =>
  `radial-gradient(circle ${radius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(0,0,0,${alpha.toFixed(3)}), transparent)`

/** Pure: the CSS mask for the head plus its comet tail: each trail point shrinks and lightens as its life runs out, so the head drags a tapering streak. Layers add up, so the mask is their union. */
function buildTrailMask(head: { x: number; y: number }, strength: number, trail: readonly TrailPoint[]) {
  return [
    buildMaskLayer(head.x, head.y, HEAD_RADIUS_PX, strength),
    ...trail.map((point) =>
      buildMaskLayer(point.x, point.y, HEAD_RADIUS_PX * (TRAIL_MIN_RADIUS + (1 - TRAIL_MIN_RADIUS) * point.life), TRAIL_PEAK * point.life)
    ),
  ].join(", ")
}

/** Halftone wordmark: grey dots clipped to the letters, fading out toward the bottom. A green spotlight of bigger dots glides under the pointer, drags a fading tail behind it, and fades out when the pointer leaves. */
export function FooterWordmark({ children }: { children: string }) {
  const reduceMotion = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const glowRef = React.useRef<HTMLParagraphElement>(null)

  React.useEffect(() => {
    const root = rootRef.current
    const glow = glowRef.current
    if (!root || !glow || reduceMotion) return

    const target = { x: 0, y: 0 }
    const spot = { x: 0, y: 0 }
    let trail: TrailPoint[] = []
    let lastDrop = { x: 0, y: 0 }
    let wanted = 0
    let strength = 0
    let frame = 0

    const setMask = (mask: string) => {
      glow.style.maskImage = mask
      glow.style.webkitMaskImage = mask
    }
    const tick = () => {
      strength += (wanted - strength) * (wanted === 1 ? FADE_IN : FADE_OUT)
      spot.x += (target.x - spot.x) * FOLLOW
      spot.y += (target.y - spot.y) * FOLLOW
      trail = trail.map((point) => ({ ...point, life: point.life - TRAIL_DECAY })).filter((point) => point.life > 0)
      if (wanted === 1 && Math.hypot(spot.x - lastDrop.x, spot.y - lastDrop.y) >= TRAIL_STEP_PX) {
        trail = [...trail, { x: spot.x, y: spot.y, life: 1 }].slice(-TRAIL_MAX_POINTS)
        lastDrop = { x: spot.x, y: spot.y }
      }
      if (wanted === 1 || strength > IDLE_STRENGTH || trail.length > 0) {
        glow.style.opacity = "1"
        setMask(buildTrailMask(spot, strength, trail))
        frame = requestAnimationFrame(tick)
      } else {
        glow.style.opacity = "0"
      }
    }
    const aim = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      target.x = event.clientX - rect.left
      target.y = event.clientY - rect.top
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

    root.addEventListener("pointerenter", enter)
    root.addEventListener("pointermove", aim)
    root.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener("pointerenter", enter)
      root.removeEventListener("pointermove", aim)
      root.removeEventListener("pointerleave", leave)
    }
  }, [reduceMotion])

  return (
    <div ref={rootRef} className="relative mt-10 -mb-[0.18em] [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]">
      <p aria-hidden className={cn(WordmarkClassName, "bg-[radial-gradient(circle,var(--foreground)_1.2px,transparent_1.8px)] opacity-40")}>
        {children}
      </p>
      <p
        ref={glowRef}
        aria-hidden
        className={cn(WordmarkClassName, "absolute inset-0 bg-[radial-gradient(circle,var(--chart-1)_2px,transparent_2.6px)] opacity-0")}
      >
        {children}
      </p>
    </div>
  )
}
