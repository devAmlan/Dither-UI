import { SectionPath } from "@/lib/docs-nav"
import { motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { CheckIcon, InfinityIcon } from "lucide-react"

import { isCheckoutConfigured } from "@/lib/dodo-checkout"
import { useCheckout } from "@/lib/use-checkout"
import { useCurrentUser } from "@/lib/use-current-user"
import { PlanId } from "@/lib/plan-id"
import { AllAccessPrice, FutureIncluded, XProfile } from "@/lib/site-links"
import { DitherWaves } from "@/components/dither-waves"
import { Button } from "@/components/ui/button"
import { MotionButton } from "@/components/ditherui/motion-button"

// The $50 All-Access price must match the Dodo product (list price $100, 50% off). Hire me has no fixed price.
const AllAccessList = { price: AllAccessPrice.list, discount: AllAccessPrice.discount } as const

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
    price: "$50",
    note: "one-time payment",
    blurb: "Everything, yours to own.",
    perks: ["All components, blocks and templates", "Dither Stack and AI agent pieces", "Every future component, block and template", "New component and block drops, every week", "Use it in unlimited projects"],
  },
  Hire: {
    name: "Hire me",
    price: "Custom",
    note: "per project",
    blurb: "I build your landing page.",
    perks: ["A landing page built with DitherUI for your product", "Your brand, copy and sections", "Responsive, animated and fast", "Clean React code that you own"],
  },
} as const

export const PricingAnchorId = "pricing"

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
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

function PlanCard({ plan, featured, current, list, children }: { plan: (typeof Plan)[keyof typeof Plan]; featured?: boolean; list?: typeof AllAccessList; current?: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="bezel-frame flex flex-col"
      style={featured ? { borderColor: "color-mix(in oklab, var(--chart-1) 55%, transparent)" } : undefined}
    >
      <div className="bezel-surface relative flex flex-1 flex-col overflow-hidden">
      {featured && (
        <div className="relative h-14 border-b bg-muted/30">
          <DitherWaves className="text-chart-1 opacity-50" />
          <span className="absolute top-3 right-3 rounded-full bg-chart-1 px-2.5 py-0.5 text-xs font-medium text-black">{current ? "Your plan" : "Most popular"}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-6 p-6">
        <div>
          <h3 className="flex items-center gap-2 font-heading text-xl font-semibold">
            {plan.name}
            {current && !featured && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">Your plan</span>}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
        </div>
        <p className="flex items-end gap-2">
          <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
          <span className="pb-1.5 text-sm text-muted-foreground">{plan.note}</span>
          {list && (
            <span className="ml-auto flex flex-col items-end gap-1 pb-1.5">
              <span className="rounded-full bg-chart-1/15 px-2 py-0.5 text-xs font-medium text-chart-1">{list.discount}</span>
              <span className="text-sm text-muted-foreground line-through">{list.price}</span>
            </span>
          )}
        </p>
        {children}
        <PerkList perks={plan.perks} />
      </div>
      </div>
    </motion.div>
  )
}

const DROP_POINTS = ["New component drops, every week", "New block drops, every week", "New template drops as they ship", "No renewals, no upgrade fees"] as const

/** The left panel: why the one payment is worth more tomorrow than today. Spans both rows of plan cards. */
function DropsPanel() {
  return (
    <motion.div
      variants={item}
      className="relative flex flex-col overflow-hidden rounded-2xl border border-chart-1/40 bg-chart-1/10 p-6 sm:p-8 lg:row-span-2"
    >
      <DitherWaves className="text-chart-1 opacity-25" />
      <span className="relative flex size-12 items-center justify-center rounded-xl bg-chart-1 text-black">
        <InfinityIcon className="size-6" />
      </span>
      <h3 className="relative mt-6 text-3xl font-semibold sm:text-4xl">One payment covers every future drop.</h3>
      <p className="relative mt-3 text-base text-muted-foreground sm:text-lg">{FutureIncluded}</p>
      <ul className="relative mt-auto space-y-3 pt-8">
        {DROP_POINTS.map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-sm font-medium sm:text-base">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-chart-1 text-black">
              <CheckIcon className="size-3" />
            </span>
            {point}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

/** The custom-work offer, full width under the plans. */
function HireCard() {
  const plan = Plan.Hire
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="bezel-frame lg:col-span-2"
    >
      <div className="bezel-surface flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div className="lg:w-64 lg:shrink-0">
        <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
        <p className="mt-4 flex items-end gap-2">
          <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
          <span className="pb-1 text-sm text-muted-foreground">{plan.note}</span>
        </p>
      </div>
      <div className="grid flex-1 gap-3 sm:grid-cols-2">
        {plan.perks.map((perk) => (
          <PerkList key={perk} perks={[perk]} />
        ))}
      </div>
      <Button asChild variant="outline" className="h-10 lg:w-48 lg:shrink-0">
        <a href={XProfile.url} target="_blank" rel="noopener noreferrer">
          Message me on X
        </a>
      </Button>
      </div>
    </motion.div>
  )
}

/** Free vs All-Access pricing. The All-Access button opens the hosted Dodo Payments checkout. */
export function PricingSection() {
  const startCheckout = useCheckout()
  const plan = useCurrentUser()?.plan
  const owned = plan === PlanId.AllAccess
  return (
    <section id={PricingAnchorId} className="mx-auto max-w-screen-2xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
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
        className="mt-12 grid gap-6 lg:grid-cols-2"
      >
        <DropsPanel />
        <PlanCard plan={Plan.Free} current={plan === PlanId.Free}>
          <Button asChild variant="outline" className="h-10 w-full">
            <Link to={SectionPath.Components}>Browse components</Link>
          </Button>
        </PlanCard>
        <PlanCard plan={Plan.AllAccess} featured current={owned} list={AllAccessList}>
          <MotionButton ripple className="h-10 w-full bg-chart-1 text-black hover:bg-chart-1/85" disabled={owned || !isCheckoutConfigured} onClick={startCheckout}>
            {owned ? "You own All-Access" : "Get All-Access"}
          </MotionButton>
        </PlanCard>
        <HireCard />
      </motion.div>
    </section>
  )
}
