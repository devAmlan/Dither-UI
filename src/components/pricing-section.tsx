import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { isCheckoutConfigured, openCheckout } from "@/lib/dodo-checkout"
import { DitherWaves } from "@/components/dither-waves"
import { Button } from "@/components/ui/button"
import { MotionButton } from "@/components/motion-button"

// ponytail: placeholder prices and perks, edit here before launch.
const Plan = {
  Free: {
    name: "Free",
    price: "$0",
    note: "forever",
    blurb: "Copy any component from the docs.",
    perks: ["Every component's source", "Live previews and props tables", "Use it in personal projects"],
  },
  AllAccess: {
    name: "All-Access",
    price: "$49",
    note: "one-time payment",
    blurb: "Everything, yours to own.",
    perks: ["All components, blocks and templates", "Dither Stack and AI agent pieces", "Future additions included", "Use it in unlimited projects"],
  },
} as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 240, damping: 26 } },
} as const

function PerkList({ perks }: { perks: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {perks.map((perk) => (
        <li key={perk} className="flex items-start gap-2.5 text-sm">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-chart-1/15 text-chart-1">
            <CheckIcon className="size-3" />
          </span>
          {perk}
        </li>
      ))}
    </ul>
  )
}

function PlanCard({ plan, featured, children }: { plan: (typeof Plan)[keyof typeof Plan]; featured?: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn("relative flex flex-col overflow-hidden rounded-2xl border bg-card", featured && "border-chart-1/50 shadow-[0_0_0_1px_var(--chart-1)]")}
    >
      {featured && (
        <div className="relative h-20 border-b bg-muted/30">
          <DitherWaves className="text-chart-1 opacity-50" />
          <span className="absolute top-3 right-3 rounded-full bg-chart-1 px-2.5 py-0.5 text-xs font-medium text-black">Most popular</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-6 p-6">
        <div>
          <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
        </div>
        <p className="flex items-end gap-2">
          <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
          <span className="pb-1.5 text-sm text-muted-foreground">{plan.note}</span>
        </p>
        {children}
        <PerkList perks={plan.perks} />
      </div>
    </motion.div>
  )
}

/** Free vs All-Access pricing. The All-Access button opens the hosted Dodo Payments checkout. */
export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-5xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="text-sm font-medium text-chart-1">Pricing</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Pay once, own it forever.</h2>
        <p className="mt-3 text-lg text-muted-foreground">No subscription. Start free, and unlock everything with a single payment.</p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2"
      >
        <PlanCard plan={Plan.Free}>
          <Button asChild variant="outline" className="h-10 w-full">
            <Link to="/components">Browse components</Link>
          </Button>
        </PlanCard>
        <PlanCard plan={Plan.AllAccess} featured>
          <MotionButton ripple className="h-10 w-full bg-chart-1 text-black hover:bg-chart-1/85" disabled={!isCheckoutConfigured} onClick={openCheckout}>
            Get All-Access
          </MotionButton>
        </PlanCard>
      </motion.div>
    </section>
  )
}
