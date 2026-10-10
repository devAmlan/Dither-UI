import * as React from "react"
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
  from = "#f97316",
  to = "#ec4899",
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
        backgroundImage: `linear-gradient(90deg, ${from} 0%, ${from} 50%, ${to} 100%)`,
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
}
