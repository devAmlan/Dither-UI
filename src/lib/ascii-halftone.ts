export const ConvertMode = { Ascii: "ascii", Halftone: "halftone" } as const
export type ConvertMode = (typeof ConvertMode)[keyof typeof ConvertMode]

export const CharRamp = { Classic: "classic", Blocks: "blocks", Minimal: "minimal" } as const
export type CharRamp = (typeof CharRamp)[keyof typeof CharRamp]

/** Light to dark: the first char is used for paper-colored cells, the last for the densest ink. */
export const RampChars: Record<CharRamp, string> = {
  classic: " .:-=+*#%@",
  blocks: " ░▒▓█",
  minimal: " .oO@",
}

export const AsciiRanges = {
  cell: { min: 4, max: 20, step: 1 },
  contrast: { min: 0.5, max: 3, step: 0.1 },
} as const

/** Monospace glyphs are about twice as tall as wide. */
export const GLYPH_ASPECT = 2

export type DensityGrid = { cols: number; rows: number; values: Float32Array }

/**
 * Pure: ink density (0 = paper, 1 = full ink) per cell from RGBA pixels already sampled at cols × rows.
 * `contrast` is a multiplier around mid-grey; `invert` swaps ink and paper.
 */
export function buildDensityGrid(
  pixels: Uint8ClampedArray,
  cols: number,
  rows: number,
  contrast: number,
  invert: boolean
): DensityGrid {
  const values = new Float32Array(cols * rows)
  for (let i = 0; i < values.length; i += 1) {
    const luma = (pixels[i * 4] * 0.299 + pixels[i * 4 + 1] * 0.587 + pixels[i * 4 + 2] * 0.114) / 255
    const stretched = Math.min(1, Math.max(0, (luma - 0.5) * contrast + 0.5))
    const alpha = pixels[i * 4 + 3] / 255
    // Dark pixels carry ink; transparent ones stay paper.
    const ink = (1 - stretched) * alpha
    values[i] = invert ? 1 - ink : ink
  }
  return { cols, rows, values }
}

/** Pure: the character for one density value. */
export function pickChar(ramp: string, density: number) {
  return ramp[Math.min(ramp.length - 1, Math.floor(density * ramp.length))]
}

/** Pure: the grid as lines of text. */
export function buildAsciiText(grid: DensityGrid, ramp: string) {
  const lines: string[] = []
  for (let y = 0; y < grid.rows; y += 1) {
    let line = ""
    for (let x = 0; x < grid.cols; x += 1) line += pickChar(ramp, grid.values[y * grid.cols + x])
    lines.push(line.trimEnd())
  }
  return lines.join("\n")
}

/** Pure: halftone dot radius for a density, as a fraction of half the cell (slightly over 1 so full ink merges). */
export function dotRadius(density: number, cell: number) {
  return Math.sqrt(density) * cell * 0.5 * 1.1
}
