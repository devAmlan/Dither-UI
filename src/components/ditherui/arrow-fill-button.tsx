import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { ArrowRightIcon } from "lucide-react"

import { play } from "cuelume"

import { cn } from "@/lib/utils"

export type ArrowFillButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  /** Label shown at rest. */
  children: React.ReactNode
  /** Label that rolls in on hover. Defaults to the rest label. */
  hoverLabel?: React.ReactNode
  /** Gradient start for the arrow tile. */
  from?: string
  /** Gradient end for the arrow tile. */
  to?: string
}

// Record where the pointer crossed the edge so the fill grows from (and
// shrinks back to) that exact spot. CSS vars, not state: no re-render.
function setFillOrigin(event: React.PointerEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty("--fill-x", `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty("--fill-y", `${event.clientY - rect.top}px`)
}

export function ArrowFillButton({
  className,
  from = "#8b64ff",
  to = "#6232e0",
  children,
  hoverLabel = children,
  onPointerEnter,
  onPointerLeave,
  onClick,
  ...props
}: ArrowFillButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button
      data-slot="arrow-fill-button"
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      onPointerEnter={(event) => {
        setFillOrigin(event)
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        setFillOrigin(event)
        onPointerLeave?.(event)
      }}
      className={cn(
        "group relative inline-flex h-15 shrink-0 items-center justify-between gap-8 cursor-pointer overflow-hidden rounded-xl bg-neutral-900 py-1.5 pr-1.5 pl-7 text-base font-medium text-white ring-1 ring-white/10 outline-none",
        "[--fill-x:calc(100%-1.875rem)] [--fill-y:50%]",
        "transition-colors duration-500 hover:text-neutral-900 focus-visible:text-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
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
        className="absolute inset-0 bg-white [clip-path:circle(0%_at_var(--fill-x)_var(--fill-y))] transition-[clip-path] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:[clip-path:circle(200%_at_var(--fill-x)_var(--fill-y))] group-focus-visible:[clip-path:circle(200%_at_var(--fill-x)_var(--fill-y))]"
      />
      <span className="relative grid overflow-hidden">
        <span className="col-start-1 row-start-1 transition-transform duration-500 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="col-start-1 row-start-1 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0"
        >
          {hoverLabel}
        </span>
      </span>
      <span
        style={{ backgroundImage: `linear-gradient(${from}, ${to})` }}
        className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] ring-1 ring-white/20"
      >
        <ArrowRightIcon className="absolute size-5 translate-x-0 opacity-100 transition-[opacity,translate] duration-500 ease-out group-hover:translate-x-8 group-hover:opacity-0" />
        <ArrowRightIcon className="absolute size-5 -translate-x-8 opacity-0 transition-[opacity,translate] duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100" />
      </span>
    </motion.button>
  )
}
