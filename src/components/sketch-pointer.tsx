import { motion, useReducedMotion } from "framer-motion"

import { cn } from "@/lib/utils"

const Side = { Left: "left", Right: "right" } as const
type Side = (typeof Side)[keyof typeof Side]

export type SketchPointerProps = React.ComponentProps<"div"> & {
  /** The handwritten text. */
  label?: string
  /** Which side of the label the arrow is drawn on. */
  side?: Side
  /** Seconds for one full draw-and-fade loop. */
  duration?: number
}

// Hand-wobbled shaft and a two-stroke head, drawn in a 150x60 box.
const SHAFT = "M4 8 C 28 0, 52 34, 80 26 S 122 40, 140 42"
const HEAD = "M124 28 C 131 34, 137 38, 143 42 C 138 46, 132 51, 128 56"

// Fraction of the loop at which each stage finishes: write the label, draw the shaft, draw the head, hold, fade.
const Times = [0, 0.18, 0.5, 0.62, 0.88, 1]

/** A handwritten note with a hand-drawn arrow that blurs into focus and draws itself, replaying on a loop. */
export function SketchPointer({
  label = "Look here",
  side = Side.Right,
  duration = 4,
  className,
  ...props
}: SketchPointerProps) {
  const reduceMotion = useReducedMotion()
  const loop = { duration, times: Times, repeat: Infinity, ease: "easeInOut" } as const
  const drawn = reduceMotion ? undefined : { pathLength: [0, 0, 1, 1, 1, 1] }

  return (
    <div
      className={cn(
        "inline-flex items-start gap-2 font-hand text-3xl text-foreground",
        side === Side.Left && "flex-row-reverse",
        className
      )}
      {...props}
    >
      <motion.span
        className="pt-1 whitespace-nowrap"
        animate={
          reduceMotion
            ? undefined
            : {
                clipPath: [
                  "inset(0 100% 0 0)",
                  "inset(0 0% 0 0)",
                  "inset(0 0% 0 0)",
                  "inset(0 0% 0 0)",
                  "inset(0 0% 0 0)",
                  "inset(0 0% 0 0)",
                ],
                opacity: [1, 1, 1, 1, 1, 0],
                filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(8px)"],
              }
        }
        transition={loop}
      >
        {label}
      </motion.span>
      <motion.svg
        viewBox="0 0 150 60"
        className={cn("h-12 w-28 shrink-0 overflow-visible", side === Side.Left && "-scale-x-100")}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : {
                opacity: [1, 1, 1, 1, 1, 0],
                filter: ["blur(6px)", "blur(6px)", "blur(0px)", "blur(0px)", "blur(0px)", "blur(6px)"],
              }
        }
        transition={loop}
      >
        <motion.path d={SHAFT} animate={drawn} transition={loop} />
        <motion.path
          d={HEAD}
          animate={reduceMotion ? undefined : { pathLength: [0, 0, 0, 1, 1, 1] }}
          transition={loop}
        />
      </motion.svg>
    </div>
  )
}
