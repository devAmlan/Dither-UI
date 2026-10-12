import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { LoaderCircleIcon } from "lucide-react"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

export type BlurHoverButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  /** Shown beside the label at rest, and rises from the bottom, centered, on hover. */
  icon: React.ReactNode
  /** Label that dissolves letter by letter on hover. */
  children: string
  /** Control size. */
  size?: "sm" | "md" | "lg"
  /** Show a spinner, disable the button and set `aria-busy`. */
  loading?: boolean
}

const SizeStyles = {
  sm: "h-11 px-6 text-base [&_svg]:size-5",
  md: "h-14 px-8 text-lg [&_svg]:size-6",
  lg: "h-16 px-10 text-xl [&_svg]:size-7",
} as const

const iconSpring = { type: "spring", stiffness: 320, damping: 18 } as const

const labelVariants = {
  shown: { transition: { staggerChildren: 0.018, staggerDirection: -1 } },
  hidden: { transition: { staggerChildren: 0.018 } },
}

const letterVariants = {
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.3 } },
  hidden: { opacity: 0, y: -6, filter: "blur(8px)", transition: { duration: 0.22 } },
}

export function BlurHoverButton({
  icon,
  children,
  className,
  size = "md",
  loading = false,
  disabled,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  onClick,
  ...props
}: BlurHoverButtonProps) {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = React.useState(false)
  const shownIcon = loading ? <LoaderCircleIcon aria-hidden className="animate-spin" /> : icon

  return (
    <motion.button
      data-slot="blur-hover-button"
      type="button"
      whileTap={reduceMotion || disabled || loading ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      onPointerEnter={(event) => {
        setActive(true)
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        setActive(false)
        onPointerLeave?.(event)
      }}
      onFocus={(event) => {
        setActive(true)
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setActive(false)
        onBlur?.(event)
      }}
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center rounded-2xl bg-[radial-gradient(120%_160%_at_15%_0%,var(--color-neutral-500),transparent_55%),linear-gradient(135deg,var(--color-neutral-950),var(--color-neutral-800)_55%,var(--color-neutral-900))] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),inset_0_-10px_18px_rgb(0_0_0/0.4)] ring-1 ring-white/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        SizeStyles[size],
        className
      )}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {/* Emerging icon sits first in the DOM so it rises beneath the resting content. */}
      <motion.span
        aria-hidden
        initial={false}
        animate={
          active
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 28, filter: "blur(12px)" }
        }
        transition={active ? { ...iconSpring, delay: 0.12 } : { duration: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {shownIcon}
      </motion.span>

      <span className="relative inline-flex items-center gap-3 whitespace-nowrap">
        <motion.span
          initial={false}
          animate={active ? { opacity: 0, filter: "blur(8px)" } : { opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.25 }}
          className="flex"
        >
          {shownIcon}
        </motion.span>
        <motion.span
          initial={false}
          animate={active ? "hidden" : "shown"}
          variants={labelVariants}
          aria-label={children}
          className="inline-flex"
        >
          {Array.from(children).map((char, index) => (
            <motion.span key={index} aria-hidden variants={letterVariants} className="inline-block">
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </motion.span>
      </span>
    </motion.button>
  )
}
