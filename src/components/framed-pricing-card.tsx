import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Switch } from "@/components/ditherui/motion-switch"

const FEATURES = [
  "Unlimited projects",
  "Advanced analytics",
  "Priority support",
  "Custom integrations",
  "Team collaboration",
]

const PRICING = {
  monthly: { amount: 29, suffix: "/month" },
  yearly: { amount: 23, suffix: "/month, billed yearly" },
}

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 500, damping: 32 } },
}

export type FramedPricingCardProps = React.ComponentProps<"div">

function FramedPricingCard({ className, ...props }: FramedPricingCardProps) {
  const [yearly, setYearly] = React.useState(false)
  const plan = yearly ? PRICING.yearly : PRICING.monthly

  return (
    <div
      data-slot="framed-pricing-card"
      className={cn(
        "group relative w-full max-w-sm rounded-[28px] border border-border/60 p-1.5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40",
        className
      )}
      {...props}
    >
      <span className="absolute -top-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)] px-3 py-1 text-xs font-medium text-white/95 shadow-sm">
        <SparklesIcon className="size-3" />
        Most popular
      </span>

      <div className="relative overflow-hidden rounded-3xl border border-border bg-background p-6 shadow-sm transition-shadow group-hover:shadow-lg">
        <h3 className="text-lg font-semibold">Pro</h3>
        <p className="mt-1 text-sm text-muted-foreground">For growing teams that need more power.</p>

        <div className="mt-5 flex items-center gap-2">
          <Switch checked={yearly} onCheckedChange={setYearly} size="sm" />
          <span className="text-sm text-muted-foreground">Yearly</span>
          <span className="rounded-full bg-status-good/10 px-1.5 py-0.5 text-xs font-medium text-status-good">
            Save 20%
          </span>
        </div>

        <div className="mt-5 flex items-end gap-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={yearly ? "yearly" : "monthly"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className="text-4xl font-semibold tracking-tight"
            >
              ${plan.amount}
            </motion.span>
          </AnimatePresence>
          <span className="pb-1 text-sm text-muted-foreground">{plan.suffix}</span>
        </div>

        <MotionButton
          type="button"
          className="mt-6 w-full rounded-full"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
        >
          Get started
        </MotionButton>

        <motion.ul variants={listVariants} initial="hidden" animate="visible" className="mt-6 space-y-3">
          {FEATURES.map((feature) => (
            <motion.li key={feature} variants={itemVariants} className="flex items-center gap-2 text-sm">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckIcon className="size-3" />
              </span>
              {feature}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  )
}

export { FramedPricingCard }
