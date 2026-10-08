import * as React from "react"
import { DownloadIcon, ImageUpIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { ColorField, CompareToggle, ControlGroup } from "@/components/tool-shell"
import { BrandInk, BrandPaper, CanvasFill, loadImageFile, ToolSpring } from "@/lib/tool-utils"
import { SiteHeader } from "@/components/site-header"
import { DitherAlgorithm, ditherPixels, parseHex } from "@/lib/dither-art"

const MAX_SOURCE_WIDTH = 1600
const PIXEL_SIZE_RANGE = { min: 1, max: 8, default: 3 } as const
const THRESHOLD_RANGE = { min: 20, max: 235, default: 128 } as const
const DEFAULT_INK = BrandInk
const DEFAULT_PAPER = BrandPaper

const AlgorithmLabels: Record<DitherAlgorithm, string> = {
  [DitherAlgorithm.FloydSteinberg]: "Floyd–Steinberg",
  [DitherAlgorithm.Atkinson]: "Atkinson",
  [DitherAlgorithm.Bayer]: "Bayer",
  [DitherAlgorithm.Threshold]: "Threshold",
}

const AlgorithmOrder = [
  DitherAlgorithm.FloydSteinberg,
  DitherAlgorithm.Atkinson,
  DitherAlgorithm.Bayer,
  DitherAlgorithm.Threshold,
] as const

const AlgorithmHints: Record<DitherAlgorithm, string> = {
  [DitherAlgorithm.FloydSteinberg]: "Smooth, classic",
  [DitherAlgorithm.Atkinson]: "High contrast, Mac-style",
  [DitherAlgorithm.Bayer]: "Crosshatch grid",
  [DitherAlgorithm.Threshold]: "Flat, graphic",
}

const ColorPresets = [
  { name: "Rose on cream", ink: "#f0706a", paper: "#fbe8a6" },
  { name: "DitherUI", ink: DEFAULT_INK, paper: DEFAULT_PAPER },
  { name: "Mono", ink: "#111111", paper: "#f4f1ea" },
  { name: "Terminal", ink: "#0b3d1e", paper: "#7dff9b" },
  { name: "Blueprint", ink: "#f2f6ff", paper: "#1d3fbf" },
  { name: "Sunset", ink: "#3b1055", paper: "#ffb36b" },
] as const

const spring = ToolSpring

export function DitherArtPage() {
  const [image, setImage] = React.useState<HTMLImageElement | null>(null)
  const [algorithm, setAlgorithm] = React.useState<DitherAlgorithm>(DitherAlgorithm.FloydSteinberg)
  const [pixelSize, setPixelSize] = React.useState<number>(PIXEL_SIZE_RANGE.default)
  const [threshold, setThreshold] = React.useState<number>(THRESHOLD_RANGE.default)
  const [invert, setInvert] = React.useState(false)
  const [ink, setInk] = React.useState(DEFAULT_INK)
  const [paper, setPaper] = React.useState(DEFAULT_PAPER)
  const [dragging, setDragging] = React.useState(false)
  const [showOriginal, setShowOriginal] = React.useState(false)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const loadFile = React.useCallback(async (file: File | undefined) => {
    const img = await loadImageFile(file)
    if (img) {
      setImage(img)
    }
  }, [])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!image || !canvas) return
    const scale = Math.min(1, MAX_SOURCE_WIDTH / image.naturalWidth) / pixelSize
    const width = Math.max(1, Math.round(image.naturalWidth * scale))
    const height = Math.max(1, Math.round(image.naturalHeight * scale))
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    if (showOriginal) {
      const fullScale = Math.min(1, MAX_SOURCE_WIDTH / image.naturalWidth)
      canvas.width = Math.round(image.naturalWidth * fullScale)
      canvas.height = Math.round(image.naturalHeight * fullScale)
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      return
    }
    ctx.drawImage(image, 0, 0, width, height)
    const source = ctx.getImageData(0, 0, width, height)
    const out = ditherPixels(source.data, width, height, {
      algorithm,
      threshold,
      invert,
      ink: parseHex(ink),
      paper: parseHex(paper),
    })
    ctx.putImageData(new ImageData(out, width, height), 0, 0)
  }, [image, algorithm, pixelSize, threshold, invert, ink, paper, showOriginal])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Upscale with nearest-neighbour so the saved file keeps the chunky pixels.
    const big = document.createElement("canvas")
    big.width = canvas.width * pixelSize
    big.height = canvas.height * pixelSize
    const ctx = big.getContext("2d")
    if (!ctx) return
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(canvas, 0, 0, big.width, big.height)
    const link = document.createElement("a")
    link.download = "dither-art.png"
    link.href = big.toDataURL("image/png")
    link.click()
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Dither Art</h1>

        <div className="@container"><div className="grid gap-6 @3xl:h-[calc(100svh-8rem)] @3xl:grid-cols-[1fr_320px]">
          <div
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              loadFile(event.dataTransfer.files[0])
            }}
            className={cn(
              "relative flex min-h-[28rem] items-center justify-center overflow-hidden rounded-2xl border bg-muted/40 p-4 transition-colors",
              !image && "border-dashed",
              dragging && "border-foreground bg-muted"
            )}
          >
            <canvas
              ref={canvasRef}
              className={cn(CanvasFill, !showOriginal && "[image-rendering:pixelated]", !image && "hidden")}
            />
            {image && <CompareToggle showOriginal={showOriginal} onChange={setShowOriginal} />}
            <AnimatePresence>
              {!image && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={spring}
                  onClick={() => inputRef.current?.click()}
                  className="flex cursor-pointer flex-col items-center gap-3 px-4 text-center text-sm text-muted-foreground"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl border bg-background">
                    <ImageUpIcon className="size-6" />
                  </span>
                  <span className="text-balance text-xl font-semibold tracking-tight text-foreground">
                    Turn any image into dithered pixel art
                  </span>
                  <span className="max-w-sm text-balance">
                    Drop an image here or click to choose one. Pick an algorithm, tweak the pixels and colors, then download a PNG. Runs in your browser — nothing is uploaded.
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => loadFile(event.target.files?.[0])}
            />
          </div>

          <div className="@3xl:relative">
          <div className="flex flex-col rounded-2xl border bg-card @3xl:absolute @3xl:inset-0 @3xl:overflow-hidden">
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">

            <ControlGroup title="Algorithm">
              <div className="grid grid-cols-2 gap-2">
                {AlgorithmOrder.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setAlgorithm(item)}
                    className={cn(
                      "relative cursor-pointer rounded-lg border px-3 py-2 text-left transition-colors active:scale-[0.97]",
                      algorithm !== item && "hover:bg-muted"
                    )}
                  >
                    {algorithm === item && (
                      <motion.span
                        layoutId="dither-art-algorithm"
                        className="absolute inset-0 rounded-lg bg-primary"
                        transition={spring}
                      />
                    )}
                    <span className={cn("relative block", algorithm === item && "text-primary-foreground")}>
                      <span className="block text-sm font-medium">{AlgorithmLabels[item]}</span>
                      <span className={cn("block text-xs", algorithm === item ? "text-primary-foreground/70" : "text-muted-foreground")}>
                        {AlgorithmHints[item]}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup title="Detail">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Pixel size</span>
                    <span className="text-muted-foreground tabular-nums">{pixelSize}px</span>
                  </div>
                  <Slider
                    min={PIXEL_SIZE_RANGE.min}
                    max={PIXEL_SIZE_RANGE.max}
                    step={1}
                    value={[pixelSize]}
                    onValueChange={([value]) => setPixelSize(value)}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Threshold</span>
                    <span className="text-muted-foreground tabular-nums">{threshold}</span>
                  </div>
                  <Slider
                    min={THRESHOLD_RANGE.min}
                    max={THRESHOLD_RANGE.max}
                    step={1}
                    value={[threshold]}
                    onValueChange={([value]) => setThreshold(value)}
                  />
                </div>
              </div>
            </ControlGroup>

            <ControlGroup title="Colors">
              <div className="flex flex-wrap gap-2">
                {ColorPresets.map((preset) => {
                  const active = preset.ink === ink && preset.paper === paper
                  return (
                    <motion.button
                      key={preset.name}
                      type="button"
                      aria-label={preset.name}
                      title={preset.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      transition={spring}
                      onClick={() => {
                        setInk(preset.ink)
                        setPaper(preset.paper)
                      }}
                      className={cn(
                        "relative size-8 cursor-pointer overflow-hidden rounded-full border ring-offset-2 ring-offset-card transition-shadow",
                        active && "ring-2 ring-foreground"
                      )}
                      style={{ background: `linear-gradient(135deg, ${preset.ink} 50%, ${preset.paper} 50%)` }}
                    />
                  )
                })}
              </div>
              <div className="flex gap-2">
                <ColorField label="Ink" value={ink} onChange={setInk} />
                <ColorField label="Paper" value={paper} onChange={setPaper} />
              </div>
              <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm">
                Invert
                <Switch checked={invert} onCheckedChange={setInvert} />
              </label>
            </ControlGroup>
            </div>
            <div className="space-y-2 border-t p-4">
              <Button
                  className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90"
                  disabled={!image || showOriginal}
                  onClick={handleDownload}
                >
                <DownloadIcon /> Download PNG
              </Button>
              {image && (
                <Button className="w-full" variant="ghost" onClick={() => inputRef.current?.click()}>
                  <ImageUpIcon /> Replace image
                </Button>
              )}
            </div>
          </div>
          </div>
        </div>
        </div>

      </main>
    </div>
  )
}
