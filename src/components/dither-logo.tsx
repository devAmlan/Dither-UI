import * as React from "react"

import { cn } from "@/lib/utils"

// A 5×7 pixel font for the wordmark. "#" is a lit cell; empty edge columns are trimmed when laying out.
const Glyphs: Record<string, readonly string[]> = {
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  i: ["..#..", ".....", "..#..", "..#..", "..#..", "..#..", "..#.."],
  t: ["..#..", "..#..", "#####", "..#..", "..#..", "..#.#", "...#."],
  h: ["#....", "#....", "####.", "#...#", "#...#", "#...#", "#...#"],
  e: [".....", ".....", ".###.", "#...#", "#####", "#....", ".####"],
  r: [".....", ".....", "#.##.", "##..#", "#....", "#....", "#...."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  I: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
}

const WORD = "DitherUI"
const TEXT_ROWS = 7
const MARK_CELLS = 9
const GAP_CELLS = 3
const LETTER_GAP = 1
const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
] as const
const REVEAL_MS = 1100
const MARK_PERIOD_MS = 3200
const HOVER_BOOST = 3
const FRAME_MS = 1000 / 30
const MARK_INK_VAR = "--chart-1"
const TEXT_INK_VAR = "--foreground"

const Sizes = { xs: 2, sm: 3, md: 4, lg: 6 } as const
type LogoSize = keyof typeof Sizes

/** Pure: the wordmark as lit cell coordinates, with each letter's empty edge columns trimmed. */
function buildTextCells() {
  const cells: { x: number; y: number }[] = []
  let cursor = 0
  for (const letter of WORD) {
    const rows = Glyphs[letter]
    const lit = rows.flatMap((row) => [...row].flatMap((ch, x) => (ch === "#" ? [x] : [])))
    const first = Math.min(...lit)
    const last = Math.max(...lit)
    rows.forEach((row, y) => {
      for (let x = first; x <= last; x += 1) if (row[x] === "#") cells.push({ x: cursor + x - first, y })
    })
    cursor += last - first + 1 + LETTER_GAP
  }
  return { cells, width: cursor - LETTER_GAP }
}

const Text = buildTextCells()
const TOTAL_COLS = MARK_CELLS + GAP_CELLS + Text.width
const TOTAL_ROWS = MARK_CELLS
const TEXT_TOP = Math.floor((TOTAL_ROWS - TEXT_ROWS) / 2)

/** Pure: a Bayer threshold in (0, 1) for a cell. */
const bayer = (x: number, y: number) => (BAYER_4[y % 4][x % 4] + 0.5) / 16

/**
 * The DitherUI logo: a dithered square whose gradient drifts diagonally, beside the name set in a pixel font that
 * dithers in from the left on load and again on hover. Drawn on one canvas in theme colors; static under reduced motion.
 */
export function DitherLogo({ size = "md", className }: { size?: LogoSize; className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const hoverRef = React.useRef(false)
  const restartRef = React.useRef<() => void>(() => {})
  const cell = Sizes[size]

  React.useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const dpr = Math.max(1, Math.round(window.devicePixelRatio || 1))
    const px = cell * dpr
    canvas.width = TOTAL_COLS * px
    canvas.height = TOTAL_ROWS * px
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let revealStart = performance.now()
    let phase = 0
    let last = revealStart
    let lastDraw = 0
    let frame = 0
    restartRef.current = () => {
      revealStart = performance.now()
    }

    const draw = (now: number) => {
      const styles = getComputedStyle(canvas)
      const markInk = styles.getPropertyValue(MARK_INK_VAR).trim()
      const textInk = styles.getPropertyValue(TEXT_INK_VAR).trim()
      const progress = reduced ? 1 : Math.min(1, (now - revealStart) / REVEAL_MS)
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // The mark: a diagonal gradient, thresholded by the Bayer matrix, scrolling along its own length.
      ctx.fillStyle = markInk
      for (let y = 0; y < MARK_CELLS; y += 1) {
        for (let x = 0; x < MARK_CELLS; x += 1) {
          const along = (x + y) / (2 * (MARK_CELLS - 1))
          const value = (((along - phase) % 1) + 1) % 1
          if (value > bayer(x, y)) ctx.fillRect(x * px, y * px, px, px)
        }
      }

      // The wordmark: each cell switches on once the sweep (left to right, jittered by the matrix) passes it.
      ctx.fillStyle = textInk
      for (const { x, y } of Text.cells) {
        const appears = (x / Text.width) * 0.75 + bayer(x, y) * 0.25
        if (progress * 1.05 >= appears) ctx.fillRect((MARK_CELLS + GAP_CELLS + x) * px, (TEXT_TOP + y) * px, px, px)
      }
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - lastDraw < FRAME_MS) return
      lastDraw = now
      const speed = hoverRef.current ? HOVER_BOOST : 1
      phase = (phase + ((now - last) / MARK_PERIOD_MS) * speed) % 1
      last = now
      draw(now)
    }

    if (reduced) draw(performance.now())
    else frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [cell])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="DitherUI"
      onPointerEnter={() => {
        hoverRef.current = true
        restartRef.current()
      }}
      onPointerLeave={() => {
        hoverRef.current = false
      }}
      className={cn("block [image-rendering:pixelated]", className)}
      style={{ width: TOTAL_COLS * cell, height: TOTAL_ROWS * cell }}
    />
  )
}
