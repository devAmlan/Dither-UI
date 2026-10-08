export const DitherAlgorithm = {
  FloydSteinberg: "floyd-steinberg",
  Atkinson: "atkinson",
  Bayer: "bayer",
  Threshold: "threshold",
} as const
export type DitherAlgorithm = (typeof DitherAlgorithm)[keyof typeof DitherAlgorithm]

export type Rgb = readonly [number, number, number]

export type DitherOptions = {
  algorithm: DitherAlgorithm
  /** 0–255 cut-off between ink and paper. */
  threshold: number
  invert: boolean
  ink: Rgb
  paper: Rgb
}

const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const

// Error-diffusion kernels: [dx, dy, weight], weights over a shared divisor.
const FLOYD_KERNEL = { divisor: 16, taps: [[1, 0, 7], [-1, 1, 3], [0, 1, 5], [1, 1, 1]] } as const
const ATKINSON_KERNEL = { divisor: 8, taps: [[1, 0, 1], [2, 0, 1], [-1, 1, 1], [0, 1, 1], [1, 1, 1], [0, 2, 1]] } as const

/** Pure: "#rrggbb" to rgb, falling back to black on bad input. */
export function parseHex(hex: string): Rgb {
  const match = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!match) return [0, 0, 0]
  const value = parseInt(match[1], 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

/** Pure: rec.601 luma for every pixel. */
function toGray(data: Uint8ClampedArray) {
  const gray = new Float32Array(data.length / 4)
  for (let i = 0; i < gray.length; i += 1) {
    gray[i] = data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114
  }
  return gray
}

/** Pure: dithers `source` to two colors; returns a new RGBA buffer the same size. */
export function ditherPixels(
  source: Uint8ClampedArray,
  width: number,
  height: number,
  options: DitherOptions
) {
  const gray = toGray(source)
  const isInk = new Uint8Array(gray.length)
  const { algorithm, threshold } = options

  if (algorithm === DitherAlgorithm.Bayer) {
    // Shift the matrix around the threshold so the slider still brightens/darkens.
    const bias = threshold - 128
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const cut = (BAYER_4[y % 4][x % 4] + 0.5) * 16 - bias
        isInk[y * width + x] = gray[y * width + x] < cut ? 1 : 0
      }
    }
  } else if (algorithm === DitherAlgorithm.Threshold) {
    for (let i = 0; i < gray.length; i += 1) isInk[i] = gray[i] < threshold ? 1 : 0
  } else {
    const kernel = algorithm === DitherAlgorithm.Atkinson ? ATKINSON_KERNEL : FLOYD_KERNEL
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const index = y * width + x
        const old = gray[index]
        const dark = old < threshold
        isInk[index] = dark ? 1 : 0
        const error = old - (dark ? 0 : 255)
        for (const [dx, dy, weight] of kernel.taps) {
          const nx = x + dx
          const ny = y + dy
          if (nx < 0 || nx >= width || ny >= height) continue
          gray[ny * width + nx] += (error * weight) / kernel.divisor
        }
      }
    }
  }

  const out = new Uint8ClampedArray(source.length)
  for (let i = 0; i < isInk.length; i += 1) {
    const useInk = options.invert ? isInk[i] === 0 : isInk[i] === 1
    const color = useInk ? options.ink : options.paper
    out[i * 4] = color[0]
    out[i * 4 + 1] = color[1]
    out[i * 4 + 2] = color[2]
    out[i * 4 + 3] = source[i * 4 + 3] === 0 ? 0 : 255
  }
  return out
}
