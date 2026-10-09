import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Slider } from "@/components/ditherui/motion-slider"

const sliderCode = `import * as React from "react"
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

export { Slider }`

const sliderUsageCode = `import { Slider } from "@/components/ditherui/motion-slider"

export function Example() {
  return <Slider defaultValue={[40]} max={100} step={1} />
}`

const sliderProps = [
  { name: "value", type: "number[]", default: "—" },
  { name: "defaultValue", type: "number[]", default: "[min, max]" },
  { name: "min", type: "number", default: "0" },
  { name: "max", type: "number", default: "100" },
  { name: "step", type: "number", default: "1" },
  { name: "disabled", type: "boolean", default: "false" },
]

export function SliderPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Slider</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Slider"
        description="The Radix Slider with a thumb that grows on drag and hover instead of staying a fixed size — pricing calculators, usage limits, filters."
        component="slider"
        code={sliderCode}
        filename="components/ditherui/motion-slider.tsx"
        usageCode={sliderUsageCode}
        props={sliderProps}
        renderPreview={() => (
          <div className="flex w-full max-w-xs flex-col gap-8">
            <Slider defaultValue={[40]} max={100} step={1} />
            <Slider defaultValue={[25, 75]} max={100} step={1} />
            <Slider defaultValue={[60]} max={100} step={1} disabled />
          </div>
        )}
      />
    </div>
  )
}
