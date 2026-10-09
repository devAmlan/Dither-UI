import type { PropRow } from "@/lib/tool-code"
import { DitherRanges, type DitherType, type FitMode } from "@/lib/dither-image"

export type DitherComponentSettings = {
  type: DitherType
  size: number
  colorSteps: number
  scale: number
  brightness: number
  contrast: number
  fit: FitMode
  back: string
  front: string
  highlight: string
  originalColors: boolean
  inverted: boolean
}

export const ComponentFilename = "components/dithered-image.tsx"

/** Pure: the standalone, dependency-free `DitheredImage` component with the editor's settings as prop defaults. */
export function buildComponentCode(s: DitherComponentSettings) {
  return `"use client"

import { useEffect, useRef } from "react"

type Rgb = [number, number, number]

type DitheredImageProps = {
  src: string
  type?: "random" | "2x2" | "4x4" | "8x8"
  /** Size of one dither cell in screen pixels. */
  size?: number
  /** Tone steps between shadows and highlights. */
  colorSteps?: number
  scale?: number
  brightness?: number
  contrast?: number
  fit?: "cover" | "contain" | "fill"
  colorBack?: string
  colorFront?: string
  colorHighlight?: string
  originalColors?: boolean
  inverted?: boolean
  className?: string
}

function buildBayer(side: number) {
  let matrix = [0]
  for (let size = 1; size < side; size *= 2) {
    const next = size * 2
    const out = new Array<number>(next * next)
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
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

const BAYER = { "2x2": buildBayer(2), "4x4": buildBayer(4), "8x8": buildBayer(8) }

function hashNoise(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function hexToRgb(hex: string): Rgb {
  const value = parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]

export function DitheredImage({
  src,
  type = ${JSON.stringify(s.type)},
  size = ${s.size},
  colorSteps = ${s.colorSteps},
  scale = ${s.scale},
  brightness = ${s.brightness},
  contrast = ${s.contrast},
  fit = ${JSON.stringify(s.fit)},
  colorBack = ${JSON.stringify(s.back)},
  colorFront = ${JSON.stringify(s.front)},
  colorHighlight = ${JSON.stringify(s.highlight)},
  originalColors = ${s.originalColors},
  inverted = ${s.inverted},
  className,
}: DitheredImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const img = new Image()
    img.crossOrigin = "anonymous"
    let frame = 0

    const render = () => {
      const width = Math.max(1, Math.round(wrap.clientWidth / size))
      const height = Math.max(1, Math.round(wrap.clientHeight / size))
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext("2d", { willReadFrequently: true })
      if (!ctx) return

      // Fit the image, then zoom about the center.
      const sx = width / img.naturalWidth
      const sy = height / img.naturalHeight
      const [fx, fy] =
        fit === "fill" ? [sx, sy] : fit === "cover" ? [Math.max(sx, sy), Math.max(sx, sy)] : [Math.min(sx, sy), Math.min(sx, sy)]
      const drawW = img.naturalWidth * fx * scale
      const drawH = img.naturalHeight * fy * scale
      ctx.fillStyle = colorBack
      ctx.fillRect(0, 0, width, height)
      ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH)

      const steps = Math.max(1, Math.round(colorSteps))
      const back = hexToRgb(colorBack)
      const front = hexToRgb(colorFront)
      const highlight = hexToRgb(colorHighlight)
      const palette = Array.from({ length: steps + 1 }, (_, level) => {
        const p = level / steps
        return p < 0.5 ? mix(back, front, p * 2) : mix(front, highlight, (p - 0.5) * 2)
      })
      const quantise = (value: number, threshold: number) =>
        Math.min(steps, Math.max(0, Math.floor(value * steps + threshold)))

      const pixels = ctx.getImageData(0, 0, width, height)
      const data = pixels.data
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = (y * width + x) * 4
          const threshold =
            type === "random" ? hashNoise(x, y) : BAYER[type].thresholds[(y % BAYER[type].side) * BAYER[type].side + (x % BAYER[type].side)]
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]].map((c) => {
            const tone = (inverted ? 255 - c : c) / 255
            return Math.min(1, Math.max(0, (tone - 0.5) * contrast + 0.5 + brightness))
          })
          if (originalColors) {
            data[i] = (quantise(r, threshold) / steps) * 255
            data[i + 1] = (quantise(g, threshold) / steps) * 255
            data[i + 2] = (quantise(b, threshold) / steps) * 255
          } else {
            const color = palette[quantise(r * 0.299 + g * 0.587 + b * 0.114, threshold)]
            data[i] = color[0]
            data[i + 1] = color[1]
            data[i + 2] = color[2]
          }
          data[i + 3] = 255
        }
      }
      ctx.putImageData(pixels, 0, 0)
    }

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(render)
    })
    img.onload = () => observer.observe(wrap)
    img.src = src
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [src, type, size, colorSteps, scale, brightness, contrast, fit, colorBack, colorFront, colorHighlight, originalColors, inverted])

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="size-full [image-rendering:pixelated]" />
    </div>
  )
}
`
}

export const UsageCode = `import { DitheredImage } from "@/components/dithered-image"

export function Hero() {
  return <DitheredImage src="/photo.jpg" className="h-[420px] w-full overflow-hidden rounded-2xl" />
}
`


const range = (r: { min: number; max: number }) => `${r.min} to ${r.max}`

/** Pure: the props reference for `DitheredImage`, with defaults taken from the editor's current settings. */
export function buildPropRows(s: DitherComponentSettings): PropRow[] {
  return [
    { name: "src", type: "string", default: "required", description: "Image URL. Cross-origin images need CORS headers so the canvas can read their pixels." },
    { name: "type", type: '"random" | "2x2" | "4x4" | "8x8"', default: JSON.stringify(s.type), description: "Dither pattern. random is film grain; 2x2 to 8x8 are ordered grids, and larger grids give smoother tones." },
    { name: "size", type: "number", default: String(s.size), description: `Size of one dither cell in screen pixels (${range(DitherRanges.size)}).` },
    { name: "colorSteps", type: "number", default: String(s.colorSteps), description: `Tone steps between shadows and highlights, a whole number from ${range(DitherRanges.colorSteps)}.` },
    { name: "colorBack", type: "string", default: JSON.stringify(s.back), description: "Shadow color as a #rrggbb hex. Ignored when originalColors is on." },
    { name: "colorFront", type: "string", default: JSON.stringify(s.front), description: "Midtone color as a #rrggbb hex. Ignored when originalColors is on." },
    { name: "colorHighlight", type: "string", default: JSON.stringify(s.highlight), description: "Highlight color as a #rrggbb hex. Set it equal to colorFront for a classic two-color look." },
    { name: "originalColors", type: "boolean", default: String(s.originalColors), description: "Keep the image's own colors, dithering each channel instead of mapping brightness onto the palette." },
    { name: "inverted", type: "boolean", default: String(s.inverted), description: "Flip the image's brightness before dithering." },
    { name: "brightness", type: "number", default: String(s.brightness), description: `Added to every channel before dithering (${range(DitherRanges.brightness)}).` },
    { name: "contrast", type: "number", default: String(s.contrast), description: `Multiplier around mid-gray before dithering; 1 leaves the image alone (${range(DitherRanges.contrast)}).` },
    { name: "scale", type: "number", default: String(s.scale), description: `Zoom about the center of the image (${range(DitherRanges.scale)}).` },
    { name: "fit", type: '"cover" | "contain" | "fill"', default: JSON.stringify(s.fit), description: "How the image fills its box. cover crops, contain letterboxes in colorBack, fill stretches." },
    { name: "className", type: "string", default: "undefined", description: "Classes for the wrapper. Give it a width and height; the canvas fills it and re-renders when it resizes." },
  ]
}

export const UsageSteps = [
  "Copy the component below into your project, for example at components/dithered-image.tsx. It has no dependencies beyond React.",
  "Import it and give it a src and a sized wrapper through className.",
  "Override any prop to tune the look. The defaults are the settings you chose in the editor.",
] as const
