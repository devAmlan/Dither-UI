import { AsciiRanges, type CharRamp, type ConvertMode } from "@/lib/ascii-halftone"
import type { PropRow } from "@/lib/tool-code"

export type AsciiComponentSettings = {
  mode: ConvertMode
  ramp: CharRamp
  cell: number
  contrast: number
  invert: boolean
  ink: string
  paper: string
}

export const AsciiComponentFilename = "components/ascii-halftone-image.tsx"

/** Pure: the standalone, dependency-free `AsciiHalftoneImage` component with the editor's settings as prop defaults. */
export function buildAsciiComponentCode(s: AsciiComponentSettings) {
  return `"use client"

import { useEffect, useRef } from "react"

const RAMPS = {
  classic: " .:-=+*#%@",
  blocks: " ░▒▓█",
  minimal: " .oO@",
}
// Monospace glyphs are about twice as tall as wide.
const GLYPH_ASPECT = 2
const MAX_COLS = 220
const OUTPUT_SCALE = 2

type AsciiHalftoneImageProps = {
  src: string
  mode?: "ascii" | "halftone"
  ramp?: "classic" | "blocks" | "minimal"
  /** Width of one cell in image pixels. */
  cell?: number
  contrast?: number
  invert?: boolean
  ink?: string
  paper?: string
  className?: string
}

export function AsciiHalftoneImage({
  src,
  mode = ${JSON.stringify(s.mode)},
  ramp = ${JSON.stringify(s.ramp)},
  cell = ${s.cell},
  contrast = ${s.contrast},
  invert = ${s.invert},
  ink = ${JSON.stringify(s.ink)},
  paper = ${JSON.stringify(s.paper)},
  className,
}: AsciiHalftoneImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = () => {
      if (cancelled) return
      const cellHeight = mode === "ascii" ? cell * GLYPH_ASPECT : cell
      const cols = Math.min(MAX_COLS, Math.max(1, Math.floor(img.naturalWidth / cell)))
      const rows = Math.max(1, Math.round((cols * img.naturalHeight * cell) / (img.naturalWidth * cellHeight)))

      // Sample the image down to one pixel per cell.
      const sampler = document.createElement("canvas")
      sampler.width = cols
      sampler.height = rows
      const sampleCtx = sampler.getContext("2d")
      const ctx = canvas.getContext("2d")
      if (!sampleCtx || !ctx) return
      sampleCtx.drawImage(img, 0, 0, cols, rows)
      const pixels = sampleCtx.getImageData(0, 0, cols, rows).data

      const cw = cell * OUTPUT_SCALE
      const ch = cellHeight * OUTPUT_SCALE
      canvas.width = cols * cw
      canvas.height = rows * ch
      ctx.fillStyle = paper
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = ink

      const chars = RAMPS[ramp]
      let advance = cw
      if (mode === "ascii") {
        ctx.font = ch + "px ui-monospace, Menlo, monospace"
        ctx.textBaseline = "top"
        // Fit the glyph's advance to the cell so columns line up on any font.
        advance = ctx.measureText("M").width
        ctx.save()
        ctx.scale(cw / advance, 1)
      }

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4
          const luma = (pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114) / 255
          const stretched = Math.min(1, Math.max(0, (luma - 0.5) * contrast + 0.5))
          // Dark pixels carry ink; transparent ones stay paper.
          const dark = (1 - stretched) * (pixels[i + 3] / 255)
          const density = invert ? 1 - dark : dark

          if (mode === "ascii") {
            const char = chars[Math.min(chars.length - 1, Math.floor(density * chars.length))]
            if (char !== " ") ctx.fillText(char, x * advance, y * ch)
          } else {
            const radius = Math.sqrt(density) * cw * 0.5 * 1.1
            if (radius < 0.3) continue
            ctx.beginPath()
            ctx.arc(x * cw + cw / 2, y * ch + ch / 2, radius, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      if (mode === "ascii") ctx.restore()
    }

    img.src = src
    return () => {
      cancelled = true
    }
  }, [src, mode, ramp, cell, contrast, invert, ink, paper])

  // The canvas keeps the image's aspect ratio; width is yours to set.
  return <canvas ref={canvasRef} className={className} style={{ width: "100%", height: "auto" }} />
}
`
}

export const AsciiUsageCode = `import { AsciiHalftoneImage } from "@/components/ascii-halftone-image"

export function Hero() {
  return <AsciiHalftoneImage src="/photo.jpg" className="mx-auto max-w-3xl rounded-2xl" />
}
`

export const AsciiUsageSteps = [
  "Copy the component below into your project, for example at components/ascii-halftone-image.tsx. It has no dependencies beyond React.",
  "Import it and give it a src. The canvas keeps the image's aspect ratio, so set its width through className.",
  "Override any prop to tune the look. The defaults are the settings you chose in the editor.",
] as const

const range = (r: { min: number; max: number }) => r.min + " to " + r.max

/** Pure: the props reference for `AsciiHalftoneImage`, with defaults taken from the editor's current settings. */
export function buildAsciiPropRows(s: AsciiComponentSettings): PropRow[] {
  return [
    { name: "src", type: "string", default: "required", description: "Image URL. Cross-origin images need CORS headers so the canvas can read their pixels." },
    { name: "mode", type: '"ascii" | "halftone"', default: JSON.stringify(s.mode), description: "Draw text characters or newspaper-style dots." },
    { name: "ramp", type: '"classic" | "blocks" | "minimal"', default: JSON.stringify(s.ramp), description: "Characters used from light to dark. Only applies in ascii mode." },
    { name: "cell", type: "number", default: String(s.cell), description: "Width of one cell in image pixels (" + range(AsciiRanges.cell) + "). Smaller cells give more detail and more of them, up to 220 columns." },
    { name: "contrast", type: "number", default: String(s.contrast), description: "Multiplier around mid-gray before conversion (" + range(AsciiRanges.contrast) + ")." },
    { name: "invert", type: "boolean", default: String(s.invert), description: "Swap ink and paper." },
    { name: "ink", type: "string", default: JSON.stringify(s.ink), description: "Color of the characters or dots, as a CSS color." },
    { name: "paper", type: "string", default: JSON.stringify(s.paper), description: "Background color, as a CSS color." },
    { name: "className", type: "string", default: "undefined", description: "Classes for the canvas. Width is up to you; height follows the image." },
  ]
}
