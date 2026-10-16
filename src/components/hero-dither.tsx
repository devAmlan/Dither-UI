import * as React from "react"
import { motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { DitherVariant } from "@/lib/dither"
import { DitherSpotlight } from "@/components/dither-spotlight"
import { DitherWaves } from "@/components/dither-waves"
import { BevelButton } from "@/components/ditherui/bevel-button"
import { MotionButton } from "@/components/ditherui/motion-button"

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
  return (
    <section
      data-slot="hero-dither"
      className={cn("@container relative flex min-h-[max(36rem,85svh)] w-full flex-col items-center justify-center gap-8 overflow-hidden px-4 @md:px-6 py-16 text-center", className)}
      {...props}
    >
      {/* Two layers of the same fine dot screen: soft blobs on the side edges that ripple on their own, and a spotlight that glides under the pointer with a fading tail. */}
      <DitherWaves variant={DitherVariant.Halftone} className="text-violet-500 opacity-50" />
      <DitherSpotlight className="text-violet-500 opacity-70" />

      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative flex max-w-3xl flex-col items-center gap-6">
        <motion.h1 variants={itemVariants} className="font-park text-[clamp(2rem,8cqw,4rem)] leading-[0.98] font-bold tracking-tight text-balance">
          An AI that thinks before it speaks
        </motion.h1>

        <motion.p variants={itemVariants} className="font-park max-w-2xl text-[clamp(1rem,4.6cqw,1.375rem)] leading-relaxed text-pretty text-muted-foreground">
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
