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
import { AgentScoreCard } from "@/components/agent-score-card"
import { ConnectorsCard } from "@/components/connectors-card"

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
} from "@/components/ditherui/motion-dropdown-menu"

type Status = "neutral" | "good" | "bad" | "warn"

const STATUS_STYLES: Record<Status, string> = {
  neutral: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  good: "border-status-good/30 bg-status-good/10 text-status-good",
  bad: "border-status-bad/30 bg-status-bad/10 text-status-bad",
  warn: "border-status-warn/30 bg-status-warn/10 text-status-warn",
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
        "group relative w-full max-w-sm rounded-[28px] border border-border/60 p-1.5 transition-[translate,border-color] duration-200 hover:-translate-y-1 hover:border-primary/40",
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
import { AvatarStack } from "@/components/ditherui/avatar-stack"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"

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
      className={cn(
        "relative w-full max-w-sm overflow-hidden rounded-2xl border bg-background shadow-sm transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
      {...props}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-sky-500/15 to-transparent"
        animate={{ opacity: isLive ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-status-bad/15 to-transparent"
        animate={{ opacity: isLive ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            <span
              className={cn(
                "size-1.5 rounded-full transition-colors duration-300",
                isLive ? "bg-status-bad" : "bg-sky-500"
              )}
            />
            Internal
          </span>
          <span className="text-xs text-muted-foreground">45 min</span>
        </div>

        <h3 className="mt-3 text-base font-semibold">Design Review — Q3 Roadmap</h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-sm">
          {isLive ? (
            <>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-bad opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-status-bad" />
              </span>
              <span className="font-medium text-status-bad">Live now</span>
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

const agentScoreCardCode = `import * as React from "react"
import { animate, motion } from "framer-motion"
import { ActivityIcon, CheckCircle2Icon, SparklesIcon, ZapIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const SCORE = 94

const STATS = [
  {
    icon: CheckCircle2Icon,
    label: "Tasks completed",
    value: 1482,
    format: (n: number) => Math.round(n).toLocaleString(),
    iconClassName: "bg-indigo-400/15 text-indigo-300",
  },
  {
    icon: SparklesIcon,
    label: "Tokens used",
    value: 84.2,
    format: (n: number) => \`\${n.toFixed(1)}K\`,
    iconClassName: "bg-rose-400/15 text-rose-300",
  },
  {
    icon: ZapIcon,
    label: "Tool calls",
    value: 312,
    format: (n: number) => Math.round(n).toLocaleString(),
    iconClassName: "bg-amber-400/15 text-amber-300",
  },
  {
    icon: ActivityIcon,
    label: "Uptime",
    value: 99.9,
    format: (n: number) => \`\${n.toFixed(1)}%\`,
    iconClassName: "bg-emerald-400/15 text-emerald-300",
  },
]

const GRID_COLUMNS = 9
const GRID_ROWS = 5
// bottom-left 3x2 block reads as "current streak" of successful runs
const STREAK_CELLS = new Set([27, 28, 29, 36, 37, 38])
const LEVEL_CLASS = ["bg-white/10", "bg-violet-500/30", "bg-violet-500/55", "bg-violet-400"]

function levelFor(i: number) {
  if (STREAK_CELLS.has(i)) return 3
  const row = Math.floor(i / GRID_COLUMNS)
  const col = i % GRID_COLUMNS
  const seed = (row * 5 + col * 3) % 7
  if (seed === 0) return 2
  if (seed <= 2) return 1
  return 0
}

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

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.006 } },
}

const dotVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 400, damping: 26 } },
}

const rowListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
}

const rowVariants = {
  hidden: { opacity: 0, x: 8 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

export type AgentScoreCardProps = React.ComponentProps<"div">

function AgentScoreCard({ className, ...props }: AgentScoreCardProps) {
  return (
    <div
      data-slot="agent-score-card"
      className={cn(
        "group relative w-full max-w-md rounded-[28px] border border-border/60 p-1.5 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-violet-400/40",
        className
      )}
      {...props}
    >
      <div className="relative flex gap-6 overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-6 text-white transition-colors duration-300 group-hover:border-white/20">
        <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative w-36 shrink-0">
          <p className="text-xs font-medium tracking-wide text-neutral-500">AGENT SCORE</p>
          <p className="mt-1 bg-gradient-to-br from-white to-violet-200 bg-clip-text text-6xl font-semibold tracking-tight text-transparent">
            <AnimatedNumber value={SCORE} format={(n) => Math.round(n).toString()} />
          </p>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="mt-6 grid gap-1.5"
            style={{ gridTemplateColumns: \`repeat(\${GRID_COLUMNS}, minmax(0, 1fr))\` }}
          >
            {Array.from({ length: GRID_COLUMNS * GRID_ROWS }).map((_, i) => {
              const level = levelFor(i)
              const active = level === 3
              return (
                <motion.span
                  key={i}
                  variants={dotVariants}
                  animate={active ? { opacity: [0.6, 1, 0.6] } : undefined}
                  transition={active ? { duration: 2, repeat: Infinity, ease: "easeInOut" } : undefined}
                  className={cn("size-2 rounded-[3px]", LEVEL_CLASS[level])}
                />
              )
            })}
          </motion.div>
        </div>

        <motion.div
          variants={rowListVariants}
          initial="hidden"
          animate="visible"
          className="relative flex min-w-0 flex-1 flex-col divide-y divide-white/10"
        >
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                variants={rowVariants}
                className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-white/5"
              >
                <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", stat.iconClassName)}>
                  <Icon className="size-4" />
                </span>
                <span className="text-xs font-medium tracking-wide text-neutral-400 uppercase">
                  {stat.label}
                </span>
                <span className="ml-auto text-lg font-semibold tabular-nums">
                  <AnimatedNumber value={stat.value} format={stat.format} />
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export { AgentScoreCard }`

const agentScoreCardUsageCode = `import { AgentScoreCard } from "@/components/agent-score-card"

export function Example() {
  return <AgentScoreCard />
}`

const agentScoreCardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const connectorsCardCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SiLinear, SiNotion, SiObsidian, SiSupabase } from "@icons-pack/react-simple-icons"
import { CheckIcon, HashIcon, Loader2Icon, PlugIcon, RefreshCwIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"
import { IconTransition } from "@/components/ditherui/motion-icon-transition"

const CONNECTORS = [
  {
    id: "linear",
    name: "Linear",
    description: "Issues, projects & roadmaps",
    icon: <SiLinear className="size-4" color="default" />,
    iconClassName: "bg-indigo-400/15",
  },
  {
    id: "notion",
    name: "Notion",
    description: "Docs, wikis & databases",
    icon: <SiNotion className="size-4 text-foreground" />,
    iconClassName: "bg-muted",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    description: "Local-first knowledge base",
    icon: <SiObsidian className="size-4" color="default" />,
    iconClassName: "bg-violet-400/15",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Team channels & DMs",
    icon: <HashIcon className="size-4 text-rose-500" />,
    iconClassName: "bg-rose-400/15",
  },
  {
    id: "supabase",
    name: "Supabase",
    description: "Postgres, auth & storage",
    icon: <SiSupabase className="size-4" color="default" />,
    iconClassName: "bg-emerald-400/15",
  },
]

type ConnectionState = "idle" | "connecting" | "connected"

const CONNECT_DELAY_MS = 900

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const rowVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 400, damping: 32 } },
}

const nameVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 } },
}

export type ConnectorsCardProps = React.ComponentProps<"div">

function ConnectorsCard({ className, ...props }: ConnectorsCardProps) {
  const [status, setStatus] = React.useState<Record<string, ConnectionState>>({})
  const [replayKey, setReplayKey] = React.useState(0)
  const timeoutsRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  React.useEffect(() => {
    const timeouts = timeoutsRef.current
    return () => {
      Object.values(timeouts).forEach(clearTimeout)
    }
  }, [])

  function replay() {
    Object.values(timeoutsRef.current).forEach(clearTimeout)
    timeoutsRef.current = {}
    setStatus({})
    setReplayKey((k) => k + 1)
  }

  function toggle(id: string) {
    const current = status[id] ?? "idle"
    if (current === "connecting") return

    if (current === "connected") {
      setStatus((prev) => ({ ...prev, [id]: "idle" }))
      return
    }

    setStatus((prev) => ({ ...prev, [id]: "connecting" }))
    timeoutsRef.current[id] = setTimeout(() => {
      setStatus((prev) => ({ ...prev, [id]: "connected" }))
      delete timeoutsRef.current[id]
    }, CONNECT_DELAY_MS)
  }

  return (
    <div
      data-slot="connectors-card"
      className={cn("w-full max-w-sm rounded-2xl border bg-background p-5", className)}
      {...props}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Connectors</h3>
        <motion.button
          type="button"
          onClick={replay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <RefreshCwIcon className="size-3" />
          Replay
        </motion.button>
      </div>

      <motion.ul key={replayKey} variants={listVariants} initial="hidden" animate="visible" className="mt-4 space-y-1">
        {CONNECTORS.map((connector, index) => {
          const state = status[connector.id] ?? "idle"
          const isConnecting = state === "connecting"
          const isConnected = state === "connected"

          return (
            <motion.li
              key={connector.id}
              variants={rowVariants}
              className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/40"
            >
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", connector.iconClassName)}>
                <IconTransition
                  variant="blur"
                  transitionKey={connector.id}
                  animateOnMount
                  duration={0.3}
                  delay={0.15 + index * 0.3}
                  icon={connector.icon}
                />
              </span>

              <motion.div variants={nameVariants} className="min-w-0 flex-1">
                <p className="text-sm font-medium">{connector.name}</p>
                <p className="truncate text-xs text-muted-foreground">{connector.description}</p>
              </motion.div>

              <MotionButton
                type="button"
                size="sm"
                variant="outline"
                disabled={isConnecting}
                onClick={() => toggle(connector.id)}
                className={cn(
                  "shrink-0 gap-1.5 text-xs transition-colors duration-300",
                  isConnected && "border-status-good/40 bg-status-good/10 text-status-good hover:bg-status-good/15",
                  isConnecting && "text-muted-foreground"
                )}
              >
                <IconTransition
                  variant="blur-scale"
                  transitionKey={state}
                  icon={
                    isConnecting ? (
                      <Loader2Icon className="size-3 animate-spin" />
                    ) : isConnected ? (
                      <CheckIcon className="size-3" />
                    ) : (
                      <PlugIcon className="size-3" />
                    )
                  }
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={state}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.15 }}
                  >
                    {isConnecting ? "Connecting…" : isConnected ? "Connected" : "Connect"}
                  </motion.span>
                </AnimatePresence>
              </MotionButton>
            </motion.li>
          )
        })}
      </motion.ul>
    </div>
  )
}

export { ConnectorsCard }`

const connectorsCardUsageCode = `import { ConnectorsCard } from "@/components/connectors-card"

export function Example() {
  return <ConnectorsCard />
}`

const connectorsCardProps = [
  { name: "Entrance", type: "rows stagger in; each logo resolves into focus one at a time (not overlapping) via the shared IconTransition blur effect, while the name/description settle in with their own subtle fade-up just after", default: "—" },
  { name: "Connect button", type: "idle → connecting (spinner) → connected (green, check) — icon blur-swaps and label crossfades at each step", default: "—" },
  { name: "Replay button", type: "remounts the list (via key) and resets every connector back to idle, retriggering the entrance sequence", default: "—" },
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
        description="A single card, not a paired layout — a soft ambient color wash behind the header instead of a hard top-edge bar, crossfading from sky to red as the meeting goes live, with a matching dot on the type badge and a gentle lift on hover. The countdown actually ticks down every second and flips to a pulsing 'Live now' at zero, and an Agenda disclosure expands in place instead of always showing the description. Join call pulses to 'Joining…' before it would hand off to the call."
        component="meeting-card"
        code={meetingCardCode}
        filename="components/meeting-card.tsx"
        usageCode={meetingCardUsageCode}
        props={meetingCardProps}
        renderPreview={() => <MeetingCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Agent Score Card"
        description="An always-dark hero stat card framed with a double border — a faint outer ring, a gap, then the real edge — instead of a drop shadow, with a soft violet glow tucked in the corner for depth. The run-activity grid renders four real intensity levels in the card's own violet accent, its bottom-left cluster breathing gently as the agent's current streak of successful runs, while the count-up score and tasks/tokens/tool calls/uptime rows file in staggered on the right, each behind its own colored icon chip and highlighting on hover."
        component="agent-score-card"
        code={agentScoreCardCode}
        filename="components/agent-score-card.tsx"
        usageCode={agentScoreCardUsageCode}
        props={agentScoreCardProps}
        renderPreview={() => <AgentScoreCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Connectors Card"
        description="A settings-panel connector list with real brand marks (via @icons-pack/react-simple-icons) — each logo resolves out of a blur into focus one at a time as the list mounts (the same IconTransition used by the Connect button), while its name and description settle in with their own subtle fade-up a beat later, staggered row by row. Connect runs a real idle → connecting → connected sequence: a spinner while it 'works', then the button turns green with a check once done — independent per row. Hit Replay to reset every connector and watch the whole entrance sequence again."
        component="connectors-card"
        code={connectorsCardCode}
        filename="components/connectors-card.tsx"
        usageCode={connectorsCardUsageCode}
        props={connectorsCardProps}
        renderPreview={() => <ConnectorsCard />}
      />
    </div>
  )
}
