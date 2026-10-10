import * as React from "react"
import { Link } from "@tanstack/react-router"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { MotionButton } from "@/components/ditherui/motion-button"
import { GradientButton } from "@/components/ditherui/gradient-button"
import { ArrowFillButton } from "@/components/ditherui/arrow-fill-button"
import arrowFillCode from "@/components/ditherui/arrow-fill-button.tsx?raw"
import { BevelButton, type BevelColor } from "@/components/ditherui/bevel-button"
import bevelCode from "@/components/ditherui/bevel-button.tsx?raw"
import { EmbossButton, type EmbossColor } from "@/components/ditherui/emboss-button"
import embossCode from "@/components/ditherui/emboss-button.tsx?raw"
import { StitchedButton, type StitchedColor } from "@/components/ditherui/stitched-button"
import stitchedCode from "@/components/ditherui/stitched-button.tsx?raw"
import { BlurHoverButton } from "@/components/ditherui/blur-hover-button"
import blurHoverCode from "@/components/ditherui/blur-hover-button.tsx?raw"
import { AppleLogoIcon } from "@/components/ditherui/apple-logo-icon"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import {
  BookmarkIcon,
  CopyIcon,
  HeartIcon,
  LayersIcon,
  MoonIcon,
  ShoppingCartIcon,
  SunIcon,
  UserCheckIcon,
  UserPlusIcon,
} from "lucide-react"
// import { GlassButton } from "@/components/ditherui/glass-button" // WIP, revisit later

const buttonCode = `import * as React from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion"
import { type VariantProps } from "class-variance-authority"

import { play } from "cuelume"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type MotionButtonProps = HTMLMotionProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    ref?: React.Ref<HTMLButtonElement>
    /** Spawn a ripple from the press point. Off by default. */
    ripple?: boolean
  }

type Ripple = { id: number; x: number; y: number; size: number }

const pressTransition = { type: "spring", stiffness: 500, damping: 30 } as const

export function MotionButton({
  ref,
  className,
  variant = "default",
  size = "default",
  ripple = false,
  onPointerDown,
  children,
  onClick,
  ...props
}: MotionButtonProps) {
  const reduceMotion = useReducedMotion()
  const [ripples, setRipples] = React.useState<Ripple[]>([])
  const nextId = React.useRef(0)

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (ripple && !reduceMotion) {
      const rect = event.currentTarget.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 2
      nextId.current += 1
      setRipples((prev) => [
        ...prev,
        { id: nextId.current, x: event.clientX - rect.left, y: event.clientY - rect.top, size },
      ])
    }
    onPointerDown?.(event)
  }

  return (
    <motion.button
      ref={ref}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={pressTransition}
      onPointerDown={handlePointerDown}
      className={cn(buttonVariants({ variant, size, className }), ripple && "relative overflow-hidden")}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      {...props}
    >
      {ripple && !reduceMotion && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          <AnimatePresence>
            {ripples.map((r) => (
              <motion.span
                key={r.id}
                className="absolute rounded-full bg-current/25"
                style={{ left: r.x, top: r.y, width: r.size, height: r.size, x: "-50%", y: "-50%" }}
                initial={{ scale: 0, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                onAnimationComplete={() =>
                  setRipples((prev) => prev.filter((x) => x.id !== r.id))
                }
              />
            ))}
          </AnimatePresence>
        </span>
      )}
      {children as React.ReactNode}
    </motion.button>
  )
}`

const usageCode = `import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <div className="flex gap-2">
      <MotionButton>Save changes</MotionButton>
      <MotionButton variant="outline">Cancel</MotionButton>
      <MotionButton ripple>Tap me</MotionButton>
    </div>
  )
}`

const motionProps = [
  { name: "variant", type: '"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"', default: '"default"' },
  { name: "size", type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"', default: '"default"' },
  { name: "ripple", type: "boolean", default: "false" },
]

const gradientPresets = [
  { name: "Sunset", from: "#f97316", to: "#ec4899" },
  { name: "Ocean", from: "#06b6d4", to: "#2563eb" },
  { name: "Violet", from: "#8b5cf6", to: "#d946ef" },
  { name: "Emerald", from: "#10b981", to: "#14b8a6" },
] as const

type GradientPreset = (typeof gradientPresets)[number]

function buildGradientButtonCode(preset: GradientPreset) {
  return `import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { ArrowRightIcon } from "lucide-react"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

export type GradientButtonProps = HTMLMotionProps<"button"> & {
  size?: "default" | "sm" | "lg"
  /** Solid color shown at rest. */
  from?: string
  /** Color revealed by the gradient sweep on hover. */
  to?: string
}

const sizeClasses: Record<NonNullable<GradientButtonProps["size"]>, string> = {
  sm: "h-10 gap-2 py-1 pr-1 pl-4 text-sm",
  default: "h-14 gap-3 py-1.5 pr-1.5 pl-6 text-base",
  lg: "h-16 gap-3 py-2 pr-2 pl-7 text-lg",
}

const iconSizeClasses: Record<NonNullable<GradientButtonProps["size"]>, string> = {
  sm: "size-8",
  default: "size-11",
  lg: "size-12",
}

export function GradientButton({
  className,
  size = "default",
  from = "${preset.from}",
  to = "${preset.to}",
  children,
  style,
  onClick,
  ...props
}: GradientButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="gradient-button"
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      style={{
        backgroundImage: \`linear-gradient(90deg, \${from} 0%, \${from} 50%, \${to} 100%)\`,
        backgroundSize: "200% 100%",
        ...style,
      }}
      className={cn(
        "group inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-[position:0%_50%] font-bold text-white",
        "transition-[background-position] duration-500 ease-out hover:bg-[position:100%_50%]",
        sizeClasses[size],
        className
      )}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      {...props}
    >
      {children as React.ReactNode}
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/90 text-neutral-900",
          iconSizeClasses[size]
        )}
      >
        <ArrowRightIcon className="absolute size-1/2 translate-x-0 opacity-100 transition-[opacity,translate] duration-300 ease-out group-hover:translate-x-6 group-hover:opacity-0" />
        <ArrowRightIcon className="absolute size-1/2 -translate-x-6 opacity-0 transition-[opacity,translate] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </motion.button>
  )
}`
}

function buildGradientUsageCode(preset: GradientPreset) {
  return `import { GradientButton } from "@/components/ditherui/gradient-button"
import { ArrowFillButton } from "@/components/ditherui/arrow-fill-button"
import arrowFillCode from "@/components/ditherui/arrow-fill-button.tsx?raw"

export function Example() {
  return (
    <GradientButton from="${preset.from}" to="${preset.to}">
      Start Building
    </GradientButton>
  )
}`
}

const gradientProps = [
  { name: "size", type: '"default" | "sm" | "lg"', default: '"default"' },
  { name: "from", type: "string", default: '"#f97316"' },
  { name: "to", type: "string", default: '"#ec4899"' },
]

const actionSwapCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton, type MotionButtonProps } from "@/components/ditherui/motion-button"

export type ActionSwapButtonProps = Omit<MotionButtonProps, "onClick"> & {
  /**
   * "pulse" swaps to the active state on click, then reverts on its own —
   * for confirmations like "Copied!". "toggle" flips between the two states
   * on every click and stays there — for persistent states like light/dark.
   */
  mode?: "pulse" | "toggle"
  idleLabel: React.ReactNode
  activeLabel: React.ReactNode
  idleIcon?: React.ReactNode
  activeIcon?: React.ReactNode
  /** Milliseconds to hold the active state before reverting to idle. Only used in "pulse" mode. */
  resetAfter?: number
  /** Extra classes applied only in the active state — e.g. a colored bg/border/text for a liked/saved look. */
  activeClassName?: string
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
}

function ActionSwapButton({
  mode = "pulse",
  idleLabel,
  activeLabel,
  idleIcon,
  activeIcon = <CheckIcon className="size-4" />,
  resetAfter = 1600,
  activeClassName,
  onClick,
  className,
  ...props
}: ActionSwapButtonProps) {
  const [active, setActive] = React.useState(false)

  React.useEffect(() => {
    if (mode !== "pulse" || !active) return
    const timer = setTimeout(() => setActive(false), resetAfter)
    return () => clearTimeout(timer)
  }, [mode, active, resetAfter])

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setActive((prev) => (mode === "toggle" ? !prev : true))
    onClick?.(event)
  }

  return (
    <MotionButton
      onClick={handleClick}
      className={cn("overflow-hidden", className, active && activeClassName)}
      {...props}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={active ? "active" : "idle"}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className="inline-flex items-center gap-1.5"
        >
          {active ? activeIcon : idleIcon}
          {active ? activeLabel : idleLabel}
        </motion.span>
      </AnimatePresence>
    </MotionButton>
  )
}

export { ActionSwapButton }`

const actionSwapUsageCode = `import { CopyIcon, HeartIcon } from "lucide-react"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"

export function Example() {
  return (
    <>
      {/* Pulse: reverts back to idle on its own */}
      <ActionSwapButton
        mode="pulse"
        variant="outline"
        idleIcon={<CopyIcon className="size-4" />}
        idleLabel="Copy link"
        activeLabel="Copied!"
      />

      {/* Colored: toggle mode + activeClassName for a liked look */}
      <ActionSwapButton
        mode="toggle"
        variant="outline"
        idleIcon={<HeartIcon className="size-4" />}
        idleLabel="Like"
        activeIcon={<HeartIcon className="size-4 fill-current" />}
        activeLabel="Liked"
        activeClassName="border-status-bad/30 bg-status-bad/10 text-status-bad hover:bg-status-bad/15 dark:border-status-bad/30"
      />
    </>
  )
}`

const actionSwapProps = [
  { name: "mode", type: '"pulse" | "toggle"', default: '"pulse"' },
  { name: "idleLabel", type: "React.ReactNode", default: "—" },
  { name: "activeLabel", type: "React.ReactNode", default: "—" },
  { name: "idleIcon", type: "React.ReactNode", default: "—" },
  { name: "activeIcon", type: "React.ReactNode", default: "<CheckIcon />" },
  { name: "resetAfter", type: "number", default: "1600" },
  { name: "activeClassName", type: "string", default: "—" },
]

/* Glassmorphism Button — WIP, revisit later
const glassButtonCode = `import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

export type GlassButtonProps = HTMLMotionProps<"button"> & {
  size?: "default" | "sm" | "lg"
}

const sizeClasses: Record<NonNullable<GlassButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-sm",
  default: "px-6 py-3.5 text-base",
  lg: "px-8 py-4 text-lg",
}

export function GlassButton({
  className,
  size = "default",
  type = "button",
  children,
  ...props
}: GlassButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="glass-button"
      type={type}
      style={{ transformPerspective: 600 }}
      whileHover={reduceMotion ? undefined : { scale: 0.975 }}
      whileTap={reduceMotion ? undefined : { scale: 0.95, rotateX: 25 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className={cn(
        "glass-liquid-btn relative cursor-pointer rounded-full border-none outline-none",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      <style>{\`
        @property --glass-angle-1 {
          syntax: "<angle>";
          inherits: false;
          initial-value: -75deg;
        }
        @property --glass-angle-2 {
          syntax: "<angle>";
          inherits: false;
          initial-value: -45deg;
        }
        .glass-liquid-btn {
          background: linear-gradient(-75deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05));
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2),
            0 0 0.1em 0.25em rgba(255, 255, 255, 0.2) inset,
            0 0 0 0 rgba(255, 255, 255, 1);
          backdrop-filter: blur(clamp(1px, 0.125em, 4px));
          transition: box-shadow 400ms cubic-bezier(0.25, 1, 0.5, 1), backdrop-filter 400ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover {
          backdrop-filter: blur(0.01em);
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.15em 0.05em -0.1em rgba(0, 0, 0, 0.25),
            0 0 0.05em 0.1em rgba(255, 255, 255, 0.5) inset,
            0 0 0 0 rgba(255, 255, 255, 1);
        }
        .glass-liquid-btn:active {
          box-shadow:
            inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
            inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
            0 0.125em 0.125em -0.125em rgba(0, 0, 0, 0.2),
            0 0 0.1em 0.25em rgba(255, 255, 255, 0.2) inset,
            0 0.225em 0.05em 0 rgba(0, 0, 0, 0.05),
            0 0.25em 0 0 rgba(255, 255, 255, 0.75),
            inset 0 0.25em 0.05em 0 rgba(0, 0, 0, 0.15);
        }
        .glass-liquid-btn::after {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          box-sizing: border-box;
          background:
            conic-gradient(from var(--glass-angle-1) at 50% 50%, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0) 5% 40%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0) 60% 95%, rgba(0, 0, 0, 0.5)),
            linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: --glass-angle-1 500ms ease;
          box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.5);
          pointer-events: none;
        }
        .glass-liquid-btn:hover::after {
          --glass-angle-1: -125deg;
        }
        .glass-liquid-btn:active::after {
          --glass-angle-1: -75deg;
        }
        .glass-liquid-text {
          text-shadow: 0 0.25em 0.05em rgba(0, 0, 0, 0.1);
          transition: text-shadow 400ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover .glass-liquid-text {
          text-shadow: 0.025em 0.025em 0.025em rgba(0, 0, 0, 0.12);
        }
        .glass-liquid-btn:active .glass-liquid-text {
          text-shadow: 0.025em 0.25em 0.05em rgba(0, 0, 0, 0.12);
        }
        .glass-liquid-shine {
          position: absolute;
          inset: 0.5px;
          border-radius: inherit;
          background: linear-gradient(var(--glass-angle-2), rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.5) 40% 50%, rgba(255, 255, 255, 0) 55%);
          mix-blend-mode: screen;
          pointer-events: none;
          background-size: 200% 200%;
          background-position: 0% 50%;
          background-repeat: no-repeat;
          transition: background-position 500ms cubic-bezier(0.25, 1, 0.5, 1), --glass-angle-2 500ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .glass-liquid-btn:hover .glass-liquid-shine {
          background-position: 25% 50%;
        }
        .glass-liquid-btn:active .glass-liquid-shine {
          background-position: 50% 15%;
          --glass-angle-2: -15deg;
        }
      \`}</style>
      <span className="glass-liquid-text relative block font-medium tracking-tight text-neutral-800 select-none">
        {children as React.ReactNode}
      </span>
      <span className="glass-liquid-shine" />
    </motion.button>
  )
}
`

const glassUsageCode = `import { GlassButton } from "@/components/ditherui/glass-button"

export function Example() {
  return <GlassButton>Continue</GlassButton>
}`

const glassProps = [{ name: "size", type: '"default" | "sm" | "lg"', default: '"default"' }]
*/

const arrowFillUsageCode = `import { ArrowFillButton } from "@/components/ditherui/arrow-fill-button"

export function Example() {
  return <ArrowFillButton hoverLabel="Start building">Get DitherUI</ArrowFillButton>
}`

const blurHoverUsageCode = `import { AppleLogoIcon } from "@/components/ditherui/apple-logo-icon"
import { BlurHoverButton } from "@/components/ditherui/blur-hover-button"

export function Example() {
  return <BlurHoverButton icon={<AppleLogoIcon />}>Download for macOS</BlurHoverButton>
}`

const blurHoverProps = [
  { name: "icon", type: "React.ReactNode", default: "—" },
  { name: "children", type: "string", default: "—" },
]

const bevelUsageCode = `import { LayersIcon } from "lucide-react"

import { BevelButton } from "@/components/ditherui/bevel-button"

export function Example() {
  return (
    <BevelButton color="violet" icon={<LayersIcon />}>
      Browse Templates
    </BevelButton>
  )
}`

const bevelSwatches: { color: BevelColor; swatch: string }[] = [
  { color: "emerald", swatch: "bg-emerald-500" },
  { color: "blue", swatch: "bg-blue-500" },
  { color: "violet", swatch: "bg-violet-500" },
  { color: "rose", swatch: "bg-rose-500" },
  { color: "amber", swatch: "bg-amber-500" },
  { color: "slate", swatch: "bg-slate-700" },
]

const bevelProps = [
  { name: "color", type: '"emerald" | "blue" | "violet" | "rose" | "amber" | "slate"', default: '"emerald"' },
  { name: "icon", type: "React.ReactNode", default: "—" },
  { name: "children", type: "React.ReactNode", default: "—" },
]

const embossUsageCode = `import { EmbossButton } from "@/components/ditherui/emboss-button"

export function Example() {
  return <EmbossButton color="rose">Get Started</EmbossButton>
}`

const embossSwatches: { color: EmbossColor; swatch: string }[] = [
  { color: "rose", swatch: "bg-rose-600" },
  { color: "blue", swatch: "bg-blue-600" },
  { color: "emerald", swatch: "bg-emerald-600" },
  { color: "violet", swatch: "bg-violet-600" },
  { color: "amber", swatch: "bg-amber-600" },
  { color: "slate", swatch: "bg-slate-800" },
]

const embossProps = [
  { name: "color", type: '"rose" | "blue" | "emerald" | "violet" | "amber" | "slate"', default: '"rose"' },
  { name: "children", type: "React.ReactNode", default: "—" },
]

const stitchedUsageCode = `import { StitchedButton } from "@/components/ditherui/stitched-button"

export function Example() {
  return <StitchedButton color="violet">Join the waitlist</StitchedButton>
}`

const stitchedSwatches: { color: StitchedColor; swatch: string }[] = [
  { color: "violet", swatch: "bg-violet-500" },
  { color: "orange", swatch: "bg-orange-500" },
  { color: "blue", swatch: "bg-blue-500" },
  { color: "emerald", swatch: "bg-emerald-500" },
  { color: "rose", swatch: "bg-rose-500" },
  { color: "slate", swatch: "bg-slate-700" },
]

const stitchedProps = [
  { name: "color", type: '"violet" | "orange" | "blue" | "emerald" | "rose" | "slate"', default: '"violet"' },
  { name: "children", type: "React.ReactNode", default: "—" },
]

const arrowFillProps = [
  { name: "hoverLabel", type: "ReactNode", default: "children" },
  { name: "from", type: "string", default: '"#8b64ff"' },
  { name: "to", type: "string", default: '"#6232e0"' },
]

export function ButtonPage() {
  const [embossColor, setEmbossColor] = React.useState<EmbossColor>(embossSwatches[0].color)
  const [stitchedColor, setStitchedColor] = React.useState<StitchedColor>(stitchedSwatches[0].color)
  const [bevelColor, setBevelColor] = React.useState<BevelColor>(bevelSwatches[0].color)
  const [gradientPreset, setGradientPreset] = React.useState<GradientPreset>(gradientPresets[0])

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
            <BreadcrumbPage>Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Motion Button"
        description="The shadcn Button with a subtle spring scale on hover and press, an optional ripple, and respect for reduced-motion preferences — all via Framer Motion."
        component="button"
        slug="motion-button"
        code={buttonCode}
        filename="components/ditherui/motion-button.tsx"
        usageCode={usageCode}
        props={motionProps}
        renderPreview={() => (
          <>
            <MotionButton>Default</MotionButton>
            <MotionButton variant="outline">Outline</MotionButton>
            <MotionButton variant="secondary">Secondary</MotionButton>
            <MotionButton variant="ghost">Ghost</MotionButton>
            <MotionButton variant="destructive">Destructive</MotionButton>
            <MotionButton ripple>Tap me</MotionButton>
          </>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Gradient CTA Button"
        description="A pill button that's solid at rest and sweeps into a gradient on hover. Pick a color pair in the corner."
        component="gradient-button"
        code={buildGradientButtonCode(gradientPreset)}
        filename="components/ditherui/gradient-button.tsx"
        usageCode={buildGradientUsageCode(gradientPreset)}
        props={gradientProps}
        renderPreview={() => (
          <>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {gradientPresets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  aria-label={preset.name}
                  onClick={() => setGradientPreset(preset)}
                  style={{ backgroundImage: `linear-gradient(90deg, ${preset.from}, ${preset.to})` }}
                  className={cn(
                    "relative size-6 shrink-0 rounded-full ring-offset-2 ring-offset-background transition-transform",
                    gradientPreset.name !== preset.name && "hover:scale-110"
                  )}
                >
                  {gradientPreset.name === preset.name && (
                    <motion.span
                      layoutId="gradient-swatch-ring"
                      className="absolute -inset-1 rounded-full ring-2 ring-foreground"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={gradientPreset.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <GradientButton from={gradientPreset.from} to={gradientPreset.to}>
                  Start Building
                </GradientButton>
              </motion.div>
            </AnimatePresence>
          </>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Arrow Fill Button"
        description="A dark button with a gradient arrow tile. On hover it fills white from the exact spot the pointer entered while the label rolls to a new line of copy and the arrow slides in from the left; it drains back toward wherever the pointer leaves."
        component="arrow-fill-button"
        code={arrowFillCode}
        filename="components/ditherui/arrow-fill-button.tsx"
        usageCode={arrowFillUsageCode}
        props={arrowFillProps}
        renderPreview={() => (
          <ArrowFillButton hoverLabel="Start building">Get DitherUI</ArrowFillButton>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Bevel Button"
        description="A glossy button, in six colors, with a bevelled top highlight and a leading icon. Hover lifts it with a soft glow while the icon tilts; press springs it down."
        component="bevel-button"
        code={bevelCode}
        filename="components/ditherui/bevel-button.tsx"
        usageCode={bevelUsageCode}
        props={bevelProps}
        renderPreview={() => (
          <>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {bevelSwatches.map((item) => (
                <button
                  key={item.color}
                  type="button"
                  aria-label={item.color}
                  onClick={() => setBevelColor(item.color)}
                  className={cn(
                    "relative size-6 shrink-0 rounded-full ring-offset-2 ring-offset-background transition-transform",
                    item.swatch,
                    bevelColor !== item.color && "hover:scale-110"
                  )}
                >
                  {bevelColor === item.color && (
                    <motion.span
                      layoutId="bevel-swatch-ring"
                      className="absolute -inset-1 rounded-full ring-2 ring-foreground"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
            <BevelButton color={bevelColor} icon={<LayersIcon />}>
              Browse Templates
            </BevelButton>
          </>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Emboss Button"
        description="A solid rose button with a dark outline, a soft top highlight and a drop glow. Hover lifts it and brightens the glow; press springs it down."
        component="emboss-button"
        code={embossCode}
        filename="components/ditherui/emboss-button.tsx"
        usageCode={embossUsageCode}
        props={embossProps}
        renderPreview={() => (
          <>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {embossSwatches.map((item) => (
                <button
                  key={item.color}
                  type="button"
                  aria-label={item.color}
                  onClick={() => setEmbossColor(item.color)}
                  className={cn(
                    "relative size-6 shrink-0 rounded-full ring-offset-2 ring-offset-background transition-transform",
                    item.swatch,
                    embossColor !== item.color && "hover:scale-110"
                  )}
                >
                  {embossColor === item.color && (
                    <motion.span
                      layoutId="emboss-swatch-ring"
                      className="absolute -inset-1 rounded-full ring-2 ring-foreground"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
            <EmbossButton color={embossColor}>Get Started</EmbossButton>
          </>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Stitched Button"
        description="A gradient button with a solid outer ring and a dashed white line stitched just inside it, in six colors. Hover lifts it while the arrow slides forward; press springs it down."
        component="stitched-button"
        code={stitchedCode}
        filename="components/ditherui/stitched-button.tsx"
        usageCode={stitchedUsageCode}
        props={stitchedProps}
        renderPreview={() => (
          <>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {stitchedSwatches.map((item) => (
                <button
                  key={item.color}
                  type="button"
                  aria-label={item.color}
                  onClick={() => setStitchedColor(item.color)}
                  className={cn(
                    "relative size-6 shrink-0 rounded-full ring-offset-2 ring-offset-background transition-transform",
                    item.swatch,
                    stitchedColor !== item.color && "hover:scale-110"
                  )}
                >
                  {stitchedColor === item.color && (
                    <motion.span
                      layoutId="stitched-swatch-ring"
                      className="absolute -inset-1 rounded-full ring-2 ring-foreground"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
            <StitchedButton color={stitchedColor}>Join the waitlist</StitchedButton>
          </>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Blur Hover Button"
        description="Hover and the label dissolves letter by letter into a blur while the icon slides up from the bottom edge — out of focus, then springing sharp at the center. Move away and everything blurs back. The width never changes, so nothing around it shifts."
        component="blur-hover-button"
        code={blurHoverCode}
        filename="components/ditherui/blur-hover-button.tsx"
        usageCode={blurHoverUsageCode}
        props={blurHoverProps}
        renderPreview={() => (
          <div className="flex w-full items-center justify-center rounded-xl bg-muted p-10">
            <BlurHoverButton icon={<AppleLogoIcon />}>
              Download for macOS
            </BlurHoverButton>
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Action Swap Button"
        description="A button whose label and icon swap on click. Pulse mode reverts back on its own (a confirmation like 'Copied!'); toggle mode stays swapped until clicked again (a persistent state like light/dark) — switch between them with the mode prop."
        component="action-swap-button"
        code={actionSwapCode}
        filename="components/ditherui/action-swap-button.tsx"
        usageCode={actionSwapUsageCode}
        props={actionSwapProps}
        renderPreview={() => (
          <div className="flex flex-col flex-wrap items-start justify-center gap-x-12 gap-y-10 sm:flex-row">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-foreground">Pulse — reverts on its own</p>
              <div className="flex flex-wrap items-center gap-3">
                <ActionSwapButton
                  mode="pulse"
                  variant="outline"
                  idleIcon={<CopyIcon className="size-4" />}
                  idleLabel="Copy link"
                  activeLabel="Copied!"
                />
                <ActionSwapButton
                  mode="pulse"
                  variant="secondary"
                  idleIcon={<ShoppingCartIcon className="size-4" />}
                  idleLabel="Add to cart"
                  activeLabel="Added"
                />
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-foreground">Toggle — stays until clicked again</p>
              <div className="flex flex-wrap items-center gap-3">
                <ActionSwapButton
                  mode="toggle"
                  variant="outline"
                  idleIcon={<SunIcon className="size-4" />}
                  idleLabel="Light"
                  activeIcon={<MoonIcon className="size-4" />}
                  activeLabel="Dark"
                />
                <ActionSwapButton
                  mode="toggle"
                  variant="outline"
                  idleIcon={<UserPlusIcon className="size-4" />}
                  idleLabel="Follow"
                  activeIcon={<UserCheckIcon className="size-4" />}
                  activeLabel="Following"
                />
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-foreground">Colored — toggle + activeClassName</p>
              <div className="flex flex-wrap items-center gap-3">
                <ActionSwapButton
                  mode="toggle"
                  variant="outline"
                  idleIcon={<HeartIcon className="size-4" />}
                  idleLabel="Like"
                  activeIcon={<HeartIcon className="size-4 fill-current" />}
                  activeLabel="Liked"
                  activeClassName="border-status-bad/30 bg-status-bad/10 text-status-bad hover:bg-status-bad/15 dark:border-status-bad/30"
                />
                <ActionSwapButton
                  mode="toggle"
                  variant="outline"
                  idleIcon={<BookmarkIcon className="size-4" />}
                  idleLabel="Save"
                  activeIcon={<BookmarkIcon className="size-4 fill-current" />}
                  activeLabel="Saved"
                  activeClassName="border-status-warn/30 bg-status-warn/10 text-status-warn hover:bg-status-warn/15 dark:border-status-warn/30"
                />
              </div>
            </div>
          </div>
        )}
      />

      {/* Glassmorphism Button — WIP, revisit later
      <Separator />

      <ComponentDocSection
        title="Glassmorphism Button"
        description="A frosted-glass button with a translucent, blurred backdrop and a subtle press scale."
        component="glass-button"
        code={glassButtonCode}
        filename="components/ditherui/glass-button.tsx"
        usageCode={glassUsageCode}
        props={glassProps}
        previewClassName="bg-neutral-900"
        renderPreview={() => (
          <>
            <GlassButton>Continue</GlassButton>
            <GlassButton size="lg">Get Started</GlassButton>
          </>
        )}
      />
      */}
    </div>
  )
}
