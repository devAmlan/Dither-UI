import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { FEATURES } from "@/components/feature-data"

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 140, damping: 22 },
  },
}

export type FeatureCardsProps = React.ComponentProps<"div">

function FeatureCards({ className, ...props }: FeatureCardsProps) {
  return (
    <div data-slot="feature-cards" className={cn("w-full", className)} {...props}>
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-4 md:grid-cols-3"
      >
        {FEATURES.map(({ id, title, description, Preview }) => (
          <motion.article
            key={id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-foreground/25"
          >
            <div className="flex h-60 items-center justify-center border-b bg-muted/40 p-5">
              <Preview />
            </div>
            <div className="space-y-1.5 p-5">
              <h3 className="text-base font-semibold tracking-tight">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  )
}

export { FeatureCards }
