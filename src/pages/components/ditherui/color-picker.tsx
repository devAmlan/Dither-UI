import * as React from "react"
import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"

const colorPickerCode = `import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { MorphPopover, MorphPopoverContent, MorphPopoverTrigger } from "@/components/ditherui/popover-morph"

export type Hsv = { h: number; s: number; v: number }

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i
const HUE_MAX = 360
const KEY_STEP = 0.01
const KEY_STEP_LARGE = 0.1
const HUE_STOPS = [0, 60, 120, 180, 240, 300, 360]
const ThumbSpring = { type: "spring", stiffness: 500, damping: 28 } as const

const DefaultSwatches = [
  "#ef4444", "#f97316", "#f59e0b", "#22c55e", "#14b8a6", "#3b82f6",
  "#8b5cf6", "#ec4899", "#ffffff", "#a3a3a3", "#404040", "#000000",
] as const

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Pure: "#abc", "abc" or "#aabbcc" to lowercase "#rrggbb"; null when it isn't a hex color. */
function normalizeHex(input: string) {
  const match = HEX_PATTERN.exec(input.trim())
  if (!match) return null
  const digits = match[1].length === 3 ? match[1].replace(/./g, "$&$&") : match[1]
  return "#" + digits.toLowerCase()
}

/** Pure: "#rrggbb" to hue (0-360), saturation and value (0-1). Bad input reads as black. */
function hexToHsv(hex: string): Hsv {
  const normalized = normalizeHex(hex) ?? "#000000"
  const value = parseInt(normalized.slice(1), 16)
  const [r, g, b] = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => channel / 255)
  const max = Math.max(r, g, b)
  const delta = max - Math.min(r, g, b)
  let h = 0
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6
    else if (max === g) h = (b - r) / delta + 2
    else h = (r - g) / delta + 4
  }
  return { h: (h * 60 + HUE_MAX) % HUE_MAX, s: max === 0 ? 0 : delta / max, v: max }
}

/** Pure: hue (0-360), saturation and value (0-1) to "#rrggbb". */
function hsvToHex({ h, s, v }: Hsv) {
  const chroma = v * s
  const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1))
  const offset = v - chroma
  const sector = Math.floor((h % HUE_MAX) / 60)
  const [r, g, b] = [[chroma, x, 0], [x, chroma, 0], [0, chroma, x], [0, x, chroma], [x, 0, chroma], [chroma, 0, x]][sector]
  const toHex = (channel: number) => Math.round((channel + offset) * 255).toString(16).padStart(2, "0")
  return "#" + toHex(r) + toHex(g) + toHex(b)
}

type DragSurfaceProps = {
  label: string
  valueText: string
  className?: string
  style?: React.CSSProperties
  /** Pointer position inside the surface, each axis 0-1. */
  onMove: (x: number, y: number) => void
  /** Arrow-key nudge, in the same 0-1 units. */
  onNudge: (dx: number, dy: number) => void
  children: React.ReactNode
}

/** A pointer- and keyboard-driven 2D surface; the saturation field and the hue bar are both built on it. */
function DragSurface({ label, valueText, className, style, onMove, onNudge, children }: DragSurfaceProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  const readPointer = (event: React.PointerEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    onMove(clamp((event.clientX - rect.left) / rect.width), clamp((event.clientY - rect.top) / rect.height))
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP
    const nudges: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const nudge = nudges[event.key]
    if (!nudge) return
    event.preventDefault()
    onNudge(nudge[0], nudge[1])
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuetext={valueText}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        dragging.current = true
        readPointer(event)
      }}
      onPointerMove={(event) => dragging.current && readPointer(event)}
      onPointerUp={() => (dragging.current = false)}
      onLostPointerCapture={() => (dragging.current = false)}
      onKeyDown={handleKeyDown}
      style={style}
      className={cn("relative cursor-crosshair touch-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      {children}
    </div>
  )
}

function Thumb({ left, top, color }: { left: string; top: string; color: string }) {
  return (
    <motion.span
      aria-hidden
      whileTap={{ scale: 1.3 }}
      transition={ThumbSpring}
      className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
      style={{ left, top, background: color }}
    />
  )
}

export type ColorPickerProps = {
  /** Current color as "#rrggbb". */
  value: string
  onValueChange: (hex: string) => void
  /** Shown on the left of the trigger row. */
  label?: string
  swatches?: readonly string[]
  disabled?: boolean
  align?: "start" | "center" | "end"
  className?: string
}

export function ColorPicker({
  value,
  onValueChange,
  label,
  swatches = DefaultSwatches,
  disabled = false,
  align = "end",
  className,
}: ColorPickerProps) {
  const ringId = React.useId()
  const [hsv, setHsv] = React.useState(() => hexToHsv(value))
  const [synced, setSynced] = React.useState(value)
  const [draft, setDraft] = React.useState<string | null>(null)
  const current = hsvToHex(hsv)

  // Follow outside changes (presets, resets). Hue lives in state because a hex can't remember it at zero saturation.
  if (value !== synced) {
    setSynced(value)
    if (normalizeHex(value) !== null && normalizeHex(value) !== current) setHsv(hexToHsv(value))
  }

  const commit = (next: Hsv) => {
    const hex = hsvToHex(next)
    setHsv(next)
    setSynced(hex)
    onValueChange(hex)
  }

  const draftInvalid = draft !== null && normalizeHex(draft) === null

  return (
    <MorphPopover>
      <MorphPopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg py-1 text-sm outline-none transition-opacity focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
        >
          {label && <span>{label}</span>}
          <span className="ml-auto flex items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase">{current}</span>
            <motion.span
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.96 }}
              transition={ThumbSpring}
              className="size-6 rounded-md border transition-colors"
              style={{ background: current }}
            />
          </span>
        </button>
      </MorphPopoverTrigger>

      <MorphPopoverContent align={align} className="w-64 gap-3 p-3">
        <DragSurface
          label="Saturation and brightness"
          valueText={Math.round(hsv.s * 100) + "% saturation, " + Math.round(hsv.v * 100) + "% brightness"}
          onMove={(x, y) => commit({ ...hsv, s: x, v: 1 - y })}
          onNudge={(dx, dy) => commit({ ...hsv, s: clamp(hsv.s + dx), v: clamp(hsv.v - dy) })}
          className="h-36 rounded-lg"
          style={{
            backgroundImage:
              "linear-gradient(to top, black, transparent), linear-gradient(to right, white, hsl(" + hsv.h + " 100% 50%))",
          }}
        >
          <Thumb left={hsv.s * 100 + "%"} top={(1 - hsv.v) * 100 + "%"} color={current} />
        </DragSurface>

        <DragSurface
          label="Hue"
          valueText={Math.round(hsv.h) + " degrees"}
          onMove={(x) => commit({ ...hsv, h: Math.min(x * HUE_MAX, HUE_MAX - 0.01) })}
          onNudge={(dx) => commit({ ...hsv, h: (hsv.h + dx * HUE_MAX + HUE_MAX) % HUE_MAX })}
          className="h-3 rounded-full"
          style={{ backgroundImage: "linear-gradient(to right, " + HUE_STOPS.map((hue) => "hsl(" + hue + " 100% 50%)").join(", ") + ")" }}
        >
          <Thumb left={(hsv.h / HUE_MAX) * 100 + "%"} top="50%" color={"hsl(" + hsv.h + " 100% 50%)"} />
        </DragSurface>

        <input
          value={draft ?? current}
          spellCheck={false}
          aria-label="Hex color"
          aria-invalid={draftInvalid}
          onChange={(event) => {
            setDraft(event.target.value)
            const hex = normalizeHex(event.target.value)
            if (hex) commit(hexToHsv(hex))
          }}
          onBlur={() => setDraft(null)}
          className={cn(
            "h-8 w-full rounded-md border bg-background px-2 font-mono text-xs uppercase outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
            draftInvalid && "border-destructive"
          )}
        />

        <div className="grid grid-cols-6 gap-2">
          {swatches.map((swatch) => {
            const active = normalizeHex(swatch) === current
            return (
              <button
                key={swatch}
                type="button"
                aria-label={swatch}
                onClick={() => commit(hexToHsv(swatch))}
                className="relative size-7 cursor-pointer rounded-md border transition-transform outline-none hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96]"
                style={{ background: swatch }}
              >
                {active && (
                  <motion.span
                    layoutId={ringId}
                    transition={ThumbSpring}
                    className="pointer-events-none absolute -inset-1 rounded-lg border-2 border-foreground"
                  />
                )}
              </button>
            )
          })}
        </div>
      </MorphPopoverContent>
    </MorphPopover>
  )
}`

const colorPickerUsageCode = `import * as React from "react"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"

export function Example() {
  const [color, setColor] = React.useState("#8b5cf6")

  return <ColorPicker label="Brand color" value={color} onValueChange={setColor} />
}`

const colorPickerProps = [
  { name: "value", type: "string", default: "required" },
  { name: "onValueChange", type: "(hex: string) => void", default: "required" },
  { name: "label", type: "string", default: "—" },
  { name: "swatches", type: "readonly string[]", default: "DefaultSwatches" },
  { name: "align", type: '"start" | "center" | "end"', default: '"end"' },
  { name: "disabled", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const CustomSwatches = ["#0ea5e9", "#6366f1", "#d946ef", "#f43f5e", "#84cc16", "#eab308"] as const

function ColorPickerPreview() {
  const [brand, setBrand] = React.useState("#8b5cf6")
  const [accent, setAccent] = React.useState("#22c55e")

  return (
    <div className="flex w-72 flex-col gap-4">
      <div className="space-y-1 rounded-xl border bg-card p-3">
        <ColorPicker label="Brand color" value={brand} onValueChange={setBrand} />
        <ColorPicker label="Custom swatches" value={accent} onValueChange={setAccent} swatches={CustomSwatches} />
        <ColorPicker label="Disabled" value="#a3a3a3" onValueChange={() => undefined} disabled />
      </div>
      <div
        className="flex h-20 items-center justify-center rounded-xl border text-sm font-medium text-white transition-colors"
        style={{ background: "linear-gradient(135deg, " + brand + ", " + accent + ")" }}
      >
        Live preview
      </div>
    </div>
  )
}

export function ColorPickerPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Color Picker</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Color Picker"
        description="A swatch-and-hex row that unfolds into a picker: a draggable saturation and brightness field, a hue bar, a hex input and preset swatches. Thumbs spring up under your finger, the selected swatch ring slides between swatches, and everything works from the keyboard (arrow keys, Shift for bigger steps). Needs the Morph Popover."
        component="color-picker"
        code={colorPickerCode}
        filename="components/ditherui/motion-color-picker.tsx"
        usageCode={colorPickerUsageCode}
        props={colorPickerProps}
        renderPreview={() => <ColorPickerPreview />}
      />
    </div>
  )
}
