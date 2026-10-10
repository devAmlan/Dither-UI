import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  /** Switch size. */
  size?: "sm" | "default"
}

function Switch({
  className,
  size = "default",
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked ?? false)
  const resolvedChecked = checked ?? internalChecked

  function handleCheckedChange(next: boolean) {
    setInternalChecked(next)
    onCheckedChange?.(next)
  }

  const travel = size === "sm" ? 8 : 16

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      checked={resolvedChecked}
      onCheckedChange={handleCheckedChange}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 enabled:active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
        size === "sm" ? "h-3.5 w-6" : "h-5 w-9",
        resolvedChecked ? "bg-primary" : "bg-input",
        className
      )}
      {...props}
    >
      <motion.span
        data-slot="switch-thumb"
        animate={{ x: resolvedChecked ? travel : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-sm",
          size === "sm" ? "size-3" : "size-4"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
