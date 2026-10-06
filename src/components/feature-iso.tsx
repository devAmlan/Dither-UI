import type { ComponentType } from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { IsoDocAnalyzer } from "@/components/iso-doc-analyzer"
import { IsoWorkflowBot } from "@/components/iso-workflow-bot"
import { IsoDecisionDial } from "@/components/iso-decision-dial"

type IsoFeature = {
  id: string
  eyebrow: string
  title: string
  description: string
  figure: ComponentType
}

const FEATURES: IsoFeature[] = [
  {
    id: "understand",
    eyebrow: "Understand",
    title: "Turn messy data into clear answers",
    description: "Ask questions in plain language and get useful answers from your data, documents, and workflows.",
    figure: IsoDocAnalyzer,
  },
  {
    id: "automate",
    eyebrow: "Automate",
    title: "Let AI handle the busywork",
    description: "Automate repetitive tasks and workflows so your team can focus on work that actually needs them.",
    figure: IsoWorkflowBot,
  },
  {
    id: "decide",
    eyebrow: "Decide",
    title: "Turn insights into action",
    description: "Spot patterns, surface important signals, and make faster decisions with AI-powered recommendations.",
    figure: IsoDecisionDial,
  },
]

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.18 } } }

const rowVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 140, damping: 22 },
  },
}

/** Three alternating feature rows, each pairing copy with an isometric figure you can press. */
export function FeatureIso({ className, ...props }: React.ComponentProps<"section">) {
  return (
    // Container query (not viewport) so the two-column layout also collapses inside the docs phone preview.
    <div className="@container w-full">
      <section className={cn("mx-auto w-full max-w-5xl px-6 py-16", className)} {...props}>
        <motion.div
          className="space-y-16"
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {FEATURES.map(({ id, eyebrow, title, description, figure: Figure }, i) => (
            <motion.article
              key={id}
              variants={rowVariants}
              className="grid items-center gap-8 @2xl:grid-cols-2 @2xl:gap-12"
            >
              <div className={cn("space-y-3", i % 2 === 1 && "@2xl:order-2")}>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} — {eyebrow}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </div>
              <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
                <Figure />
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </div>
  )
}
