import * as React from "react"
import { ArrowRightIcon, CheckIcon, CodeIcon, CopyIcon } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { SiteHeader } from "@/components/site-header"
import { ColorField, ControlGroup, LibraryCard, SliderRow, ToolWorkspace } from "@/components/tool-shell"
import { ToolSpring } from "@/lib/tool-utils"
import {
  buildPreviewStyle,
  buildReactCode,
  buildTailwindClasses,
  ButtonPreset,
  ButtonPresetOrder,
  ButtonPresets,
  shade,
  type ButtonConfig,
} from "@/lib/button-playground"

const ColorSwatches = ["#e11d48", "#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#18181b"] as const
const COPIED_MS = 1500

const CopyKind = { React: "react", Tailwind: "tailwind" } as const
type CopyKind = (typeof CopyKind)[keyof typeof CopyKind]

function SwitchRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm">
      {label}
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  )
}

export function ButtonPlaygroundPage() {
  const [preset, setPreset] = React.useState<ButtonPreset>(ButtonPreset.Emboss)
  const [config, setConfig] = React.useState<ButtonConfig>(ButtonPresets.emboss.config)
  const [copied, setCopied] = React.useState<CopyKind | null>(null)

  const update = <K extends keyof ButtonConfig>(key: K, value: ButtonConfig[K]) =>
    setConfig((current) => ({ ...current, [key]: value }))

  const style = buildPreviewStyle(config)
  const code = buildReactCode(config)
  const stitchRadius = Math.max(0, config.radius - config.borderWidth)
  const hoverMotion = {
    y: -config.hoverLift,
    scale: config.hoverScale,
    filter: "brightness(1.1)",
  }

  const handleCopy = async (kind: CopyKind) => {
    await navigator.clipboard.writeText(kind === CopyKind.React ? code : buildTailwindClasses(config))
    setCopied(kind)
    window.setTimeout(() => setCopied(null), COPIED_MS)
  }

  const copyButton = (kind: CopyKind, label: string, primary: boolean) => (
    <Button
      variant={primary ? "default" : "outline"}
      className={cn("w-full", primary && "bg-chart-1 font-medium text-background hover:bg-chart-1/90")}
      onClick={() => handleCopy(kind)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied === kind ? "done" : "idle"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.12 }}
          className="flex items-center gap-2"
        >
          {copied === kind ? <CheckIcon /> : primary ? <CopyIcon /> : <CodeIcon />}
          {copied === kind ? "Copied" : label}
        </motion.span>
      </AnimatePresence>
    </Button>
  )

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6">
        <h1 className="sr-only">Animated Button Playground</h1>
        <ToolWorkspace
          preview={
            <div className="flex size-full flex-col gap-4">
              <div className="space-y-1 px-1">
                <h2 className="text-balance text-xl font-semibold tracking-tight">Animated Button Playground</h2>
                <p className="max-w-md text-sm text-muted-foreground">
                  Tune a button's color, shape, glow and hover motion, then copy the React and Tailwind code.
                </p>
              </div>
              <div className="relative flex min-h-48 flex-1 items-center justify-center rounded-xl [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]">
                <motion.button
                  type="button"
                  className="relative inline-flex cursor-pointer items-center justify-center gap-2 font-medium"
                  style={style}
                  whileHover={hoverMotion}
                  whileTap={{ scale: config.tapScale }}
                  transition={ToolSpring}
                >
                  {config.stitch && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-[1px] border border-dashed border-white/70"
                      style={{ borderRadius: stitchRadius }}
                    />
                  )}
                  {config.label || "Button"}
                  {config.arrow && <ArrowRightIcon className="size-4" />}
                </motion.button>
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border bg-background/80 px-3 py-1 text-xs backdrop-blur">
                  Hover and press it
                </span>
              </div>
              <div className="grid gap-4 @4xl:grid-cols-[7fr_3fr]">
                <pre className="rounded-xl border bg-background p-4 text-xs leading-relaxed break-words whitespace-pre-wrap">
                  <code>{code}</code>
                </pre>
                <LibraryCard />
              </div>
            </div>
          }
          controls={
            <>
              <ControlGroup title="Start from">
                <div className="flex flex-wrap gap-2">
                  {ButtonPresetOrder.map((item) => (
                    <motion.button
                      key={item}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      transition={ToolSpring}
                      onClick={() => {
                        setPreset(item)
                        setConfig(ButtonPresets[item].config)
                      }}
                      className={cn(
                        "cursor-pointer rounded-full border px-3 py-1 text-xs transition-colors hover:bg-muted",
                        preset === item && "border-chart-1 text-chart-1"
                      )}
                    >
                      {ButtonPresets[item].label}
                    </motion.button>
                  ))}
                </div>
                <Input value={config.label} onChange={(event) => update("label", event.target.value)} placeholder="Button label" maxLength={32} />
              </ControlGroup>

              <ControlGroup title="Color">
                <div className="flex flex-wrap gap-2">
                  {ColorSwatches.map((swatch) => (
                    <motion.button
                      key={swatch}
                      type="button"
                      aria-label={swatch}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      transition={ToolSpring}
                      onClick={() => update("color", swatch)}
                      className={cn(
                        "size-8 cursor-pointer rounded-full border ring-offset-2 ring-offset-card transition-shadow",
                        config.color === swatch && "ring-2 ring-foreground"
                      )}
                      style={{ background: `linear-gradient(135deg, ${shade(swatch, 0.25)}, ${swatch})` }}
                    />
                  ))}
                </div>
                <div className="flex">
                  <ColorField label="Custom" value={config.color} onChange={(hex) => update("color", hex)} />
                </div>
              </ControlGroup>

              <ControlGroup title="Shape">
                <div className="space-y-4">
                  <SliderRow label="Radius" value={config.radius} display={`${config.radius}px`} range={{ min: 0, max: 32, step: 1 }} onChange={(value) => update("radius", value)} />
                  <SliderRow label="Padding X" value={config.padX} display={`${config.padX}px`} range={{ min: 8, max: 56, step: 1 }} onChange={(value) => update("padX", value)} />
                  <SliderRow label="Padding Y" value={config.padY} display={`${config.padY}px`} range={{ min: 4, max: 24, step: 1 }} onChange={(value) => update("padY", value)} />
                  <SliderRow label="Font size" value={config.fontSize} display={`${config.fontSize}px`} range={{ min: 12, max: 22, step: 1 }} onChange={(value) => update("fontSize", value)} />
                  <SliderRow label="Border" value={config.borderWidth} display={`${config.borderWidth}px`} range={{ min: 0, max: 6, step: 1 }} onChange={(value) => update("borderWidth", value)} />
                </div>
              </ControlGroup>

              <ControlGroup title="Effects">
                <SwitchRow label="Gloss gradient" checked={config.gloss} onChange={(checked) => update("gloss", checked)} />
                <SwitchRow label="Top highlight" checked={config.highlight} onChange={(checked) => update("highlight", checked)} />
                <SwitchRow label="Stitched line" checked={config.stitch} onChange={(checked) => update("stitch", checked)} />
                <SwitchRow label="Arrow icon" checked={config.arrow} onChange={(checked) => update("arrow", checked)} />
                <SliderRow label="Glow" value={config.shadow} display={`${config.shadow}%`} range={{ min: 0, max: 100, step: 5 }} onChange={(value) => update("shadow", value)} />
              </ControlGroup>

              <ControlGroup title="Motion">
                <div className="space-y-4">
                  <SliderRow label="Hover lift" value={config.hoverLift} display={`${config.hoverLift}px`} range={{ min: 0, max: 8, step: 1 }} onChange={(value) => update("hoverLift", value)} />
                  <SliderRow label="Hover scale" value={config.hoverScale} display={config.hoverScale.toFixed(2)} range={{ min: 1, max: 1.15, step: 0.01 }} onChange={(value) => update("hoverScale", Number(value.toFixed(2)))} />
                  <SliderRow label="Press scale" value={config.tapScale} display={config.tapScale.toFixed(2)} range={{ min: 0.85, max: 1, step: 0.01 }} onChange={(value) => update("tapScale", Number(value.toFixed(2)))} />
                </div>
              </ControlGroup>
            </>
          }
          actions={
            <>
              {copyButton(CopyKind.React, "Copy React code", true)}
              {copyButton(CopyKind.Tailwind, "Copy Tailwind classes", false)}
            </>
          }
        />
      </main>
    </div>
  )
}
