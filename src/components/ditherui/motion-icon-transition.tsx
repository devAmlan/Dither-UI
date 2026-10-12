import * as React from "react"
import { AnimatePresence, motion, type TargetAndTransition } from "framer-motion"

import { cn } from "@/lib/utils"

export type IconTransitionVariant = "direct" | "blur" | "blur-scale"

type IconTransitionOwnProps = {
  /** The icon to show. */
  icon: React.ReactNode
  /** Change this to play the transition to a new icon. */
  transitionKey: React.Key
  /** Transition style. */
  variant?: IconTransitionVariant
  /** Blur in px at the start and end of the transition. */
  blur?: number
  /** Seconds one transition takes. */
  duration?: number
  /** Seconds to wait before the transition starts. */
  delay?: number
  /** Play the enter transition for the icon present on mount too, instead of only on later key changes. */
  animateOnMount?: boolean
  /** Extra classes for the root element. */
  className?: string
}

export type IconTransitionProps = IconTransitionOwnProps & Omit<React.ComponentProps<typeof motion.span>, keyof IconTransitionOwnProps>

function IconTransition({
  icon,
  transitionKey,
  variant = "blur",
  blur = 6,
  duration = 0.22,
  delay = 0,
  animateOnMount = false,
  className,
  ...props
}: IconTransitionProps) {
  const faded: TargetAndTransition = { opacity: 0, filter: `blur(${blur}px)` }
  const settled: TargetAndTransition = { opacity: 1, filter: "blur(0px)" }
  const states: Record<IconTransitionVariant, { initial: TargetAndTransition; animate: TargetAndTransition; exit: TargetAndTransition }> = {
    direct: { initial: {}, animate: {}, exit: {} },
    blur: { initial: faded, animate: settled, exit: faded },
    "blur-scale": {
      initial: { ...faded, scale: 0.5 },
      animate: { ...settled, scale: 1 },
      exit: { ...faded, scale: 0.5 },
    },
  }
  const { initial, animate, exit } = states[variant]

  return (
    <AnimatePresence mode="popLayout" initial={animateOnMount}>
      <motion.span data-slot="icon-transition" {...props}
        key={transitionKey}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{ duration: variant === "direct" ? 0 : duration, delay }}
        className={cn("inline-flex", className)}
      >
        {icon}
      </motion.span>
    </AnimatePresence>
  )
}

export { IconTransition }
