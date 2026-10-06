import * as React from "react"
import { motion } from "framer-motion"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useDitherSpot } from "@/lib/use-dither-spot"
import { BevelButton } from "@/components/bevel-button"
import { MotionButton } from "@/components/motion-button"

const CELL_PX = 5
const SPOT_RADIUS = 0.3 // of the hero width
const SPOT_DENSITY = 0.7

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 120, damping: 24 },
  },
}

export type HeroDitherProps = React.ComponentProps<"section">

function HeroDither({ className, ...props }: HeroDitherProps) {
  const { canvasRef, handlers } = useDitherSpot({ cellPx: CELL_PX, radius: SPOT_RADIUS, density: SPOT_DENSITY })

  return (
    <section
      data-slot="hero-dither"
      className={cn("@container relative flex min-h-[34rem] w-full flex-col items-center justify-center gap-8 overflow-hidden px-6 py-16 text-center", className)}
      {...handlers}
      {...props}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full text-violet-500 opacity-40 [image-rendering:pixelated]"
      />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative flex max-w-xl flex-col items-center gap-5">
        <motion.span
          variants={itemVariants}
          className="inline-flex items-center gap-1.5 rounded-full border bg-muted/50 px-3 py-1 text-xs text-muted-foreground"
        >
          <SparklesIcon className="size-3.5 text-violet-500" />
          Muse 2 is thinking in pixels
        </motion.span>

        <motion.h1 variants={itemVariants} className="text-4xl font-semibold tracking-tight text-balance @md:text-5xl">
          An AI that thinks before it speaks
        </motion.h1>

        <motion.p variants={itemVariants} className="text-base text-pretty text-muted-foreground">
          Muse reasons through your question out loud, so you see every step take shape — then hands you an answer you can trust.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
          <BevelButton color="violet" icon={<ArrowRightIcon />}>
            Start thinking
          </BevelButton>
          <MotionButton variant="outline">Read the docs</MotionButton>
        </motion.div>
      </motion.div>
    </section>
  )
}

export { HeroDither }
