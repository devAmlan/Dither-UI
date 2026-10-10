import * as React from "react"

import { cn } from "@/lib/utils"

const LoaderVariant = { Dither: "dither" } as const
export type LoaderVariant = (typeof LoaderVariant)[keyof typeof LoaderVariant]

const GRID = 3
const CYCLE_S = 1.6
// Delay between neighbouring diagonals: the wave reaches the bottom-right last.
const DIAGONAL_STEP_S = 0.14
const BLOCKS = Array.from({ length: GRID * GRID }, (_, i) => ({
  key: i,
  diagonal: Math.floor(i / GRID) + (i % GRID),
}))

export type LoaderProps = React.ComponentProps<"div"> & {
  variant?: LoaderVariant
  /** Rendered size in px of the whole cube. */
  size?: number
}

/** 3x3 blocks; a wave sweeps from the top-left block to the bottom-right, each block swelling from a dot to full size and dimming back. */
function DitherCube({ size = 24, className, style, ...props }: Omit<LoaderProps, "variant">) {
  return (
    <div
      data-slot="loader"
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size, ...style }}
      className={cn("grid grid-cols-3 grid-rows-3 gap-[8%] text-foreground", className)}
      {...props}
    >
      {BLOCKS.map(({ key, diagonal }) => (
        <span
          key={key}
          style={{ animation: `loader-wave ${CYCLE_S}s ease-in-out ${diagonal * DIAGONAL_STEP_S}s infinite` }}
          className="rounded-[22%] bg-current motion-reduce:!animate-none"
        />
      ))}
    </div>
  )
}

function Loader({ variant = LoaderVariant.Dither, ...props }: LoaderProps) {
  switch (variant) {
    case LoaderVariant.Dither:
      return <DitherCube {...props} />
  }
}

export { Loader }
