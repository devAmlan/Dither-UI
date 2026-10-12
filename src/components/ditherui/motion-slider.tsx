import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion"

import { cn } from "@/lib/utils"

const SliderVariant = { Default: "default", Slosh: "slosh" } as const
export type SliderVariant = (typeof SliderVariant)[keyof typeof SliderVariant]

export type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  variant?: SliderVariant
}

// The fill chases the handle on an underdamped spring, so a fast drag
// overshoots the handle and sloshes back.
function SloshRange({
  percent,
  isDragging,
  reduceMotion,
}: {
  percent: number
  isDragging: boolean
  reduceMotion: boolean | null
}) {
  const fill = useSpring(percent, reduceMotion ? { duration: 0 } : { stiffness: 140, damping: 7, mass: 1 })
  React.useEffect(() => fill.set(percent), [fill, percent])
  const width = useTransform(fill, (v) => `${Math.max(0, v)}%`)
  return (
    <>
      <motion.div
        data-slot="slider-range"
        style={{ width }}
        className="absolute h-full bg-muted-foreground/40"
      />
      {/* handle is drawn inside the track so it stays inset at both ends */}
      <motion.span
        animate={reduceMotion ? undefined : { scaleY: isDragging ? 1.3 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{ left: `calc(${percent}% + ${8 - percent * 0.2}px)` }}
        className="pointer-events-none absolute top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-foreground"
      />
    </>
  )
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  variant = SliderVariant.Default,
  onValueChange,
  ...props
}: SliderProps) {
  const reduceMotion = useReducedMotion()
  const [isDragging, setIsDragging] = React.useState(false)
  const [internal, setInternal] = React.useState(defaultValue?.[0] ?? min)
  const current = value?.[0] ?? internal
  const percent = max === min ? 0 : ((current - min) / (max - min)) * 100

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
      onValueChange={(v) => {
        setInternal(v[0] ?? min)
        onValueChange?.(v)
      }}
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
        className={cn(
          "relative w-full grow overflow-hidden bg-muted",
          variant === SliderVariant.Slosh ? "h-12 rounded-2xl" : "h-1.5 rounded-full"
        )}
      >
        {variant === SliderVariant.Slosh ? (
          <SloshRange percent={percent} isDragging={isDragging} reduceMotion={reduceMotion} />
        ) : (
          <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-primary" />
        )}
      </SliderPrimitive.Track>
      {values.map((_, index) => (
        <SliderPrimitive.Thumb key={index} data-slot="slider-thumb" className={cn("block outline-none", variant === SliderVariant.Slosh && "size-4")}>
          {variant === SliderVariant.Slosh ? null : (
            <motion.span
              animate={reduceMotion ? undefined : { scale: isDragging ? 1.35 : 1 }}
              whileHover={reduceMotion ? undefined : { scale: 1.2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="block size-4 rounded-full border-2 border-primary bg-background shadow-sm ring-ring/50 focus-visible:ring-3"
            />
          )}
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
