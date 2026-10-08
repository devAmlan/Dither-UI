import type { CSSProperties } from "react"

import { parseHex } from "@/lib/dither-art"

export type ButtonConfig = {
  label: string
  /** Base fill, "#rrggbb". */
  color: string
  radius: number
  padX: number
  padY: number
  fontSize: number
  borderWidth: number
  gloss: boolean
  highlight: boolean
  stitch: boolean
  arrow: boolean
  /** 0–100, strength of the colored drop shadow. */
  shadow: number
  /** Pixels the button rises on hover. */
  hoverLift: number
  /** Hover scale, e.g. 1.03. */
  hoverScale: number
  /** Press scale, e.g. 0.97. */
  tapScale: number
}

export const ButtonPreset = { Emboss: "emboss", Stitched: "stitched", Bevel: "bevel", Flat: "flat" } as const
export type ButtonPreset = (typeof ButtonPreset)[keyof typeof ButtonPreset]

const BASE: ButtonConfig = {
  label: "Get Started",
  color: "#e11d48",
  radius: 8,
  padX: 22,
  padY: 10,
  fontSize: 14,
  borderWidth: 1,
  gloss: false,
  highlight: true,
  stitch: false,
  arrow: false,
  shadow: 40,
  hoverLift: 1,
  hoverScale: 1,
  tapScale: 0.97,
}

export const ButtonPresets: Record<ButtonPreset, { label: string; config: ButtonConfig }> = {
  emboss: { label: "Emboss", config: BASE },
  stitched: {
    label: "Stitched",
    config: { ...BASE, label: "Join the waitlist", color: "#8b5cf6", radius: 16, padX: 28, padY: 12, fontSize: 16, borderWidth: 4, gloss: true, stitch: true, arrow: true, shadow: 0 },
  },
  bevel: {
    label: "Bevel",
    config: { ...BASE, label: "Browse Templates", color: "#10b981", radius: 12, padX: 20, padY: 10, gloss: true, shadow: 60 },
  },
  flat: {
    label: "Flat",
    config: { ...BASE, label: "Continue", color: "#18181b", radius: 999, padX: 24, borderWidth: 0, highlight: false, shadow: 0, hoverLift: 0, hoverScale: 1.04 },
  },
}

export const ButtonPresetOrder = [ButtonPreset.Emboss, ButtonPreset.Stitched, ButtonPreset.Bevel, ButtonPreset.Flat] as const

const toHex = (value: number) => Math.round(Math.min(255, Math.max(0, value))).toString(16).padStart(2, "0")

/** Pure: mixes a hex color toward white (amount > 0) or black (amount < 0), -1…1. */
export function shade(hex: string, amount: number) {
  const target = amount >= 0 ? 255 : 0
  const strength = Math.abs(amount)
  const [r, g, b] = parseHex(hex)
  return `#${toHex(r + (target - r) * strength)}${toHex(g + (target - g) * strength)}${toHex(b + (target - b) * strength)}`
}

/** Pure: white or near-black text, whichever reads better on the fill. */
export function pickTextColor(hex: string) {
  const [r, g, b] = parseHex(hex)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160 ? "#111111" : "#ffffff"
}

/** Pure: the box-shadow value, shared by the live preview and the exported Tailwind class. */
export function buildBoxShadow(config: ButtonConfig) {
  const [r, g, b] = parseHex(config.color)
  const parts: string[] = []
  if (config.highlight) parts.push("inset 0 1px 0 rgba(255,255,255,0.3)")
  if (config.shadow > 0) {
    const alpha = (config.shadow / 100) * 0.6
    parts.push(`0 6px 14px -4px rgba(${r},${g},${b},${alpha.toFixed(2)})`)
  }
  return parts.join(", ")
}

/** Pure: inline style for the live preview. */
export function buildPreviewStyle(config: ButtonConfig): CSSProperties {
  const edge = shade(config.color, -0.45)
  return {
    borderRadius: config.radius,
    padding: `${config.padY}px ${config.padX}px`,
    fontSize: config.fontSize,
    color: pickTextColor(config.color),
    border: config.borderWidth > 0 ? `${config.borderWidth}px solid ${config.stitch ? shade(config.color, 0.1) : edge}` : "none",
    background: config.gloss
      ? `linear-gradient(to bottom, ${shade(config.color, 0.25)}, ${config.color})`
      : config.color,
    boxShadow: buildBoxShadow(config) || "none",
  }
}

/** Pure: the Tailwind class string for the exported button. */
export function buildTailwindClasses(config: ButtonConfig) {
  const edge = shade(config.color, -0.45)
  const shadow = buildBoxShadow(config).replaceAll(" ", "_")
  const classes = [
    "relative inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-[filter,box-shadow] duration-200 hover:brightness-110",
    `rounded-[${config.radius}px] px-[${config.padX}px] py-[${config.padY}px] text-[${config.fontSize}px]`,
    pickTextColor(config.color) === "#ffffff" ? "text-white" : "text-[#111111]",
    config.borderWidth > 0 ? `border-[${config.borderWidth}px] border-[${config.stitch ? shade(config.color, 0.1) : edge}]` : "",
    config.gloss ? `bg-gradient-to-b from-[${shade(config.color, 0.25)}] to-[${config.color}]` : `bg-[${config.color}]`,
    shadow ? `shadow-[${shadow}]` : "",
  ]
  return classes.filter(Boolean).join(" ")
}

/** Pure: the full copy-paste React component. */
export function buildReactCode(config: ButtonConfig) {
  const hover = [config.hoverLift > 0 ? `y: -${config.hoverLift}` : "", config.hoverScale !== 1 ? `scale: ${config.hoverScale}` : ""].filter(Boolean).join(", ")
  const stitchRadius = Math.max(0, config.radius - config.borderWidth)
  const lines = [
    `import { motion } from "framer-motion"`,
    config.arrow ? `import { ArrowRightIcon } from "lucide-react"` : "",
    "",
    "export function MyButton() {",
    "  return (",
    "    <motion.button",
    `      type="button"`,
    hover ? `      whileHover={{ ${hover} }}` : "",
    `      whileTap={{ scale: ${config.tapScale} }}`,
    `      transition={{ type: "spring", stiffness: 500, damping: 30 }}`,
    `      className="${buildTailwindClasses(config)}"`,
    "    >",
    config.stitch
      ? `      <span aria-hidden className="pointer-events-none absolute inset-[1px] rounded-[${stitchRadius}px] border border-dashed border-white/70" />`
      : "",
    `      ${config.label}`,
    config.arrow ? `      <ArrowRightIcon className="size-4" />` : "",
    "    </motion.button>",
    "  )",
    "}",
  ]
  return lines.filter((line, index) => line !== "" || index === 2).join("\n")
}
