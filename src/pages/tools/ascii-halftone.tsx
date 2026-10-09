import * as React from "react"
import { CheckIcon, CodeIcon, CopyIcon, DownloadIcon, ImageUpIcon, RotateCcwIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"
import { ToolCodeDialog } from "@/components/tool-code-dialog"
import { SiteHeader } from "@/components/site-header"
import { ControlGroup, ExploreLink, MoreTools, Segmented, SliderRow, ToolWorkspace } from "@/components/tool-shell"
import { CanvasFill, loadImageFile, ToolSpring } from "@/lib/tool-utils"
import sampleUrl from "@/assets/lake-sunrise.png"
import {
  AsciiRanges,
  buildAsciiText,
  buildDensityGrid,
  CharRamp,
  ConvertMode,
  dotRadius,
  GLYPH_ASPECT,
  pickChar,
  RampChars,
} from "@/lib/ascii-halftone"
import {
  AsciiComponentFilename,
  AsciiUsageCode,
  AsciiUsageSteps,
  buildAsciiComponentCode,
  buildAsciiPropRows,
} from "@/lib/ascii-component-code"

const MAX_COLS = 220
const OUTPUT_SCALE = 2
const COPIED_MS = 1500
const DEFAULT_CELL = 8
const DEFAULT_CONTRAST = 1.4

const ModeOrder = [ConvertMode.Ascii, ConvertMode.Halftone] as const
const ModeLabels: Record<ConvertMode, string> = {
  [ConvertMode.Ascii]: "ASCII text",
  [ConvertMode.Halftone]: "Halftone dots",
}

const RampOrder = [CharRamp.Classic, CharRamp.Blocks, CharRamp.Minimal] as const
const RampLabels: Record<CharRamp, string> = {
  [CharRamp.Classic]: "Classic",
  [CharRamp.Blocks]: "Blocks",
  [CharRamp.Minimal]: "Minimal",
}

const Looks = [
  { label: "Mint night", ink: "#34d399", paper: "#0c0c0c" },
  { label: "Newsprint", ink: "#1c1c1c", paper: "#e9e2d0" },
  { label: "Terminal", ink: "#7dff9b", paper: "#07130b" },
  { label: "Blueprint", ink: "#f2f6ff", paper: "#1d3fbf" },
  { label: "Rose cream", ink: "#f0706a", paper: "#fbe8a6" },
] as const

export function AsciiHalftonePage() {
  const [upload, setUpload] = React.useState<HTMLImageElement | null>(null)
  const [sample, setSample] = React.useState<HTMLImageElement | null>(null)
  const [mode, setMode] = React.useState<ConvertMode>(ConvertMode.Ascii)
  const [ramp, setRamp] = React.useState<CharRamp>(CharRamp.Classic)
  const [cell, setCell] = React.useState<number>(DEFAULT_CELL)
  const [contrast, setContrast] = React.useState<number>(DEFAULT_CONTRAST)
  const [invert, setInvert] = React.useState(false)
  const [ink, setInk] = React.useState<string>(Looks[0].ink)
  const [paper, setPaper] = React.useState<string>(Looks[0].paper)
  const [dragging, setDragging] = React.useState(false)
  const [codeOpen, setCodeOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const image = upload ?? sample

  React.useEffect(() => {
    const img = new Image()
    img.onload = () => setSample(img)
    img.src = sampleUrl
  }, [])

  const loadFile = React.useCallback(async (file: File | undefined) => {
    const img = await loadImageFile(file)
    if (img) setUpload(img)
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
  }, [grid, image, mode, ramp, cell, cellHeight, ink, paper])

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

  const codeSettings = { mode, ramp, cell, contrast, invert, ink, paper }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-balance text-3xl font-semibold tracking-tight">Image to ASCII &amp; Halftone</h1>
            <ExploreLink label="Explore DitherUI" size="sm" />
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Drop an image on the canvas or upload one, pick a look, then download the PNG or copy the text. Runs in your browser — nothing is uploaded.
          </p>
        </div>

        <ToolWorkspace
          hideScrollbar
          preview={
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
              className={cn("absolute inset-0 transition-opacity", dragging && "opacity-60")}
            >
              <canvas ref={canvasRef} className={CanvasFill} />
            </div>
          }
          controls={
            <>
              <ControlGroup title="Output">
                <Segmented value={mode} options={ModeOrder} labels={ModeLabels} onChange={setMode} />
                {mode === ConvertMode.Ascii && <Segmented value={ramp} options={RampOrder} labels={RampLabels} onChange={setRamp} />}
              </ControlGroup>

              <ControlGroup title="Look">
                <div className="flex flex-wrap gap-2">
                  {Looks.map((look) => (
                    <motion.button
                      key={look.label}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      transition={ToolSpring}
                      onClick={() => {
                        setInk(look.ink)
                        setPaper(look.paper)
                      }}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-xs transition-colors hover:bg-muted",
                        look.ink === ink && look.paper === paper && "border-chart-1 text-chart-1"
                      )}
                    >
                      <span
                        aria-hidden
                        className="size-4 rounded-full border"
                        style={{ background: `linear-gradient(135deg, ${look.ink} 50%, ${look.paper} 50%)` }}
                      />
                      {look.label}
                    </motion.button>
                  ))}
                </div>
              </ControlGroup>

              <ControlGroup title="Image">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => inputRef.current?.click()}>
                    <ImageUpIcon /> {upload ? "Replace image" : "Upload image"}
                  </Button>
                  {upload && (
                    <Button variant="ghost" size="sm" aria-label="Back to the sample image" onClick={() => setUpload(null)}>
                      <RotateCcwIcon />
                    </Button>
                  )}
                </div>
                <input ref={inputRef} type="file" accept="image/*" hidden onChange={(event) => loadFile(event.target.files?.[0])} />
              </ControlGroup>

              <ControlGroup title="Palette">
                <div className="space-y-3">
                  <ColorPicker label="Ink" value={ink} onValueChange={setInk} />
                  <ColorPicker label="Paper" value={paper} onValueChange={setPaper} />
                  <label className="flex cursor-pointer items-center justify-between text-sm">
                    Invert
                    <Switch checked={invert} onCheckedChange={setInvert} />
                  </label>
                </div>
              </ControlGroup>

              <ControlGroup title="Detail">
                <div className="space-y-4">
                  <SliderRow label="Cell size" value={cell} display={`${cell}px`} range={AsciiRanges.cell} onChange={setCell} />
                  <SliderRow label="Contrast" value={contrast} display={`${contrast.toFixed(1)}×`} range={AsciiRanges.contrast} onChange={setContrast} />
                </div>
              </ControlGroup>
            </>
          }
          actions={
            <>
              <Button className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90" onClick={() => setCodeOpen(true)}>
                <CodeIcon /> Get the code
              </Button>
              <Button variant="outline" className="w-full" disabled={!image} onClick={handleDownload}>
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
            </>
          }
        />

        <ToolCodeDialog
          open={codeOpen}
          onOpenChange={setCodeOpen}
          title="Use this in your project"
          description="One component, no package. Copy it and it renders with the settings you chose."
          steps={AsciiUsageSteps}
          usageCode={AsciiUsageCode}
          componentCode={buildAsciiComponentCode(codeSettings)}
          componentFilename={AsciiComponentFilename}
          props={buildAsciiPropRows(codeSettings)}
        />

        <MoreTools current="/tools/ascii-halftone" />
      </main>
    </div>
  )
}
