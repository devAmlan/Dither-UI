import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"

const COLS = 7
const ROWS = 8
const HALF_COLS = 4 // generated columns; the rest mirror them
const SOLID_CHANCE = 0.42
const DITHER_CHANCE = 0.2

const PALETTE = [
  "oklch(0.82 0.18 125)", // lime
  "oklch(0.62 0.2 295)", // violet
  "oklch(0.8 0.17 150)", // green
  "oklch(0.8 0.14 85)", // amber
  "oklch(0.82 0.11 195)", // cyan
  "oklch(0.62 0.18 265)", // blue
  "oklch(0.7 0.17 45)", // orange
  "oklch(0.68 0.21 5)", // rose
  "oklch(0.65 0.24 325)", // magenta
]

const Cell = { Empty: 0, Solid: 1, Dither: 2 } as const
type Cell = (typeof Cell)[keyof typeof Cell]

/** Pure: FNV-1a hash of a string to an unsigned 32-bit seed. */
function hashSeed(seed: string) {
  let hash = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619)
  }
  return hash >>> 0
}

/** Pure: a deterministic 0–1 stream from a seed (mulberry32). */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Pure: a left-right symmetric glyph and its color for a name; the same name always gives the same avatar. */
function buildGlyph(name: string) {
  const random = createRandom(hashSeed(name))
  const color = PALETTE[Math.floor(random() * PALETTE.length)]
  const rows: Cell[][] = Array.from({ length: ROWS }, () => {
    const half = Array.from({ length: HALF_COLS }, (): Cell => {
      const roll = random()
      if (roll < SOLID_CHANCE) return Cell.Solid
      return roll < SOLID_CHANCE + DITHER_CHANCE ? Cell.Dither : Cell.Empty
    })
    return [...half, ...half.slice(0, COLS - HALF_COLS).reverse()]
  })
  return { color, rows }
}

type DitherAvatarOwnProps = {
  /** Seeds the pattern and color. */
  name: string
  /** Height in px; the width follows the glyph's proportions. */
  size?: number
  /** Pop in on mount and respond to hover. */
  animated?: boolean
  /** Extra classes for the root element. */
  className?: string
}

export type DitherAvatarProps = DitherAvatarOwnProps & Omit<React.ComponentProps<typeof motion.svg>, keyof DitherAvatarOwnProps>

/** A pixel-art avatar made from a name: mirrored solid cells plus checker-dithered ones that flip phase on hover. */
export function DitherAvatar({ name, size = 48, animated = true, className, ...props }: DitherAvatarProps) {
  const reduceMotion = useReducedMotion() || !animated
  const { color, rows } = buildGlyph(name)

  return (
    <motion.svg data-slot="dither-avatar" {...props}
      role="img"
      aria-label={name}
      viewBox={`0 0 ${COLS} ${ROWS}`}
      width={(size * COLS) / ROWS}
      height={size}
      shapeRendering="crispEdges"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={reduceMotion ? undefined : { scale: 1.12, rotate: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn("group inline-block cursor-pointer", className)}
      style={{ color }}
    >
      {rows.flatMap((row, y) =>
        row.map((cell, x) => {
          if (cell === Cell.Solid) return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" />
          if (cell === Cell.Empty) return null
          return (
            <g key={`${x}-${y}`} fill="currentColor">
              <g className="transition-opacity duration-150 group-hover:opacity-0">
                <rect x={x} y={y} width={0.5} height={0.5} />
                <rect x={x + 0.5} y={y + 0.5} width={0.5} height={0.5} />
              </g>
              <g className="opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <rect x={x + 0.5} y={y} width={0.5} height={0.5} />
                <rect x={x} y={y + 0.5} width={0.5} height={0.5} />
              </g>
            </g>
          )
        })
      )}
    </motion.svg>
  )
}
