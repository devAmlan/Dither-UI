import { getBayerThreshold } from "@/lib/dither"
import type { Rgb } from "@/lib/dither-art"

export const GradientShape = { Linear: "linear", Radial: "radial" } as const
export type GradientShape = (typeof GradientShape)[keyof typeof GradientShape]

export const GradientStyle = { Bayer: "bayer", Noise: "noise", Bands: "bands" } as const
export type GradientStyle = (typeof GradientStyle)[keyof typeof GradientStyle]

export type GradientOptions = {
  from: Rgb
  to: Rgb
  shape: GradientShape
  /** CSS convention: 0 points up, 90 points right. Ignored for radial. */
  angle: number
  style: GradientStyle
  /** Seeds the noise style. */
  seed: number
}

const BAND_COUNT = 5

/** Pure: integer hash of a pixel and seed to a value in [0, 1). */
function hashNoise(x: number, y: number, seed: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2147483647)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/** Pure: gradient position 0–1 of pixel (x, y), matching how CSS lays out linear and radial gradients. */
export function gradientPosition(x: number, y: number, width: number, height: number, shape: GradientShape, angle: number) {
  const dx = x + 0.5 - width / 2
  const dy = y + 0.5 - height / 2
  if (shape === GradientShape.Radial) {
    return Math.min(1, Math.hypot(dx, dy) / (Math.hypot(width, height) / 2))
  }
  const radians = (angle * Math.PI) / 180
  const ux = Math.sin(radians)
  const uy = -Math.cos(radians)
  const length = Math.abs(width * ux) + Math.abs(height * uy)
  return Math.min(1, Math.max(0, 0.5 + (dx * ux + dy * uy) / length))
}

function mix(from: Rgb, to: Rgb, amount: number): Rgb {
  return [
    from[0] + (to[0] - from[0]) * amount,
    from[1] + (to[1] - from[1]) * amount,
    from[2] + (to[2] - from[2]) * amount,
  ]
}

/** Pure: RGBA pixels of a dithered two-color gradient. */
export function buildGradientPixels(width: number, height: number, options: GradientOptions) {
  const out = new Uint8ClampedArray(width * height * 4)
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const t = gradientPosition(x, y, width, height, options.shape, options.angle)
      let color: Rgb
      if (options.style === GradientStyle.Bands) {
        color = mix(options.from, options.to, Math.round(t * (BAND_COUNT - 1)) / (BAND_COUNT - 1))
      } else {
        const threshold = options.style === GradientStyle.Bayer ? getBayerThreshold(x, y) : hashNoise(x, y, options.seed)
        color = t > threshold ? options.to : options.from
      }
      const i = (y * width + x) * 4
      out[i] = color[0]
      out[i + 1] = color[1]
      out[i + 2] = color[2]
      out[i + 3] = 255
    }
  }
  return out
}

/** Pure: the smooth CSS gradient closest to the dithered one, as a fallback line. */
export function buildCssGradient(hexFrom: string, hexTo: string, shape: GradientShape, angle: number) {
  return shape === GradientShape.Radial
    ? `radial-gradient(circle, ${hexFrom}, ${hexTo})`
    : `linear-gradient(${angle}deg, ${hexFrom}, ${hexTo})`
}
