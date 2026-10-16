import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Slider } from "@/components/ditherui/motion-slider"

const sliderCode = `import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react"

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
  const width = useTransform(fill, (v) => \`\${Math.max(0, v)}%\`)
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
        style={{ left: \`calc(\${percent}% + \${8 - percent * 0.2}px)\` }}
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

export { Slider }`

const sliderUsageCode = `import { Slider } from "@/components/ditherui/motion-slider"

export function Example() {
  return <Slider defaultValue={[40]} max={100} step={1} />
}`

const sloshUsageCode = `import { Slider } from "@/components/ditherui/motion-slider"

export function Example() {
  return <Slider variant="slosh" defaultValue={[55]} max={100} className="max-w-sm" />
}`

const sliderProps = [
  { name: "value", type: "number[]", default: "—" },
  { name: "defaultValue", type: "number[]", default: "[min, max]" },
  { name: "min", type: "number", default: "0" },
  { name: "max", type: "number", default: "100" },
  { name: "step", type: "number", default: "1" },
  { name: "variant", type: '"default" | "slosh"', default: '"default"' },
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

      <ComponentDocSection
        title="Slosh Slider"
        description="A slider whose fill has weight: drag fast and it sloshes past the handle, then settles back."
        component="slider"
        slug="slosh-slider"
        code={sliderCode}
        filename="components/ditherui/motion-slider.tsx"
        usageCode={sloshUsageCode}
        props={sliderProps}
        renderPreview={() => (
          <Slider variant="slosh" defaultValue={[55]} max={100} className="max-w-sm" />
        )}
      />
      <ComponentGuide slug="slider" />
    </div>
  )
}
