import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { ArrowRightIcon } from "lucide-react"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

const ColorStyles = {
  violet: "border-violet-500 from-violet-400 to-violet-600 hover:shadow-[0_6px_14px_-4px_rgb(124_58_237/0.6)] focus-visible:ring-violet-500/40",
  orange: "border-orange-500 from-orange-400 to-orange-600 hover:shadow-[0_6px_14px_-4px_rgb(234_88_12/0.6)] focus-visible:ring-orange-500/40",
  blue: "border-blue-500 from-blue-400 to-blue-600 hover:shadow-[0_6px_14px_-4px_rgb(37_99_235/0.6)] focus-visible:ring-blue-500/40",
  emerald: "border-emerald-500 from-emerald-400 to-emerald-600 hover:shadow-[0_6px_14px_-4px_rgb(5_150_105/0.6)] focus-visible:ring-emerald-500/40",
  rose: "border-rose-500 from-rose-400 to-rose-600 hover:shadow-[0_6px_14px_-4px_rgb(225_29_72/0.6)] focus-visible:ring-rose-500/40",
  slate: "border-slate-600 from-slate-600 to-slate-800 hover:shadow-[0_6px_14px_-4px_rgb(51_65_85/0.6)] focus-visible:ring-slate-500/40",
} as const

export type StitchedColor = keyof typeof ColorStyles

export type StitchedButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children: React.ReactNode
  /** Color theme of the button. */
  color?: StitchedColor
}

const springTransition = { type: "spring", stiffness: 500, damping: 30 } as const

export function StitchedButton({
  className,
  type = "button",
  color = "violet",
  children,
  onClick,
  ...props
}: StitchedButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="stitched-button"
      type={type}
      initial="rest"
      whileHover={reduceMotion ? undefined : "hover"}
      whileTap={reduceMotion ? undefined : "tap"}
      variants={{
        rest: { y: 0, scale: 1 },
        hover: { y: -1 },
        tap: { y: 0, scale: 0.97 },
      }}
      transition={springTransition}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl border-4 bg-gradient-to-b px-7 py-3 text-base font-medium text-white",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] transition-[filter,box-shadow] duration-200",
        "hover:brightness-110 focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        ColorStyles[color],
        className
      )}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[1px] rounded-xl border border-dashed border-white/70"
      />
      {children}
      <motion.span
        className="flex size-4 items-center justify-center [&>svg]:size-full"
        variants={{ rest: { x: 0 }, hover: { x: 3 }, tap: { x: 0 } }}
        transition={springTransition}
      >
        <ArrowRightIcon />
      </motion.span>
    </motion.button>
  )
}
