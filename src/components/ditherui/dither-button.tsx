import * as React from "react"
import { LoaderCircleIcon } from "lucide-react"
import { play } from "cuelume"

import { cn } from "@/lib/utils"
import { useDitherSpot } from "@/lib/use-dither-spot"

const CELL_PX = 3
const SPOT_RADIUS = 0.9
const SPOT_DENSITY = 0.7

const Size = { Sm: "sm", Md: "md", Lg: "lg" } as const
export type DitherButtonSize = (typeof Size)[keyof typeof Size]

const SIZE_CLASSES: Record<DitherButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-xs",
  md: "h-10 gap-2 px-5 text-sm",
  lg: "h-12 gap-2.5 px-7 text-base",
}

export type DitherButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  /** Label content. */
  children: React.ReactNode
  /** Control size. */
  size?: DitherButtonSize
  /** Icon shown before the label. */
  icon?: React.ReactNode
  /** Show a spinner, disable the button and set `aria-busy`. */
  loading?: boolean
}

/** A square-cornered button: hover grows a dithered fill from wherever the pointer enters, and a press sinks it into its hard shadow. */
export function DitherButton({
  className,
  type = "button",
  size = Size.Md,
  icon,
  loading = false,
  disabled,
  children,
  onClick,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  ...props
}: DitherButtonProps) {
  const { canvasRef, handlers } = useDitherSpot({ cellPx: CELL_PX, radius: SPOT_RADIUS, density: SPOT_DENSITY })

  return (
    <button
      data-slot="dither-button"
      type={type}
      className={cn(
        "group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-none border-2 border-foreground bg-background font-mono font-medium tracking-wide text-foreground uppercase shadow-[3px_3px_0_0_var(--foreground)] outline-none transition-[transform,box-shadow] duration-100",
        "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        "focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        SIZE_CLASSES[size],
        className
      )}
      onPointerEnter={(event) => {
        handlers.onPointerEnter(event)
        onPointerEnter?.(event)
      }}
      onPointerMove={(event) => {
        handlers.onPointerMove(event)
        onPointerMove?.(event)
      }}
      onPointerLeave={(event) => {
        handlers.onPointerLeave(event)
        onPointerLeave?.(event)
      }}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full text-foreground opacity-35 [image-rendering:pixelated]"
      />
      <span className="relative flex items-center gap-[inherit] [&>svg]:size-4">
        {loading ? <LoaderCircleIcon aria-hidden className="animate-spin" /> : icon}
        {children}
      </span>
    </button>
  )
}
