import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { LoaderCircleIcon } from "lucide-react"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

const ColorStyles = {
  emerald: "border-emerald-700 from-emerald-400 to-emerald-600 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(5_150_105/0.6)] focus-visible:ring-emerald-500/40",
  blue: "border-blue-700 from-blue-400 to-blue-600 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(37_99_235/0.6)] focus-visible:ring-blue-500/40",
  violet: "border-violet-700 from-violet-400 to-violet-600 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(124_58_237/0.6)] focus-visible:ring-violet-500/40",
  rose: "border-rose-700 from-rose-400 to-rose-600 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(225_29_72/0.6)] focus-visible:ring-rose-500/40",
  amber: "border-amber-700 from-amber-400 to-amber-600 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(217_119_6/0.6)] focus-visible:ring-amber-500/40",
  slate: "border-slate-800 from-slate-600 to-slate-800 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_6px_14px_-4px_rgb(51_65_85/0.6)] focus-visible:ring-slate-500/40",
} as const

export type BevelColor = keyof typeof ColorStyles

const SizeStyles = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
} as const

export type BevelButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  /** Label content. */
  children: React.ReactNode
  /** Color theme of the button. */
  color?: BevelColor
  /** Icon shown before the label. */
  icon?: React.ReactNode
  /** Control size. */
  size?: "sm" | "md" | "lg"
  /** Show a spinner, disable the button and set `aria-busy`. */
  loading?: boolean
}

const springTransition = { type: "spring", stiffness: 500, damping: 30 } as const

export function BevelButton({
  className,
  type = "button",
  color = "emerald",
  icon,
  size = "md",
  loading = false,
  disabled,
  children,
  onClick,
  ...props
}: BevelButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="bevel-button"
      type={type}
      initial="rest"
      whileHover={reduceMotion || disabled || loading ? undefined : "hover"}
      whileTap={reduceMotion || disabled || loading ? undefined : "tap"}
      variants={{
        rest: { y: 0, scale: 1 },
        hover: { y: -1 },
        tap: { y: 0, scale: 0.97 },
      }}
      transition={springTransition}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border bg-gradient-to-b font-semibold text-white",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1px_2px_rgb(0_0_0/0.2)] transition-[filter,box-shadow] duration-200",
        "hover:brightness-110 focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        SizeStyles[size],
        ColorStyles[color],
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
      {loading ? <LoaderCircleIcon aria-hidden className="size-4 animate-spin" /> : icon && (
        <motion.span
          className="flex size-4 items-center justify-center [&>svg]:size-full"
          variants={{
            rest: { rotate: 0, scale: 1 },
            hover: { rotate: -8, scale: 1.15 },
            tap: { rotate: 0, scale: 0.9 },
          }}
          transition={springTransition}
        >
          {icon}
        </motion.span>
      )}
      {children}
    </motion.button>
  )
}
