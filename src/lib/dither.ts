const BAYER_ORDER = 3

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
