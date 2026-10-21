const BAYER_ORDER = 3

/** The fine dot screen shared by the hero backdrop and the card spotlight: a dot is smaller than its cell, so a gap keeps each one a separate square, and dense areas sit dimmer than the sparse dots around them. */
export const HalftoneDot = { cellPx: 4, dotPx: 2, denseAlpha: 0.55 } as const

/** Pure: opacity (0–1) of a halftone dot at dither `level`. */
export function getHalftoneAlpha(level: number) {
  return 1 - (1 - HalftoneDot.denseAlpha) * Math.min(1, level)
}

/** Looks of the full-bleed `DitherWaves` backdrop. */
export const DitherVariant = { Waves: "waves", Halftone: "halftone", Aurora: "aurora" } as const
export type DitherVariant = (typeof DitherVariant)[keyof typeof DitherVariant]

/** Recursive Bayer matrix, flattened and normalized to (0, 1). */
function buildBayer(order: number) {
  let matrix = [[0]]
  for (let i = 0; i < order; i += 1) {
    const n = matrix.length
    const next = Array.from({ length: n * 2 }, () => new Array<number>(n * 2).fill(0))
    matrix.forEach((row, y) =>
      row.forEach((value, x) => {
        next[y][x] = 4 * value
        next[y][x + n] = 4 * value + 2
        next[y + n][x] = 4 * value + 3
        next[y + n][x + n] = 4 * value + 1
      })
    )
    matrix = next
  }
  const cells = matrix.length ** 2
  return { size: matrix.length, values: matrix.flat().map((v) => (v + 0.5) / cells) }
}

export const BAYER = buildBayer(BAYER_ORDER)

/** Threshold in (0, 1) for the pixel at (x, y); a pixel is "on" when the level exceeds it. */
export function getBayerThreshold(x: number, y: number) {
  return BAYER.values[(y % BAYER.size) * BAYER.size + (x % BAYER.size)]
}

type LevelAt = (dx: number, dy: number, distance: number, angle: number) => number

/** Paints a cells x cells dither: a pixel is on when its Bayer threshold is below the level at that point. */
function fillDither(ctx: CanvasRenderingContext2D, cells: number, levelAt: LevelAt) {
  ctx.clearRect(0, 0, cells, cells)
  ctx.fillStyle = getComputedStyle(ctx.canvas).color
  const center = (cells - 1) / 2
  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const dx = (x - center) / center
      const dy = (y - center) / center
      const distance = Math.hypot(dx, dy)
      if (getBayerThreshold(x, y) < levelAt(dx, dy, distance, Math.atan2(dy, dx))) ctx.fillRect(x, y, 1, 1)
    }
  }
}

/** Pure: paints one frame of a breathing orb, dithered, at `seconds` into the animation. */
export function drawDitherOrb(ctx: CanvasRenderingContext2D, cells: number, seconds: number) {
  fillDither(
    ctx,
    cells,
    (_dx, _dy, distance, angle) =>
      1.05 - distance * (1.25 + 0.12 * Math.sin(seconds * 2)) +
      0.22 * Math.sin(angle * 3 + seconds * 2) * distance +
      0.1 * Math.sin(distance * 9 - seconds * 3)
  )
}

/** Pure: paints one frame of a two-armed spiral that turns around the center. */
export function drawDitherSwirl(ctx: CanvasRenderingContext2D, cells: number, seconds: number) {
  fillDither(ctx, cells, (_dx, _dy, distance, angle) => {
    const mask = Math.min(1, Math.max(0, 1.2 - distance))
    return mask * (0.55 + 0.6 * Math.sin(angle * 2 - distance * 7 + seconds * 3))
  })
}

/** Pure: paints one frame of rings that travel outward from the center. */
export function drawDitherRipple(ctx: CanvasRenderingContext2D, cells: number, seconds: number) {
  fillDither(ctx, cells, (_dx, _dy, distance) => {
    const mask = Math.min(1, Math.max(0, 1.1 - distance))
    return mask * (0.5 + 0.6 * Math.sin(distance * 10 - seconds * 4))
  })
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/** Pure: paints one frame of a dithered 3D sphere, lit from the upper left by a light that slowly circles it, with drifting clouds bending the surface. The disc swells with `level` (0 to 1) and breathes on its own. */
export function drawDitherGlobe(ctx: CanvasRenderingContext2D, cells: number, seconds: number, level: number) {
  ctx.clearRect(0, 0, cells, cells)
  ctx.fillStyle = getComputedStyle(ctx.canvas).color
  const center = (cells - 1) / 2
  const radius = 0.62 + 0.3 * level + 0.025 * Math.sin(seconds * 0.9)
  const drift = seconds * (0.3 + level * 0.8)
  const lightAngle = -2.3 + 0.35 * Math.sin(seconds * 0.5)
  const lx = Math.cos(lightAngle) * 0.6
  const ly = Math.sin(lightAngle) * 0.6
  const lz = 0.8
  for (let y = 0; y < cells; y += 1) {
    for (let x = 0; x < cells; x += 1) {
      const nx = (x - center) / center / radius
      const ny = (y - center) / center / radius
      const flat = nx * nx + ny * ny
      if (flat > 1) continue
      const nz = Math.sqrt(1 - flat)
      const cloud = 0.12 * Math.sin(nx * 4 + ny * 2 + drift) + 0.08 * Math.sin(ny * 6 - nx * 3 - drift * 1.4) + level * 0.08 * Math.sin(nx * 9 + drift * 2)
      const light = clamp01(nx * lx + ny * ly + nz * lz)
      const brightness = clamp01(0.12 + 0.95 * light * light + cloud * nz)
      const threshold = getBayerThreshold(x, y)
      if (threshold < brightness) ctx.globalAlpha = 0.55 + 0.45 * brightness
      else if (threshold < brightness + 0.3) ctx.globalAlpha = 0.22
      else continue
      ctx.fillRect(x, y, 1, 1)
    }
  }
  ctx.globalAlpha = 1
}

/** Pure: paints a dithered spotlight at (originX, originY); density fades from `maxLevel` at the center to 0 at `radius`. */
export function drawDitherSpot(
  ctx: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  originX: number,
  originY: number,
  radius: number,
  maxLevel: number
) {
  ctx.clearRect(0, 0, cols, rows)
  ctx.fillStyle = getComputedStyle(ctx.canvas).color
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const level = (1 - Math.hypot(x - originX, y - originY) / radius) * maxLevel
      if (level > 0 && getBayerThreshold(x, y) < level) ctx.fillRect(x, y, 1, 1)
    }
  }
}
