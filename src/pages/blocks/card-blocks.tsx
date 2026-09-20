import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { StatCardRow } from "@/components/stat-card-row"
import { FramedPricingCard } from "@/components/framed-pricing-card"
import { MeetingCard } from "@/components/meeting-card"

const statCardRowCode = `import * as React from "react"
import { animate, motion } from "framer-motion"
import {
  BotIcon,
  CheckCircle2Icon,
  MinusIcon,
  MoreVerticalIcon,
  SparklesIcon,
  TrendingUpIcon,
  XCircleIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/motion-dropdown-menu"

type Status = "neutral" | "good" | "bad" | "warn"

const STATUS_STYLES: Record<Status, string> = {
  neutral: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  good: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  bad: "border-rose-500/30 bg-rose-500/10 text-rose-400",
  warn: "border-amber-500/30 bg-amber-500/10 text-amber-400",
}

type Stat = {
  icon: React.ElementType
  value: number
  format: (n: number) => string
  label: string
  status: Status
  trendIcon: React.ElementType
  trendText: string
}

const STATS: Stat[] = [
  {
    icon: BotIcon,
    value: 24,
    format: (n) => Math.round(n).toLocaleString(),
    label: "Active Agents",
    status: "neutral",
    trendIcon: MinusIcon,
    trendText: "+3 today",
  },
  {
    icon: CheckCircle2Icon,
    value: 1482,
    format: (n) => Math.round(n).toLocaleString(),
    label: "Tasks Completed",
    status: "good",
    trendIcon: TrendingUpIcon,
    trendText: "+18% this week",
  },
  {
    icon: XCircleIcon,
    value: 12,
    format: (n) => Math.round(n).toLocaleString(),
    label: "Failed Tasks",
    status: "bad",
    trendIcon: MinusIcon,
    trendText: "No significant change",
  },
  {
    icon: SparklesIcon,
    value: 84.2,
    format: (n) => \`\${n.toFixed(1)}K\`,
    label: "Tokens Used",
    status: "warn",
    trendIcon: TrendingUpIcon,
    trendText: "82% of monthly quota",
  },
]

function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [value])

  return <>{format(display)}</>
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

export type StatCardRowProps = React.ComponentProps<"div">

function StatCardRow({ className, ...props }: StatCardRowProps) {
  return (
    <div
      data-slot="stat-card-row"
      className={cn("w-full overflow-hidden rounded-2xl border", className)}
      {...props}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex divide-x divide-border"
      >
        {STATS.map((stat) => {
          const Icon = stat.icon
          const TrendIcon = stat.trendIcon

          return (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="min-w-0 flex-1 p-5 transition-colors hover:bg-muted/30"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-foreground">
                  <Icon className="size-4" />
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button type="button" variant="ghost" size="icon-sm" className="text-muted-foreground">
                      <MoreVerticalIcon className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem>Export CSV</DropdownMenuItem>
                    <DropdownMenuItem>Dismiss</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <p className="mt-4 text-2xl font-semibold tracking-tight">
                <AnimatedNumber value={stat.value} format={stat.format} />
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>

              <span
                className={cn(
                  "mt-4 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium",
                  STATUS_STYLES[stat.status]
                )}
              >
                <TrendIcon className="size-3" />
                {stat.trendText}
              </span>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export { StatCardRow }`

const statCardRowUsageCode = `import { StatCardRow } from "@/components/stat-card-row"

export function Example() {
  return <StatCardRow />
}`

const statCardRowProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const framedPricingCardCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/motion-button"
import { Switch } from "@/components/motion-switch"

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
          <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-500">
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
              \${plan.amount}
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

export { FramedPricingCard }`

const framedPricingCardUsageCode = `import { FramedPricingCard } from "@/components/framed-pricing-card"

export function Example() {
  return <FramedPricingCard />
}`

const framedPricingCardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const meetingCardCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDownIcon, VideoIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { AvatarStack } from "@/components/avatar-stack"
import { ActionSwapButton } from "@/components/action-swap-button"

const STARTS_IN_MS = 5 * 60 * 1000

const AGENDA = [
  "Review Q3 roadmap milestones",
  "Walk through the new onboarding flow",
  "Discuss timeline risks with the design team",
]

const ATTENDEES = [
  { name: "Ava Chen" },
  { name: "Marcus Reid" },
  { name: "Priya Nair" },
  { name: "Nora Wilder" },
  { name: "Marco Bellini" },
]

function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return \`\${minutes}:\${seconds.toString().padStart(2, "0")}\`
}

function useCountdown(targetTime: number) {
  const [remaining, setRemaining] = React.useState(() => targetTime - Date.now())

  React.useEffect(() => {
    const id = setInterval(() => setRemaining(targetTime - Date.now()), 1000)
    return () => clearInterval(id)
  }, [targetTime])

  return remaining
}

export type MeetingCardProps = React.ComponentProps<"div">

function MeetingCard({ className, ...props }: MeetingCardProps) {
  const [targetTime] = React.useState(() => Date.now() + STARTS_IN_MS)
  const [expanded, setExpanded] = React.useState(false)
  const remaining = useCountdown(targetTime)
  const isLive = remaining <= 0

  return (
    <div
      data-slot="meeting-card"
      className={cn("w-full max-w-sm overflow-hidden rounded-2xl border bg-background shadow-sm", className)}
      {...props}
    >
      <div className="h-1 bg-sky-500" />

      <div className="p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Internal
          </span>
          <span className="text-xs text-muted-foreground">45 min</span>
        </div>

        <h3 className="mt-3 text-base font-semibold">Design Review — Q3 Roadmap</h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-sm">
          {isLive ? (
            <>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-red-500" />
              </span>
              <span className="font-medium text-red-500">Live now</span>
            </>
          ) : (
            <span className="text-muted-foreground">
              Starts in <span className="font-medium tabular-nums text-foreground">{formatCountdown(remaining)}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Agenda
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <ChevronDownIcon className="size-3.5" />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="overflow-hidden"
            >
              <ul className="mt-2 space-y-1.5 pb-1">
                {AGENDA.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4">
          <AvatarStack items={ATTENDEES} max={3} />
        </div>
      </div>

      <div className="border-t p-3">
        <ActionSwapButton
          mode="pulse"
          idleLabel="Join call"
          activeLabel="Joining…"
          activeIcon={<VideoIcon className="size-4" />}
          resetAfter={1400}
          className="w-full rounded-xl"
        />
      </div>
    </div>
  )
}

export { MeetingCard }`

const meetingCardUsageCode = `import { MeetingCard } from "@/components/meeting-card"

export function Example() {
  return <MeetingCard />
}`

const meetingCardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function CardBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Card Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Card Blocks</h1>
        <p className="text-muted-foreground">
          Pricing, profile, and product cards — self-contained surfaces built
          on shadcn primitives, ready to drop into a page.
        </p>
      </div>

      <ComponentDocSection
        title="Stat Card Row"
        description="An agent-activity KPI strip — each value counts up from zero on mount, a per-stat kebab menu opens the shared dropdown for quick actions, and every card lifts slightly on hover. Status is never color-alone: each trend pill pairs an icon with its text, color-coded neutral/good/bad/warn."
        component="stat-card-row"
        code={statCardRowCode}
        filename="components/stat-card-row.tsx"
        usageCode={statCardRowUsageCode}
        props={statCardRowProps}
        renderPreview={() => (
          <div className="w-full">
            <StatCardRow />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Framed Pricing Card"
        description="A tight double-border frame — a faint outer ring with a thin gap before the real card border, a gradient 'Most popular' badge floating right in that gap. The whole card lifts on hover, a monthly/yearly Switch crossfades the price instead of just swapping it, and the feature list checks itself in with a staggered entrance."
        component="framed-pricing-card"
        code={framedPricingCardCode}
        filename="components/framed-pricing-card.tsx"
        usageCode={framedPricingCardUsageCode}
        props={framedPricingCardProps}
        renderPreview={() => <FramedPricingCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Meeting Card"
        description="A single card, not a paired layout — a top-edge color accent instead of a bordered header, a countdown that actually ticks down every second and flips to a pulsing 'Live now' at zero, and an Agenda disclosure that expands in place instead of always showing the description. Join call pulses to 'Joining…' before it would hand off to the call."
        component="meeting-card"
        code={meetingCardCode}
        filename="components/meeting-card.tsx"
        usageCode={meetingCardUsageCode}
        props={meetingCardProps}
        renderPreview={() => <MeetingCard />}
      />
    </div>
  )
}
