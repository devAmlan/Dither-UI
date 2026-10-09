import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

const ColorStyles = {
  rose: "border-rose-900 bg-rose-600 hover:bg-rose-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(136_19_55/0.25),0_6px_14px_-4px_rgb(225_29_72/0.35)] focus-visible:ring-rose-500/40",
  blue: "border-blue-900 bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(30_58_138/0.25),0_6px_14px_-4px_rgb(37_99_235/0.35)] focus-visible:ring-blue-500/40",
  emerald: "border-emerald-900 bg-emerald-600 hover:bg-emerald-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(6_78_59/0.25),0_6px_14px_-4px_rgb(5_150_105/0.35)] focus-visible:ring-emerald-500/40",
  violet: "border-violet-900 bg-violet-600 hover:bg-violet-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(76_29_149/0.25),0_6px_14px_-4px_rgb(124_58_237/0.35)] focus-visible:ring-violet-500/40",
  amber: "border-amber-900 bg-amber-600 hover:bg-amber-500 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(120_53_15/0.25),0_6px_14px_-4px_rgb(217_119_6/0.35)] focus-visible:ring-amber-500/40",
  slate: "border-slate-950 bg-slate-800 hover:bg-slate-700 shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-1px_0_rgb(0_0_0/0.25),0_2px_4px_rgb(2_6_23/0.25),0_6px_14px_-4px_rgb(51_65_85/0.35)] focus-visible:ring-slate-500/40",
} as const

export type EmbossColor = keyof typeof ColorStyles

export type EmbossButtonProps = HTMLMotionProps<"button"> & {
  children: React.ReactNode
  /** Color theme of the button. */
  color?: EmbossColor
}

const springTransition = { type: "spring", stiffness: 500, damping: 30 } as const

export function EmbossButton({
  className,
  type = "button",
  color = "rose",
  children,
  onClick,
  ...props
}: EmbossButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="emboss-button"
      type={type}
      whileHover={reduceMotion ? undefined : { y: -1 }}
      whileTap={reduceMotion ? undefined : { y: 1, scale: 0.98 }}
      transition={springTransition}
      className={cn(
        "inline-flex h-10 font-sans shrink-0 cursor-pointer items-center justify-center rounded-lg border px-[22px] text-sm font-normal text-white",
        "transition-[background-color,box-shadow] duration-200",
        "focus-visible:ring-3 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        ColorStyles[color],
        className
      )}
      onClick={(event) => {
        play("tap")
        onClick?.(event)
      }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
