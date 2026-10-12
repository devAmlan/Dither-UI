import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"

export type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root>

function Slider({ className, defaultValue, value, min = 0, max = 100, ...props }: SliderProps) {
  const reduceMotion = useReducedMotion()
  const [isDragging, setIsDragging] = React.useState(false)

  const values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      onPointerDown={() => setIsDragging(true)}
      onPointerUp={() => setIsDragging(false)}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted"
      >
        <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      {values.map((_, index) => (
        <SliderPrimitive.Thumb key={index} data-slot="slider-thumb" className="block outline-none">
          <motion.span
            animate={reduceMotion ? undefined : { scale: isDragging ? 1.35 : 1 }}
            whileHover={reduceMotion ? undefined : { scale: 1.2 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="block size-4 rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 focus-visible:ring-3"
          />
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
