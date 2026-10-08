import * as React from "react"
import { CheckIcon, CopyIcon, DownloadIcon, ImageUpIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { SiteHeader } from "@/components/site-header"
import { ColorField, CompareToggle, ControlGroup } from "@/components/tool-shell"
import { BrandInk, BrandPaper, CanvasFill, loadImageFile, ToolSpring } from "@/lib/tool-utils"
import {
  buildAsciiText,
  buildDensityGrid,
  CharRamp,
  ConvertMode,
  dotRadius,
  GLYPH_ASPECT,
  pickChar,
  RampChars,
} from "@/lib/ascii-halftone"

const MAX_COLS = 220
const OUTPUT_SCALE = 2
const CELL_RANGE = { min: 4, max: 20, default: 8 } as const
const CONTRAST_RANGE = { min: 0.5, max: 3, default: 1.4 } as const
const COPIED_MS = 1500
const DEFAULT_INK = BrandInk
const DEFAULT_PAPER = BrandPaper

const ModeLabels: Record<ConvertMode, string> = {
  [ConvertMode.Ascii]: "ASCII",
  [ConvertMode.Halftone]: "Halftone",
}

const ModeHints: Record<ConvertMode, string> = {
  [ConvertMode.Ascii]: "Text characters",
  [ConvertMode.Halftone]: "Newspaper dots",
}

const RampLabels: Record<CharRamp, string> = {
  [CharRamp.Classic]: "Classic",
  [CharRamp.Blocks]: "Blocks",
  [CharRamp.Minimal]: "Minimal",
}

const ColorPresets = [
  { name: "DitherUI", ink: DEFAULT_INK, paper: DEFAULT_PAPER },
  { name: "Mono", ink: "#111111", paper: "#f4f1ea" },
  { name: "Terminal", ink: "#7dff9b", paper: "#07130b" },
  { name: "Newsprint", ink: "#1c1c1c", paper: "#e9e2d0" },
  { name: "Rose on cream", ink: "#f0706a", paper: "#fbe8a6" },
  { name: "Blueprint", ink: "#f2f6ff", paper: "#1d3fbf" },
] as const

const ModeOrder = [ConvertMode.Ascii, ConvertMode.Halftone] as const
const RampOrder = [CharRamp.Classic, CharRamp.Blocks, CharRamp.Minimal] as const

export function AsciiHalftonePage() {
  const [image, setImage] = React.useState<HTMLImageElement | null>(null)
  const [mode, setMode] = React.useState<ConvertMode>(ConvertMode.Ascii)
  const [ramp, setRamp] = React.useState<CharRamp>(CharRamp.Classic)
  const [cell, setCell] = React.useState<number>(CELL_RANGE.default)
  const [contrast, setContrast] = React.useState<number>(CONTRAST_RANGE.default)
  const [invert, setInvert] = React.useState(false)
  const [ink, setInk] = React.useState(DEFAULT_INK)
  const [paper, setPaper] = React.useState(DEFAULT_PAPER)
  const [dragging, setDragging] = React.useState(false)
  const [showOriginal, setShowOriginal] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const loadFile = React.useCallback(async (file: File | undefined) => {
    const img = await loadImageFile(file)
    if (img) {
      setImage(img)
    }
  }, [])

  const cellHeight = mode === ConvertMode.Ascii ? cell * GLYPH_ASPECT : cell

  const grid = React.useMemo(() => {
    if (!image) return null
    const cols = Math.min(MAX_COLS, Math.max(1, Math.floor(image.naturalWidth / cell)))
    const rows = Math.max(1, Math.round((cols * image.naturalHeight * cell) / (image.naturalWidth * cellHeight)))
    const sampler = document.createElement("canvas")
    sampler.width = cols
    sampler.height = rows
    const ctx = sampler.getContext("2d")
    if (!ctx) return null
    ctx.drawImage(image, 0, 0, cols, rows)
    return buildDensityGrid(ctx.getImageData(0, 0, cols, rows).data, cols, rows, contrast, invert)
  }, [image, cell, cellHeight, contrast, invert])

  const text = React.useMemo(
    () => (grid && mode === ConvertMode.Ascii ? buildAsciiText(grid, RampChars[ramp]) : ""),
    [grid, mode, ramp]
  )

  React.useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !grid || !image) return
    const cw = cell * OUTPUT_SCALE
    const ch = cellHeight * OUTPUT_SCALE
    canvas.width = grid.cols * cw
    canvas.height = grid.rows * ch
    if (showOriginal) {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      return
    }
    ctx.fillStyle = paper
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = ink
    const chars = RampChars[ramp]
    let advance = cw
    if (mode === ConvertMode.Ascii) {
      ctx.font = `${ch}px ui-monospace, Menlo, monospace`
      ctx.textBaseline = "top"
      // Fit the glyph's advance to the cell so columns line up on any font.
      advance = ctx.measureText("M").width
      ctx.save()
      ctx.scale(cw / advance, 1)
    }
    for (let y = 0; y < grid.rows; y += 1) {
      for (let x = 0; x < grid.cols; x += 1) {
        const density = grid.values[y * grid.cols + x]
        if (mode === ConvertMode.Ascii) {
          const char = pickChar(chars, density)
          if (char !== " ") ctx.fillText(char, x * advance, y * ch)
        } else {
          const radius = dotRadius(density, cw)
          if (radius < 0.3) continue
          ctx.beginPath()
          ctx.arc(x * cw + cw / 2, y * ch + ch / 2, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    if (mode === ConvertMode.Ascii) ctx.restore()
  }, [grid, image, mode, ramp, cell, cellHeight, ink, paper, showOriginal])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = `${mode}-art.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Image to ASCII &amp; Halftone</h1>

        <div className="@container">
          <div className="grid gap-6 @3xl:h-[calc(100svh-8rem)] @3xl:grid-cols-[1fr_320px]">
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
              <canvas ref={canvasRef} className={cn(CanvasFill, !image && "hidden")} />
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
                    transition={ToolSpring}
                    onClick={() => inputRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center gap-3 px-4 text-center text-sm text-muted-foreground"
                  >
                    <span className="flex size-12 items-center justify-center rounded-2xl border bg-background">
                      <ImageUpIcon className="size-6" />
                    </span>
                    <span className="text-balance text-xl font-semibold tracking-tight text-foreground">
                      Turn any image into ASCII or halftone art
                    </span>
                    <span className="max-w-sm text-balance">
                      Drop an image here or click to choose one. Pick a style, tweak it, then download a PNG or copy the text. Runs in your browser — nothing is uploaded.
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

              <ControlGroup title="Style">
                <div className="grid grid-cols-2 gap-2">
                  {ModeOrder.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setMode(item)}
                      className={cn(
                        "relative cursor-pointer rounded-lg border px-3 py-2 text-left transition-colors active:scale-[0.97]",
                        mode !== item && "hover:bg-muted"
                      )}
                    >
                      {mode === item && (
                        <motion.span
                          layoutId="ascii-halftone-mode"
                          className="absolute inset-0 rounded-lg bg-primary"
                          transition={ToolSpring}
                        />
                      )}
                      <span className={cn("relative block", mode === item && "text-primary-foreground")}>
                        <span className="block text-sm font-medium">{ModeLabels[item]}</span>
                        <span className={cn("block text-xs", mode === item ? "text-primary-foreground/70" : "text-muted-foreground")}>
                          {ModeHints[item]}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
                {mode === ConvertMode.Ascii && (
                  <div className="flex gap-1 rounded-lg border p-1">
                    {RampOrder.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setRamp(item)}
                        className="relative flex-1 cursor-pointer rounded-md px-2 py-1 text-xs"
                      >
                        {ramp === item && (
                          <motion.span
                            layoutId="ascii-halftone-ramp"
                            className="absolute inset-0 rounded-md bg-muted"
                            transition={ToolSpring}
                          />
                        )}
                        <span className="relative">{RampLabels[item]}</span>
                      </button>
                    ))}
                  </div>
                )}
              </ControlGroup>

              <ControlGroup title="Detail">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Cell size</span>
                      <span className="text-muted-foreground tabular-nums">{cell}px</span>
                    </div>
                    <Slider min={CELL_RANGE.min} max={CELL_RANGE.max} step={1} value={[cell]} onValueChange={([value]) => setCell(value)} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Contrast</span>
                      <span className="text-muted-foreground tabular-nums">{contrast.toFixed(1)}×</span>
                    </div>
                    <Slider
                      min={CONTRAST_RANGE.min}
                      max={CONTRAST_RANGE.max}
                      step={0.1}
                      value={[contrast]}
                      onValueChange={([value]) => setContrast(value)}
                    />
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
                        setInk(preset.ink)
                        setPaper(preset.paper)
                      }}
                      className={cn(
                        "size-8 cursor-pointer rounded-full border ring-offset-2 ring-offset-card transition-shadow",
                        preset.ink === ink && preset.paper === paper && "ring-2 ring-foreground"
                      )}
                      style={{ background: `linear-gradient(135deg, ${preset.ink} 50%, ${preset.paper} 50%)` }}
                    />
                  ))}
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
                {mode === ConvertMode.Ascii && (
                  <Button className="w-full" variant="outline" disabled={!image} onClick={handleCopy}>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "done" : "idle"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.12 }}
                        className="flex items-center gap-2"
                      >
                        {copied ? <CheckIcon /> : <CopyIcon />}
                        {copied ? "Copied" : "Copy as text"}
                      </motion.span>
                    </AnimatePresence>
                  </Button>
                )}
                {image && (
                  <Button className="w-full" variant="ghost" onClick={() => inputRef.current?.click()}>
                    <ImageUpIcon /> Use your own image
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
