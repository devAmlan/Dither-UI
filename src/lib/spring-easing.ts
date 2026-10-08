export type Point = readonly [number, number]

export type SpringConfig = { stiffness: number; damping: number; mass: number }
export type BezierConfig = readonly [number, number, number, number]

const SAMPLES = 160
const SETTLE_BAND = 0.001
const MIN_SECONDS = 0.2
const MAX_SECONDS = 6

/** Pure: position (0 → 1 target) of a damped spring at time t, using the closed-form solution. */
export function springPosition({ stiffness, damping, mass }: SpringConfig, t: number) {
  const omega = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  if (zeta < 1) {
    const damped = omega * Math.sqrt(1 - zeta * zeta)
    const decay = Math.exp(-zeta * omega * t)
    return 1 - decay * (Math.cos(damped * t) + ((zeta * omega) / damped) * Math.sin(damped * t))
  }
  if (zeta === 1) return 1 - Math.exp(-omega * t) * (1 + omega * t)
  const root = Math.sqrt(zeta * zeta - 1)
  const r1 = -omega * (zeta - root)
  const r2 = -omega * (zeta + root)
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1)
}

/** Pure: seconds until the spring stays within a hair of its target (clamped so the graph stays readable). */
export function springSettleSeconds(config: SpringConfig) {
  const step = 0.005
  let lastOutside = 0
  for (let t = 0; t <= MAX_SECONDS; t += step) {
    if (Math.abs(1 - springPosition(config, t)) > SETTLE_BAND) lastOutside = t
  }
  return Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, lastOutside + step))
}

/** Pure: curve points as [timeFraction, progress]. */
export function buildSpringCurve(config: SpringConfig) {
  const seconds = springSettleSeconds(config)
  const points: Point[] = []
  for (let i = 0; i <= SAMPLES; i += 1) {
    const fraction = i / SAMPLES
    points.push([fraction, springPosition(config, fraction * seconds)])
  }
  return { points, seconds }
}

/** Pure: curve points of a cubic-bezier easing as [timeFraction, progress] (parametric, so no root solving). */
export function buildBezierCurve([x1, y1, x2, y2]: BezierConfig) {
  const points: Point[] = []
  for (let i = 0; i <= SAMPLES; i += 1) {
    const t = i / SAMPLES
    const u = 1 - t
    points.push([
      3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t,
      3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t,
    ])
  }
  return points
}

/** Pure: how far above 1 the curve peaks, as a percent (0 when it never overshoots). */
export function overshootPercent(points: readonly Point[]) {
  return Math.max(0, Math.max(...points.map(([, y]) => y)) - 1) * 100
}
