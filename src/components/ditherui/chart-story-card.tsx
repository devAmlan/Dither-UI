import type * as React from "react"
import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function ChangeBadge({ change }: { change: number }) {
  const up = change >= 0
  const Icon = up ? TrendingUpIcon : TrendingDownIcon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium",
        up ? "border-status-good/30 bg-status-good/10 text-status-good" : "border-status-bad/30 bg-status-bad/10 text-status-bad"
      )}
    >
      <Icon className="size-3" />
      {change}%
    </span>
  )
}

type ChartStoryCardOwnProps = {
  /** Heading of the card. */
  title: string
  /** Supporting line under the heading. */
  description: string
  /** Percent change shown in the badge; negative reads as bad, positive as good. */
  change: number
  /** The chart to display. */
  children: React.ReactNode
  /** Extra classes for the root element. */
  className?: string
}

export type ChartStoryCardProps = ChartStoryCardOwnProps & Omit<React.ComponentProps<"div">, keyof ChartStoryCardOwnProps>

/** Gives a chart a use case: a titled card with a trend badge and a one-line description above it. */
export function ChartStoryCard({ title, description, change, children, className, ...props }: ChartStoryCardProps) {
  return (
    <div data-slot="chart-story-card" {...props} className={cn("w-full space-y-6 rounded-2xl border bg-card p-5 shadow-sm text-card-foreground", className)}>
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-medium">{title}</h3>
          <ChangeBadge change={change} />
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  )
}
