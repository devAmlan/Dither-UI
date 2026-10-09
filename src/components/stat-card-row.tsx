import * as React from "react"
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
    format: (n) => `${n.toFixed(1)}K`,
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

export { StatCardRow }
