import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

export type TextShimmerProps = React.ComponentProps<"span"> & {
  /** ms for one sweep of the shimmer */
  duration?: number
  /** Freeze the shimmer. */
  paused?: boolean
  /** Style the child element instead of rendering a span. */
  asChild?: boolean
}

function TextShimmer({ duration = 2000, paused = false, asChild = false, className, style, ...props }: TextShimmerProps) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="text-shimmer"
      style={{ "--shimmer-duration": `${duration}ms`, ...style } as React.CSSProperties}
      className={cn("shimmer inline-block", paused && "[animation-play-state:paused]", className)}
      {...props}
    />
  )
}

export { TextShimmer }
