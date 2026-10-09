import * as React from "react"
import { ArrowLeftRightIcon, CheckIcon, CodeIcon, DownloadIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { SiteHeader } from "@/components/site-header"
import { ColorField, ControlGroup, LibraryCard, ToolWorkspace, MoreTools } from "@/components/tool-shell"
import { CanvasFill, ToolSpring } from "@/lib/tool-utils"
import { parseHex } from "@/lib/dither-art"
import {
  buildCssGradient,
  buildGradientPixels,
  GradientShape,
  GradientStyle,
} from "@/lib/dither-gradient"

const SizePresets = [
  { label: "1920 × 1080", width: 1920, height: 1080 },
  { label: "1200 × 630 (OG)", width: 1200, height: 630 },
  { label: "1080 × 1080", width: 1080, height: 1080 },
  { label: "1080 × 1920", width: 1080, height: 1920 },
] as const

const StyleLabels: Record<GradientStyle, string> = {
  [GradientStyle.Bayer]: "Bayer",
  [GradientStyle.Noise]: "Noise",
  [GradientStyle.Bands]: "Bands",
}
const StyleOrder = [GradientStyle.Bayer, GradientStyle.Noise, GradientStyle.Bands] as const

const ShapeLabels: Record<GradientShape, string> = {
  [GradientShape.Linear]: "Linear",
  [GradientShape.Radial]: "Radial",
}
const ShapeOrder = [GradientShape.Linear, GradientShape.Radial] as const

const ColorPresets = [
  { name: "DitherUI", from: "#0c0c0c", to: "#34d399" },
  { name: "Sunset", from: "#3b1055", to: "#ffb36b" },
  { name: "Blueprint", from: "#0b1d6e", to: "#f2f6ff" },
  { name: "Rose", from: "#2a0a14", to: "#f0706a" },
  { name: "Mono", from: "#111111", to: "#f4f1ea" },
] as const

const PIXEL_RANGE = { min: 1, max: 12, default: 4 } as const
const ANGLE_RANGE = { min: 0, max: 360, default: 135 } as const
const NOISE_SEED = 7
const COPIED_MS = 1500

const CopyKind = { Css: "css", Tailwind: "tailwind" } as const
type CopyKind = (typeof CopyKind)[keyof typeof CopyKind]

export function DitherGradientPage() {
  const [size, setSize] = React.useState<(typeof SizePresets)[number]>(SizePresets[0])
  const [style, setStyle] = React.useState<GradientStyle>(GradientStyle.Bayer)
  const [shape, setShape] = React.useState<GradientShape>(GradientShape.Linear)
  const [angle, setAngle] = React.useState<number>(ANGLE_RANGE.default)
  const [pixel, setPixel] = React.useState<number>(PIXEL_RANGE.default)
  const [from, setFrom] = React.useState<string>(ColorPresets[0].from)
  const [to, setTo] = React.useState<string>(ColorPresets[0].to)
  const [copied, setCopied] = React.useState<CopyKind | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const width = Math.ceil(size.width / pixel)
    const height = Math.ceil(size.height / pixel)
    canvas.width = width
    canvas.height = height
    const pixels = buildGradientPixels(width, height, {
      from: parseHex(from),
      to: parseHex(to),
      shape,
      angle,
      style,
      seed: NOISE_SEED,
    })
    ctx.putImageData(new ImageData(pixels, width, height), 0, 0)
  }, [size, pixel, from, to, shape, angle, style])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const big = document.createElement("canvas")
    big.width = size.width
    big.height = size.height
    const ctx = big.getContext("2d")
    if (!ctx) return
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(canvas, 0, 0, size.width, size.height)
    const link = document.createElement("a")
    link.download = "dither-gradient.png"
    link.href = big.toDataURL("image/png")
    link.click()
  }

  const handleCopy = async (kind: CopyKind) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dataUrl = canvas.toDataURL("image/png")
    const smooth = buildCssGradient(from, to, shape, angle)
    const text =
      kind === CopyKind.Css
        ? `/* smooth fallback: background: ${smooth}; */\nbackground-color: ${from};\nbackground-image: url("${dataUrl}");\nbackground-size: cover;\nimage-rendering: pixelated;`
        : `bg-[url('${dataUrl}')] bg-cover [image-rendering:pixelated]`
    await navigator.clipboard.writeText(text)
    setCopied(kind)
    window.setTimeout(() => setCopied(null), COPIED_MS)
  }

  const copyButton = (kind: CopyKind, label: string) => (
    <Button className="w-full" variant="outline" onClick={() => handleCopy(kind)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied === kind ? "done" : "idle"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.12 }}
          className="flex items-center gap-2"
        >
          {copied === kind ? <CheckIcon /> : <CodeIcon />}
          {copied === kind ? "Copied" : label}
        </motion.span>
      </AnimatePresence>
    </Button>
  )

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Dither Gradient Generator</h1>
        <ToolWorkspace
          preview={
            <div className="flex size-full flex-col gap-4">
              <div className="space-y-1 px-1">
                <h2 className="text-balance text-xl font-semibold tracking-tight">Dither Gradient Generator</h2>
                <p className="max-w-md text-sm text-muted-foreground">
                  Pick two colors, a direction and a dither style. Download a PNG or copy the CSS and Tailwind.
                </p>
              </div>
              <div className="relative min-h-48 flex-1">
                <canvas ref={canvasRef} className={cn(CanvasFill, "inset-0 h-full w-full [image-rendering:pixelated]")} />
                <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border bg-background/80 px-3 py-1 text-xs backdrop-blur">
                  {size.label}
                </div>
              </div>
              <LibraryCard inline />
            </div>
          }
          controls={
            <>
              <ControlGroup title="Style">
                <div className="flex gap-1 rounded-lg border p-1">
                  {StyleOrder.map((item) => (
                    <button key={item} type="button" onClick={() => setStyle(item)} className="relative flex-1 cursor-pointer rounded-md px-2 py-1.5 text-sm">
                      {style === item && (
                        <motion.span layoutId="dither-gradient-style" className="absolute inset-0 rounded-md bg-primary" transition={ToolSpring} />
                      )}
                      <span className={cn("relative", style === item && "text-primary-foreground")}>{StyleLabels[item]}</span>
                    </button>
                  ))}
                </div>
                <div className="flex gap-1 rounded-lg border p-1">
                  {ShapeOrder.map((item) => (
                    <button key={item} type="button" onClick={() => setShape(item)} className="relative flex-1 cursor-pointer rounded-md px-2 py-1.5 text-sm">
                      {shape === item && (
                        <motion.span layoutId="dither-gradient-shape" className="absolute inset-0 rounded-md bg-muted" transition={ToolSpring} />
                      )}
                      <span className="relative">{ShapeLabels[item]}</span>
                    </button>
                  ))}
                </div>
              </ControlGroup>

              <ControlGroup title="Detail">
                <div className="space-y-4">
                  {shape === GradientShape.Linear && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Direction</span>
                        <span className="text-muted-foreground tabular-nums">{angle}°</span>
                      </div>
                      <Slider min={ANGLE_RANGE.min} max={ANGLE_RANGE.max} step={5} value={[angle]} onValueChange={([value]) => setAngle(value)} />
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Pixel size</span>
                      <span className="text-muted-foreground tabular-nums">{pixel}px</span>
                    </div>
                    <Slider min={PIXEL_RANGE.min} max={PIXEL_RANGE.max} step={1} value={[pixel]} onValueChange={([value]) => setPixel(value)} />
                  </div>
                </div>
              </ControlGroup>

              <ControlGroup title="Colors">
                <div className="flex flex-wrap gap-2">
                  {ColorPresets.map((preset) => (
                    <motion.button
                      key={preset.name}
                      type="button"
                      aria-label={preset.name}
                      title={preset.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      transition={ToolSpring}
                      onClick={() => {
                        setFrom(preset.from)
                        setTo(preset.to)
                      }}
                      className={cn(
                        "size-8 cursor-pointer rounded-full border ring-offset-2 ring-offset-card transition-shadow",
                        preset.from === from && preset.to === to && "ring-2 ring-foreground"
                      )}
                      style={{ background: `linear-gradient(135deg, ${preset.from} 50%, ${preset.to} 50%)` }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <ColorField label="From" value={from} onChange={setFrom} />
                  <motion.button
                    type="button"
                    aria-label="Swap colors"
                    whileTap={{ rotate: 180, scale: 0.9 }}
                    transition={ToolSpring}
                    onClick={() => {
                      setFrom(to)
                      setTo(from)
                    }}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border hover:bg-muted"
                  >
                    <ArrowLeftRightIcon className="size-4" />
                  </motion.button>
                  <ColorField label="To" value={to} onChange={setTo} />
                </div>
              </ControlGroup>

              <ControlGroup title="Export size">
                <div className="grid grid-cols-2 gap-2">
                  {SizePresets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSize(preset)}
                      className={cn(
                        "cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition-colors hover:bg-muted active:scale-[0.97]",
                        size.label === preset.label && "border-chart-1 text-chart-1"
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </ControlGroup>
            </>
          }
          actions={
            <>
              <Button className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90" onClick={handleDownload}>
                <DownloadIcon /> Download PNG
              </Button>
              <div className="grid grid-cols-2 gap-2">
                {copyButton(CopyKind.Css, "Copy CSS")}
                {copyButton(CopyKind.Tailwind, "Copy Tailwind")}
              </div>
            </>
          }
        />
        <MoreTools current="/tools/dither-gradient" />
      </main>
    </div>
  )
}
