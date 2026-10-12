import * as React from "react"
import { CheckIcon, CopyIcon, DownloadIcon, ShuffleIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { DitherAvatar } from "@/components/ditherui/dither-avatar"
import { SiteHeader } from "@/components/site-header"
import { ControlGroup, ToolWorkspace, MoreTools } from "@/components/tool-shell"
import { ToolSpring } from "@/lib/tool-utils"
import {
  AvatarBackground,
  AvatarBackgroundFill,
  buildAvatarSvg,
  svgToPngDataUrl,
  type AvatarExportOptions,
} from "@/lib/dither-avatar-export"

const DEFAULT_NAME = "DitherUI"
const SHUFFLE_NAMES = ["Ada", "Linus", "Grace", "Turing", "Margaret", "Dennis", "Hedy", "Alan", "Radia", "Ken", "Barbara", "Tim", "Frances", "Guido", "Joan"] as const
const PREVIEW_AVATAR_PX = 260
const PREVIEW_CELL_PX = PREVIEW_AVATAR_PX / 8
const PADDING_RANGE = { min: 0, max: 4, default: 1.5 } as const
const PngSizes = [256, 512, 1024] as const
const COPIED_MS = 1500

const BackgroundLabels: Record<AvatarBackground, string> = {
  transparent: "Transparent",
  dark: "Dark",
  light: "Light",
}
const BackgroundOrder = [AvatarBackground.Transparent, AvatarBackground.Dark, AvatarBackground.Light] as const

export function DitherAvatarPage() {
  const [name, setName] = React.useState(DEFAULT_NAME)
  const [background, setBackground] = React.useState<AvatarBackground>(AvatarBackground.Dark)
  const [padding, setPadding] = React.useState<number>(PADDING_RANGE.default)
  const [rounded, setRounded] = React.useState(true)
  const [pngSize, setPngSize] = React.useState<(typeof PngSizes)[number]>(512)
  const [copied, setCopied] = React.useState(false)
  const previewRef = React.useRef<HTMLDivElement>(null)

  const seed = name.trim() || DEFAULT_NAME
  const options: AvatarExportOptions = { background, padding, rounded }

  const getSvg = () => {
    const svg = previewRef.current?.querySelector("svg")
    return svg ? buildAvatarSvg(svg, options) : null
  }

  const saveFile = (href: string, filename: string) => {
    const link = document.createElement("a")
    link.download = filename
    link.href = href
    link.click()
  }

  const handleDownloadPng = async () => {
    const svg = getSvg()
    if (!svg) return
    saveFile(await svgToPngDataUrl(svg, pngSize), `${seed}-avatar.png`)
  }

  const handleDownloadSvg = () => {
    const svg = getSvg()
    if (!svg) return
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    saveFile(url, `${seed}-avatar.svg`)
    URL.revokeObjectURL(url)
  }

  const handleCopySvg = async () => {
    const svg = getSvg()
    if (!svg) return
    await navigator.clipboard.writeText(svg)
    setCopied(true)
    window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  const handleShuffle = () => setName(SHUFFLE_NAMES[Math.floor(Math.random() * SHUFFLE_NAMES.length)])

  const fill = AvatarBackgroundFill[background]

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Dither Avatar Maker</h1>
        <ToolWorkspace
          preview={
            <>
              <div
                className={cn(
                  "absolute inset-4 rounded-xl",
                  "[background-image:conic-gradient(var(--muted)_25%,transparent_0_50%,var(--muted)_0_75%,transparent_0)] [background-size:20px_20px]"
                )}
              />
              <div
                ref={previewRef}
                className={cn("relative transition-colors duration-200", rounded ? "rounded-[22%]" : "rounded-none")}
                style={{ background: fill ?? "transparent", padding: padding * PREVIEW_CELL_PX }}
              >
                <DitherAvatar key={seed} name={seed} size={PREVIEW_AVATAR_PX} />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border bg-background/80 px-3 py-1 text-xs backdrop-blur">
                Dither Avatar Maker · hover the avatar
              </div>
            </>
          }
          controls={
            <>
              <ControlGroup title="Name or handle">
                <div className="flex gap-2">
                  <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Type a name…" maxLength={32} />
                  <motion.button
                    type="button"
                    aria-label="Shuffle name"
                    whileTap={{ rotate: 180, scale: 0.9 }}
                    transition={ToolSpring}
                    onClick={handleShuffle}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border hover:bg-muted"
                  >
                    <ShuffleIcon className="size-4" />
                  </motion.button>
                </div>
                <p className="text-xs text-muted-foreground">The same name always makes the same avatar.</p>
              </ControlGroup>

              <ControlGroup title="Background">
                <div className="flex gap-1 rounded-lg border p-1">
                  {BackgroundOrder.map((item) => (
                    <button key={item} type="button" onClick={() => setBackground(item)} className="relative flex-1 cursor-pointer rounded-md px-2 py-1.5 text-xs">
                      {background === item && (
                        <motion.span layoutId="dither-avatar-bg" className="absolute inset-0 rounded-md bg-primary" transition={ToolSpring} />
                      )}
                      <span className={cn("relative", background === item && "text-primary-foreground")}>{BackgroundLabels[item]}</span>
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Padding</span>
                    <span className="text-muted-foreground tabular-nums">{padding.toFixed(1)}</span>
                  </div>
                  <Slider min={PADDING_RANGE.min} max={PADDING_RANGE.max} step={0.5} value={[padding]} onValueChange={([value]) => setPadding(value)} />
                </div>
                <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm">
                  Rounded corners
                  <Switch checked={rounded} onCheckedChange={setRounded} />
                </label>
              </ControlGroup>

              <ControlGroup title="PNG size">
                <div className="grid grid-cols-3 gap-2">
                  {PngSizes.map((px) => (
                    <button
                      key={px}
                      type="button"
                      onClick={() => setPngSize(px)}
                      className={cn(
                        "cursor-pointer rounded-lg border px-2 py-1.5 text-xs transition-colors hover:bg-muted active:scale-[0.97]",
                        pngSize === px && "border-chart-1 text-chart-1"
                      )}
                    >
                      {px}px
                    </button>
                  ))}
                </div>
              </ControlGroup>
            </>
          }
          actions={
            <>
              <Button className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90" onClick={handleDownloadPng}>
                <DownloadIcon /> Download PNG
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={handleDownloadSvg}>
                  <DownloadIcon /> SVG
                </Button>
                <Button variant="outline" onClick={handleCopySvg}>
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
                      {copied ? "Copied" : "Copy SVG"}
                    </motion.span>
                  </AnimatePresence>
                </Button>
              </div>
            </>
          }
        />
        <MoreTools current="/tools/dither-avatar" />
      </main>
    </div>
  )
}
