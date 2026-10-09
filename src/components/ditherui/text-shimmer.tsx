import * as React from "react"

import { cn } from "@/lib/utils"

export type TextShimmerProps = React.ComponentProps<"span"> & {
  /** ms for one sweep of the shimmer */
  duration?: number
}

function TextShimmer({ duration = 2000, className, style, ...props }: TextShimmerProps) {
  return (
    <span
      data-slot="text-shimmer"
      style={{ "--shimmer-duration": `${duration}ms`, ...style } as React.CSSProperties}
      className={cn("shimmer inline-block text-foreground", className)}
      {...props}
    />
  )
}

export { TextShimmer }
