import * as React from "react"
import { createPortal } from "react-dom"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { MorphSelect } from "@/components/ditherui/morph-select"

export type Hsv = { h: number; s: number; v: number }

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i
const HUE_MAX = 360
const KEY_STEP = 0.01
const KEY_STEP_LARGE = 0.1
const HUE_STOPS = [0, 60, 120, 180, 240, 300, 360]
const ThumbSpring = { type: "spring", stiffness: 500, damping: 28 } as const
const PanelSpring = { type: "spring", stiffness: 240, damping: 30, mass: 0.9 } as const
const PanelWidth = 256
const OpenRadius = 24
/** Header padding in px: the capsule's own inset when closed, the panel's 12px edge gap when open so all four corners match. */
const HeaderClosed = { paddingTop: 4, paddingLeft: 4, paddingBottom: 4, paddingRight: 20 } as const
const HeaderOpen = { paddingTop: 12, paddingLeft: 12, paddingBottom: 4, paddingRight: 12 } as const
const SurfaceBorder = 2 // both sides of the surface's 1px border
const subscribeNever = () => () => undefined

/** Panel rows settle in one after another as the surface morphs open; closing resets them at once. */
const PanelItem = {
  closed: { opacity: 0, y: 10, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.1 } },
  open: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.06 + index * 0.05 },
  } as const),
} as const

const ColorFormat = { Hex: "hex", Rgb: "rgb", Hsl: "hsl" } as const
type ColorFormat = (typeof ColorFormat)[keyof typeof ColorFormat]
const FormatOptions = [
  { label: "HEX", value: ColorFormat.Hex },
  { label: "RGB", value: ColorFormat.Rgb },
  { label: "HSL", value: ColorFormat.Hsl },
]
const isColorFormat = (value: string): value is ColorFormat => FormatOptions.some((option) => option.value === value)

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

/** Pure: hsv plus its hex to the text shown for a format ("#rrggbb", "r, g, b" or "h, s%, l%"). */
function formatColor({ h, s, v }: Hsv, hex: string, format: ColorFormat) {
  if (format === ColorFormat.Rgb) {
    const value = parseInt(hex.slice(1), 16)
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255].join(", ")
  }
  if (format === ColorFormat.Hsl) {
    const l = v * (1 - s / 2)
    const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l)
    return Math.round(h) + ", " + Math.round(sl * 100) + "%, " + Math.round(l * 100) + "%"
  }
  return hex
}

type CapsuleFaceProps = { color: string; label?: string; text: string }

/** The trigger capsule's contents; the panel wears the same face while closed so it reads as the capsule itself. */
function CapsuleFace({ color, label, text }: CapsuleFaceProps) {
  return (
    <>
      <span className="size-8 shrink-0 rounded-full border" style={{ background: color }} />
      <span className="flex flex-col items-start leading-tight">
        {label && <span className="text-xs text-muted-foreground">{label}</span>}
        <FadingHex text={text} className="font-mono text-sm uppercase" />
      </span>
    </>
  )
}

const CapsuleClass = "flex items-center gap-3 rounded-full border bg-muted/40 p-1 pr-5 text-sm"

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

/** Hex text where each character fades in when it changes. */
function FadingHex({ text, className }: { text: string; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-flex", className)}>
      {[...text].map((char, index) => (
        <motion.span key={`${index}-${char}`} initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}>
          {char}
        </motion.span>
      ))}
    </span>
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

type ColorPickerOwnProps = {
  /** Controlled color as "#rrggbb". */
  value?: string
  /** Initial color when uncontrolled. Defaults to the first swatch. */
  defaultValue?: string
  /** Called with the next value when it changes. */
  onValueChange?: (hex: string) => void
  /** Shown on the left of the trigger row. */
  label?: string
  /** Preset colors offered below the picker. */
  swatches?: readonly string[]
  /** Disable the trigger. */
  disabled?: boolean
  /** Which edge of the trigger the panel aligns to. */
  align?: "start" | "center" | "end"
  /** Extra classes for the root element. */
  className?: string
}

export type ColorPickerProps = ColorPickerOwnProps & Omit<React.ComponentProps<"button">, keyof ColorPickerOwnProps>

export function ColorPicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  label,
  swatches = DefaultSwatches,
  disabled = false,
  align = "start",
  className,
  ...props
}: ColorPickerProps) {
  const [value, setValue] = useControllableState<string>({ value: valueProp, defaultValue: defaultValue ?? swatches[0] ?? "#000000", onChange: onValueChange })
  const ringId = React.useId()
  const [hsv, setHsv] = React.useState(() => hexToHsv(value))
  const [synced, setSynced] = React.useState(value)
  const [draft, setDraft] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const measureTriggerRef = React.useRef<() => void>(undefined)
  const [contentHeight, setContentHeight] = React.useState(0)
  const [triggerBox, setTriggerBox] = React.useState({ width: 0, height: 0, left: 0, right: 0, top: 0 })
  // The surface lives in a portal so no ancestor's overflow or stacking can clip it; it's positioned from the capsule's rect.
  const mounted = React.useSyncExternalStore(subscribeNever, () => true, () => false)
  const [format, setFormat] = React.useState<ColorFormat>(ColorFormat.Hex)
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
    setValue(hex)
  }

  // The panel opens on top of the capsule and grows from its exact box, so track it.
  React.useLayoutEffect(() => {
    const el = triggerRef.current
    if (!el) return
    const measure = () => {
      const rect = el.getBoundingClientRect()
      setTriggerBox({ width: el.offsetWidth, height: el.offsetHeight, left: rect.left, right: window.innerWidth - rect.right, top: rect.top })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    measureTriggerRef.current = measure
    window.addEventListener("scroll", measure, true)
    window.addEventListener("resize", measure)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", measure, true)
      window.removeEventListener("resize", measure)
    }
  }, [])

  // The surface animates to the content's measured height; "auto" would be sampled while the header padding is still mid-spring.
  React.useLayoutEffect(() => {
    const el = contentRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setContentHeight(el.offsetHeight))
    observer.observe(el)
    setContentHeight(el.offsetHeight)
    return () => observer.disconnect()
  }, [mounted])

  React.useEffect(() => {
    if (!open) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (!rootRef.current?.contains(event.target) && !surfaceRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false)
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  const editable = format === ColorFormat.Hex
  const shownText = formatColor(hsv, current, format)
  const draftInvalid = draft !== null && normalizeHex(draft) === null

  return (
    <div ref={rootRef} className={cn("w-fit", className)}>
      <button data-slot="color-picker" {...props}
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        onClick={() => {
          measureTriggerRef.current?.() // layout may have shifted since the last scroll/resize
          setOpen((wasOpen) => !wasOpen)
        }}
        className={cn(
          CapsuleClass,
          "cursor-pointer outline-none transition-colors hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
        )}
      >
        <CapsuleFace color={current} label={label} text={shownText} />
      </button>

      {/* One surface grows out of the capsule's box (width, height, radius) on a spring, pinned to the aligned edge; the capsule stays put underneath. */}
      {mounted && createPortal(
      <motion.div
        ref={surfaceRef}
        inert={!open}
        initial={false}
        animate={{
          width: open ? PanelWidth : triggerBox.width - SurfaceBorder,
          height: open && contentHeight > 0 ? contentHeight : triggerBox.height - SurfaceBorder,
          borderRadius: open ? OpenRadius : triggerBox.height / 2,
          opacity: open ? 1 : 0,
          boxShadow: open ? "0 18px 36px -10px rgba(0,0,0,0.35)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ ...PanelSpring, opacity: open ? { duration: 0 } : { duration: 0.15, delay: 0.3 } }}
        style={{ top: triggerBox.top, ...(align === "end" ? { right: triggerBox.right } : { left: triggerBox.left }) }}
        className="fixed z-50 box-content overflow-hidden border bg-popover"
      >
      <div ref={contentRef} style={{ width: PanelWidth }}>
      {/* The capsule stays as the panel's header, same box and position, so closed and open read as one object. */}
      <motion.div
        initial={false}
        animate={open ? HeaderOpen : HeaderClosed}
        transition={PanelSpring}
        className="flex items-center gap-3 text-sm"
      >
        <CapsuleFace color={current} label={label} text={shownText} />
      </motion.div>
      <div className="flex flex-col gap-3 p-3 pt-2">
        <motion.div variants={PanelItem} custom={0} initial={false} animate={open ? "open" : "closed"} className="relative z-10 flex items-start gap-2">
          <MorphSelect
            options={FormatOptions}
            value={format}
            onValueChange={(next) => isColorFormat(next) && setFormat(next)}
            openWidth={96}
            className="w-20 shrink-0 font-mono uppercase [&_button]:text-xs"
            aria-label="Color format"
          />
          <div className="relative min-w-0 flex-1">
          <input
            value={editable ? (draft ?? current) : formatColor(hsv, current, format)}
            readOnly={!editable}
            spellCheck={false}
            aria-label="Hex color"
            aria-invalid={draftInvalid}
            onFocus={() => setDraft(current)}
            onChange={(event) => {
              setDraft(event.target.value)
              const hex = normalizeHex(event.target.value)
              if (hex) commit(hexToHsv(hex))
            }}
            onBlur={() => setDraft(null)}
            className={cn(
              "h-7 w-full rounded-lg border bg-background px-2 font-mono text-xs uppercase outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
              editable && draft === null && "text-transparent",
              draftInvalid && "border-destructive"
            )}
          />
          {editable && draft === null && (
            <FadingHex text={current} className="pointer-events-none absolute inset-y-0 left-2 items-center font-mono text-xs uppercase" />
          )}
          </div>
        </motion.div>

        <motion.div variants={PanelItem} custom={1} initial={false} animate={open ? "open" : "closed"}>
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
        </motion.div>

        <motion.div variants={PanelItem} custom={2} initial={false} animate={open ? "open" : "closed"}>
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
        </motion.div>

        <motion.div variants={PanelItem} custom={3} initial={false} animate={open ? "open" : "closed"} className="grid grid-cols-6 gap-2">
          {swatches.map((swatch) => {
            const active = normalizeHex(swatch) === current
            return (
              <button
                key={swatch}
                type="button"
                aria-label={swatch}
                onClick={() => commit(hexToHsv(swatch))}
                className="relative aspect-square w-full cursor-pointer rounded-md border transition-transform outline-none hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96]"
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
        </motion.div>
      </div>
      </div>
      </motion.div>,
      document.body
      )}
    </div>
  )
}
