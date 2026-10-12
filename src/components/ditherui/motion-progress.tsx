import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>

function Progress({ className, value, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator asChild>
        <motion.div
          data-slot="progress-indicator"
          className="h-full rounded-full bg-primary"
          initial={false}
          animate={{ width: `${value ?? 0}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
        />
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  )
}

export { Progress }
