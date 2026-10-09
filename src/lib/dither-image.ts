import type { Rgb } from "@/lib/dither-art"

export const DitherType = { Random: "random", Bayer2: "2x2", Bayer4: "4x4", Bayer8: "8x8" } as const
export type DitherType = (typeof DitherType)[keyof typeof DitherType]

export const FitMode = { Cover: "cover", Contain: "contain", Fill: "fill" } as const
export type FitMode = (typeof FitMode)[keyof typeof FitMode]

export const DitherRanges = {
  size: { min: 1, max: 8, step: 0.5 },
  colorSteps: { min: 1, max: 6, step: 1 },
  scale: { min: 0.5, max: 3, step: 0.05 },
  brightness: { min: -0.5, max: 0.5, step: 0.05 },
  contrast: { min: 0.5, max: 2, step: 0.05 },
} as const

export type DitherImageOptions = {
  type: DitherType
  /** Tone steps between the darkest and lightest color; 2 gives back, front and highlight. */
  colorSteps: number
  back: Rgb
  front: Rgb
  highlight: Rgb
  /** Quantise each RGB channel instead of mapping luminance onto the three-color ramp. */
  originalColors: boolean
  inverted: boolean
  /** Added to every channel before dithering, -0.5 to 0.5. */
  brightness: number
  /** Multiplier around mid-gray before dithering; 1 leaves the image alone. */
  contrast: number
}

type Size = { width: number; height: number }

/** Pure: Bayer index matrix of side `side` (a power of two), built by recursive subdivision. */
function buildBayer(side: number) {
  let matrix = [0]
  for (let size = 1; size < side; size *= 2) {
    const next = size * 2
    const out = new Array<number>(next * next)
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const value = matrix[y * size + x] * 4
        out[y * next + x] = value
        out[y * next + x + size] = value + 2
        out[(y + size) * next + x] = value + 3
        out[(y + size) * next + x + size] = value + 1
      }
    }
    matrix = out
  }
  return { side, thresholds: matrix.map((value) => (value + 0.5) / (side * side)) }
}

const BayerMatrices = {
  [DitherType.Bayer2]: buildBayer(2),
  [DitherType.Bayer4]: buildBayer(4),
  [DitherType.Bayer8]: buildBayer(8),
} as const

/** Pure: deterministic white noise in [0, 1) for a pixel, so "random" dithering is stable between renders. */
function hashNoise(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function getThreshold(type: DitherType, x: number, y: number) {
  if (type === DitherType.Random) return hashNoise(x, y)
  const { side, thresholds } = BayerMatrices[type]
  return thresholds[(y % side) * side + (x % side)]
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** Pure: back → front → highlight sampled at every tone step. */
function buildPalette(options: DitherImageOptions, steps: number) {
  return Array.from({ length: steps + 1 }, (_, level) => {
    const p = level / steps
    return p < 0.5 ? mix(options.back, options.front, p * 2) : mix(options.front, options.highlight, (p - 0.5) * 2)
  })
}

/** Pure: ordered-dithers an RGBA buffer onto the palette; returns a new buffer of the same size. */
export function ditherImage(source: Uint8ClampedArray, width: number, height: number, options: DitherImageOptions) {
  const steps = Math.max(1, Math.round(options.colorSteps))
  const palette = buildPalette(options, steps)
  const out = new Uint8ClampedArray(source.length)
  const quantise = (value: number, threshold: number) => Math.min(steps, Math.max(0, Math.floor(value * steps + threshold)))

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4
      const threshold = getThreshold(options.type, x, y)
      const channels = [source[i], source[i + 1], source[i + 2]].map((c) => {
        const tone = (options.inverted ? 255 - c : c) / 255
        return Math.min(1, Math.max(0, (tone - 0.5) * options.contrast + 0.5 + options.brightness))
      })

      if (options.originalColors) {
        for (let c = 0; c < 3; c += 1) out[i + c] = (quantise(channels[c], threshold) / steps) * 255
      } else {
        const gray = channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114
        const color = palette[quantise(gray, threshold)]
        out[i] = color[0]
        out[i + 1] = color[1]
        out[i + 2] = color[2]
      }
      out[i + 3] = 255
    }
  }
  return out
}

/** Pure: where to draw the source inside the output so it covers, fits or stretches, then zooms about the center. */
export function getFitRect(fit: FitMode, scale: number, source: Size, target: Size) {
  const sx = target.width / source.width
  const sy = target.height / source.height
  const [fx, fy] =
    fit === FitMode.Fill ? [sx, sy] : fit === FitMode.Cover ? [Math.max(sx, sy), Math.max(sx, sy)] : [Math.min(sx, sy), Math.min(sx, sy)]
  const width = source.width * fx * scale
  const height = source.height * fy * scale
  return { x: (target.width - width) / 2, y: (target.height - height) / 2, width, height }
}
