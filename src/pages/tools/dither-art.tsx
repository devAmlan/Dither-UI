import * as React from "react"
import { CodeIcon, DownloadIcon, ImageUpIcon, RotateCcwIcon } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ControlGroup, ExploreLink, MoreTools, Segmented, SliderRow, ToolWorkspace } from "@/components/tool-shell"
import { loadImageFile, ToolSpring } from "@/lib/tool-utils"
import { ToolCodeDialog } from "@/components/tool-code-dialog"
import { SiteHeader } from "@/components/site-header"
import { parseHex } from "@/lib/dither-art"
import { buildComponentCode, buildPropRows, ComponentFilename, UsageCode, UsageSteps } from "@/lib/dither-component-code"
import { DitherRanges, DitherType, FitMode, ditherImage, getFitRect } from "@/lib/dither-image"
import sampleUrl from "@/assets/lake-sunrise.png"

type DitherConfig = {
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

type Source = { image: CanvasImageSource; width: number; height: number }

const DefaultConfig: DitherConfig = {
  type: DitherType.Bayer8,
  size: 2,
  colorSteps: 2,
  scale: 1,
  brightness: 0,
  contrast: 1,
  fit: FitMode.Cover,
  back: "#000c38",
  front: "#94ffaf",
  highlight: "#eaff94",
  originalColors: false,
  inverted: false,
}

const Styles = [
  { label: "Mint night", config: DefaultConfig },
  { label: "Retro pop", config: { ...DefaultConfig, type: DitherType.Bayer4, size: 3, back: "#2b0f54", front: "#ff5fa2", highlight: "#ffe9a8" } },
  { label: "Newsprint", config: { ...DefaultConfig, type: DitherType.Bayer2, size: 2.5, contrast: 1.3, back: "#111111", front: "#8a8a82", highlight: "#f4f1ea" } },
  { label: "Film grain", config: { ...DefaultConfig, type: DitherType.Random, size: 1, back: "#000000", front: "#7a7a7a", highlight: "#ffffff" } },
  { label: "True color", config: { ...DefaultConfig, type: DitherType.Bayer4, colorSteps: 4, originalColors: true } },
] as const

const PatternOptions = [DitherType.Random, DitherType.Bayer2, DitherType.Bayer4, DitherType.Bayer8] as const
const PatternLabels: Record<DitherType, string> = {
  [DitherType.Random]: "Grain",
  [DitherType.Bayer2]: "Fine",
  [DitherType.Bayer4]: "Medium",
  [DitherType.Bayer8]: "Coarse",
}
const FitOptions = [FitMode.Cover, FitMode.Contain, FitMode.Fill] as const
const FitLabels: Record<FitMode, string> = { [FitMode.Cover]: "Cover", [FitMode.Contain]: "Contain", [FitMode.Fill]: "Stretch" }
const SizeRange = DitherRanges.size
const StepsRange = DitherRanges.colorSteps
const ScaleRange = DitherRanges.scale
const BrightnessRange = DitherRanges.brightness
const ContrastRange = DitherRanges.contrast
const MIN_STAGE_PX = 64
const CREDIT_TEXT = "ditherui.dev"
const CREDIT_HEIGHT_RATIO = 0.03

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-sm">
      {label}
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  )
}

export function DitherArtPage() {
  const [config, setConfig] = React.useState<DitherConfig>(DefaultConfig)
  const [upload, setUpload] = React.useState<Source | null>(null)
  const [sample, setSample] = React.useState<Source | null>(null)
  const [stage, setStage] = React.useState({ width: 0, height: 0 })
  const [codeOpen, setCodeOpen] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const [credit, setCredit] = React.useState(false)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const update = <K extends keyof DitherConfig>(key: K, value: DitherConfig[K]) => setConfig((current) => ({ ...current, [key]: value }))

  React.useEffect(() => {
    const img = new Image()
    img.onload = () => setSample({ image: img, width: img.naturalWidth, height: img.naturalHeight })
    img.src = sampleUrl
  }, [])

  React.useEffect(() => {
    const node = stageRef.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setStage({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const loadFile = React.useCallback(async (file: File | undefined) => {
    const img = await loadImageFile(file)
    if (img) setUpload({ image: img, width: img.naturalWidth, height: img.naturalHeight })
  }, [])

  React.useEffect(() => {
    const canvas = canvasRef.current
    const source = upload ?? sample
    if (!source || !canvas || stage.width < MIN_STAGE_PX) return
    const width = Math.max(1, Math.round(stage.width / config.size))
    const height = Math.max(1, Math.round(stage.height / config.size))
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return
    ctx.fillStyle = config.back
    ctx.fillRect(0, 0, width, height)
    const rect = getFitRect(config.fit, config.scale, source, { width, height })
    ctx.drawImage(source.image, rect.x, rect.y, rect.width, rect.height)
    const pixels = ctx.getImageData(0, 0, width, height)
    const out = ditherImage(pixels.data, width, height, {
      type: config.type,
      colorSteps: config.colorSteps,
      back: parseHex(config.back),
      front: parseHex(config.front),
      highlight: parseHex(config.highlight),
      originalColors: config.originalColors,
      inverted: config.inverted,
      brightness: config.brightness,
      contrast: config.contrast,
    })
    ctx.putImageData(new ImageData(out, width, height), 0, 0)
  }, [upload, sample, stage, config])

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Upscale with nearest-neighbour so the saved file keeps the chunky pixels.
    const big = document.createElement("canvas")
    big.width = Math.round(canvas.width * config.size)
    big.height = Math.round(canvas.height * config.size)
    const ctx = big.getContext("2d")
    if (!ctx) return
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(canvas, 0, 0, big.width, big.height)
    if (credit) {
      const fontPx = Math.max(10, Math.round(big.height * CREDIT_HEIGHT_RATIO))
      ctx.font = `${fontPx}px monospace`
      ctx.textAlign = "right"
      ctx.textBaseline = "bottom"
      ctx.fillStyle = config.front
      ctx.fillText(CREDIT_TEXT, big.width - fontPx, big.height - fontPx)
    }
    const link = document.createElement("a")
    link.download = "dither-art.png"
    link.href = big.toDataURL("image/png")
    link.click()
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-balance text-3xl font-semibold tracking-tight">Dither Art</h1>
            <ExploreLink label="Explore DitherUI" size="sm" />
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Drop an image on the canvas or upload one, pick a style, then download the PNG. Runs in your browser, so nothing is uploaded.
          </p>
        </div>

        <ToolWorkspace
          hideScrollbar
          preview={
            <div
              ref={stageRef}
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
              <canvas ref={canvasRef} className="size-full [image-rendering:pixelated]" />
            </div>
          }
          controls={
            <>
              <ControlGroup title="Style">
                <div className="flex flex-wrap gap-2">
                  {Styles.map((style) => {
                    const active = style.config.back === config.back && style.config.front === config.front && style.config.type === config.type
                    return (
                      <motion.button
                        key={style.label}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        transition={ToolSpring}
                        onClick={() => setConfig(style.config)}
                        className={cn(
                          "flex cursor-pointer items-center gap-2 rounded-full border py-1 pr-3 pl-1.5 text-xs transition-colors hover:bg-muted",
                          active && "border-chart-1 text-chart-1"
                        )}
                      >
                        <span
                          aria-hidden
                          className="size-4 rounded-full border"
                          style={{ background: `linear-gradient(135deg, ${style.config.back} 33%, ${style.config.front} 33% 66%, ${style.config.highlight} 66%)` }}
                        />
                        {style.label}
                      </motion.button>
                    )
                  })}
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
                  <ColorPicker label="Shadows" value={config.back} onValueChange={(hex) => update("back", hex)} />
                  <ColorPicker label="Midtones" value={config.front} onValueChange={(hex) => update("front", hex)} />
                  <ColorPicker label="Highlights" value={config.highlight} onValueChange={(hex) => update("highlight", hex)} />
                  <ToggleRow label="Keep image colors" checked={config.originalColors} onChange={(checked) => update("originalColors", checked)} />
                  <ToggleRow label="Invert" checked={config.inverted} onChange={(checked) => update("inverted", checked)} />
                  <ToggleRow label="Add ditherui.dev credit to PNG" checked={credit} onChange={setCredit} />
                </div>
              </ControlGroup>

              <ControlGroup title="Pattern">
                <Segmented value={config.type} options={PatternOptions} labels={PatternLabels} onChange={(value) => update("type", value)} />
                <div className="space-y-4">
                  <SliderRow label="Pixel size" value={config.size} display={`${config.size.toFixed(1)}px`} range={SizeRange} onChange={(value) => update("size", value)} />
                  <SliderRow label="Tone levels" value={config.colorSteps} display={String(config.colorSteps)} range={StepsRange} onChange={(value) => update("colorSteps", value)} />
                </div>
              </ControlGroup>

              <ControlGroup title="Adjust">
                <div className="space-y-4">
                  <SliderRow label="Brightness" value={config.brightness} display={`${Math.round(config.brightness * 100)}%`} range={BrightnessRange} onChange={(value) => update("brightness", value)} />
                  <SliderRow label="Contrast" value={config.contrast} display={config.contrast.toFixed(2)} range={ContrastRange} onChange={(value) => update("contrast", value)} />
                  <SliderRow label="Zoom" value={config.scale} display={`${config.scale.toFixed(2)}×`} range={ScaleRange} onChange={(value) => update("scale", value)} />
                </div>
                <Segmented value={config.fit} options={FitOptions} labels={FitLabels} onChange={(value) => update("fit", value)} />
              </ControlGroup>
            </>
          }
          actions={
            <>
              <Button className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90" onClick={() => setCodeOpen(true)}>
                <CodeIcon /> Get the code
              </Button>
              <Button variant="outline" className="w-full" onClick={handleDownload}>
                <DownloadIcon /> Download PNG
              </Button>
            </>
          }
        />

        <ToolCodeDialog
          open={codeOpen}
          onOpenChange={setCodeOpen}
          title="Use this in your project"
          description="One component, no package. Copy it and it renders with the settings you chose."
          steps={UsageSteps}
          usageCode={UsageCode}
          componentCode={buildComponentCode(config)}
          componentFilename={ComponentFilename}
          props={buildPropRows(config)}
        />

        <MoreTools current="/tools/dither-art" />
      </main>
    </div>
  )
}
