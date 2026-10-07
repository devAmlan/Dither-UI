import { motion } from "framer-motion"

import { makeIso, type Iso } from "@/lib/iso"
import { Box } from "@/components/iso-parts"

const iso = makeIso(110, 62)

const bob = { animate: { y: [0, -5, 0] }, transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const } }
const drop = (i: number) => ({
  initial: { y: -18, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { type: "spring" as const, stiffness: 260, damping: 22, delay: 0.1 + i * 0.07 },
})

type GhostBoxProps = { iso: Iso; x: number; y: number; z: number; w: number; d: number; h: number }

// Same three faces as <Box>, drawn as a dashed outline: a box that isn't there yet.
function GhostBox({ iso, x, y, z, w, d, h }: GhostBoxProps) {
  return (
    <>
      <g transform={iso.side(x + w, y + d, z + h)}>
        <rect className="iso-ghost" width={d} height={h} />
      </g>
      <g transform={iso.front(x, y + d, z + h)}>
        <rect className="iso-ghost" width={w} height={h} />
      </g>
      <g transform={iso.top(x, y, z + h)}>
        <rect className="iso-ghost" width={w} height={d} />
      </g>
    </>
  )
}

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 220 190" role="img" aria-label={label} className="h-auto w-full select-none">
      <Box iso={iso} x={0} y={0} z={-6} w={120} d={120} h={6} />
      {children}
    </svg>
  )
}

// No projects: a bare tile with a plus on it and a dashed cube waiting to land.
export function EmptyProjectsFigure() {
  return (
    <Frame label="An empty tile with a dashed cube floating above it">
      <motion.g {...drop(0)}>
        <Box iso={iso} x={20} y={20} z={0} w={80} d={80} h={5} r={3} />
        <g transform={iso.top(20, 20, 5)}>
          <path d="M28 40 H52 M40 28 V52" className="iso-detail" strokeWidth={2} transform="translate(0 0)" />
        </g>
      </motion.g>
      <motion.g {...bob}>
        <GhostBox iso={iso} x={38} y={38} z={30} w={44} d={44} h={34} />
      </motion.g>
    </Frame>
  )
}

const RESULT_TILES = [0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => ({ x: 14 + col * 34, y: 14 + row * 34, key: `${row}-${col}` })))

// No results: a grid of empty slots with a magnifying glass hovering over it.
export function EmptyResultsFigure() {
  return (
    <Frame label="A grid of empty slots with a magnifying glass over it">
      {RESULT_TILES.map((tile, i) => (
        <motion.g key={tile.key} {...drop(i * 0.4)}>
          <GhostBox iso={iso} x={tile.x} y={tile.y} z={0} w={26} d={26} h={3} />
        </motion.g>
      ))}
      <motion.g {...bob}>
        <g transform={iso.front(24, 84, 70)}>
          <path d="M62 62 L84 84" className="stroke-muted-foreground" strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <circle cx={40} cy={40} r={26} className="iso-face" />
          <circle cx={40} cy={40} r={20} className="iso-glass" fillOpacity={0.6} />
          <path d="M32 32 L48 48 M48 32 L32 48" className="iso-detail" strokeWidth={2} />
        </g>
      </motion.g>
    </Frame>
  )
}

// Inbox zero: an open tray with nothing in it and a green check hovering above.
export function InboxZeroFigure() {
  return (
    <Frame label="An empty inbox tray with a check mark floating above it">
      <motion.g {...drop(0)}>
        <Box iso={iso} x={10} y={10} z={0} w={100} d={100} h={6} r={2} />
        <Box iso={iso} x={10} y={10} z={6} w={100} d={6} h={24} />
        <Box iso={iso} x={10} y={10} z={6} w={6} d={100} h={24} />
        <g transform={iso.top(10, 10, 6)}>
          <rect x={22} y={22} width={78} height={78} rx={3} className="iso-detail" />
        </g>
      </motion.g>
      <motion.g {...bob}>
        <g transform={iso.top(30, 30, 56)}>
          <circle cx={30} cy={30} r={28} className="fill-chart-1/20 stroke-chart-1" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          <path d="M17 31 L26 40 L43 21" fill="none" className="stroke-chart-1" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      </motion.g>
    </Frame>
  )
}
