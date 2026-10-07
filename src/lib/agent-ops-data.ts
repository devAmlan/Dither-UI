import { CalendarClockIcon, CodeXmlIcon, InboxIcon, ReceiptIcon, SearchIcon, type LucideIcon } from "lucide-react"

// Sample data and pure helpers for the Agent Ops dashboard. Everything is deterministic.

export const Range = { Day: "24h", Week: "7d", Month: "30d" } as const
export type Range = (typeof Range)[keyof typeof Range]
export const RANGES = Object.values(Range)

const RANGE_SCALE: Record<Range, number> = { [Range.Day]: 1, [Range.Week]: 6.4, [Range.Month]: 26 }

export const AgentStatus = { Running: "running", Paused: "paused", Review: "review", Idle: "idle" } as const
export type AgentStatus = (typeof AgentStatus)[keyof typeof AgentStatus]

export type AgentRuns = { name: string; succeeded: number; escalated: number }

const BASE_RUNS: AgentRuns[] = [
  { name: "Triage", succeeded: 420, escalated: 38 },
  { name: "Research", succeeded: 260, escalated: 22 },
  { name: "Coder", succeeded: 340, escalated: 61 },
  { name: "Billing", succeeded: 180, escalated: 9 },
  { name: "Support", succeeded: 510, escalated: 74 },
  { name: "Scheduler", succeeded: 150, escalated: 6 },
  { name: "Router", succeeded: 390, escalated: 27 },
]

export function getAgentRuns(range: Range): AgentRuns[] {
  const scale = RANGE_SCALE[range]
  return BASE_RUNS.map((r) => ({ name: r.name, succeeded: Math.round(r.succeeded * scale), escalated: Math.round(r.escalated * scale) }))
}

export type StatReading = { runs: number; successRate: number; latencySec: number; spendUsd: number }
export type StatDeltas = { runs: number; successRate: number; latencySec: number; spendUsd: number }

const LATENCY: Record<Range, number> = { [Range.Day]: 2.4, [Range.Week]: 2.7, [Range.Month]: 2.9 }
const SPEND_PER_RUN = 0.043

export function getStats(range: Range): { reading: StatReading; deltas: StatDeltas } {
  const runs = getAgentRuns(range)
  const succeeded = runs.reduce((sum, r) => sum + r.succeeded, 0)
  const escalated = runs.reduce((sum, r) => sum + r.escalated, 0)
  const total = succeeded + escalated
  return {
    reading: {
      runs: total,
      successRate: Math.round((succeeded / total) * 1000) / 10,
      latencySec: LATENCY[range],
      spendUsd: Math.round(total * SPEND_PER_RUN),
    },
    deltas:
      range === Range.Day
        ? { runs: 8.4, successRate: 0.6, latencySec: -4.2, spendUsd: 5.1 }
        : range === Range.Week
          ? { runs: 12.1, successRate: 0.3, latencySec: 2.2, spendUsd: 9.4 }
          : { runs: 21.7, successRate: -0.4, latencySec: 6.5, spendUsd: 18.8 },
  }
}

export const SPARKLINES = {
  runs: [4, 5, 5, 7, 6, 8, 9, 11],
  successRate: [9, 9, 10, 9, 11, 10, 12, 12],
  latencySec: [8, 7, 8, 6, 7, 5, 6, 5],
  spendUsd: [3, 4, 4, 5, 5, 7, 6, 8],
}

export const TOKEN_LABELS: Record<Range, string[]> = {
  [Range.Day]: ["00h", "02h", "04h", "06h", "08h", "10h", "12h", "14h", "16h", "18h", "20h", "22h"],
  [Range.Week]: ["Mon", "", "Tue", "", "Wed", "", "Thu", "", "Fri", "", "Sat", "Sun"],
  [Range.Month]: ["W1", "", "", "W2", "", "", "W3", "", "", "W4", "", ""],
}

const INPUT_BASE = [38, 31, 24, 29, 52, 66, 74, 69, 81, 72, 58, 44]
const OUTPUT_BASE = [14, 11, 9, 12, 21, 27, 33, 30, 36, 31, 24, 17]

// Thousands of tokens per bucket.
export function getTokenSeries(range: Range) {
  const scale = RANGE_SCALE[range]
  const wobble = (v: number, i: number) => Math.round(v * scale * (1 + ((i * 7) % 5) * 0.03))
  return { input: INPUT_BASE.map(wobble), output: OUTPUT_BASE.map(wobble) }
}

export type ActiveAgent = {
  id: string
  name: string
  model: string
  task: string
  status: AgentStatus
  progress: number
  icon: LucideIcon
  chipClassName: string
}

export const ACTIVE_AGENTS: ActiveAgent[] = [
  { id: "triage", name: "Triage Agent", model: "router-v2", task: "Classifying 14 new tickets", status: AgentStatus.Running, progress: 72, icon: InboxIcon, chipClassName: "bg-chart-2/15 text-chart-2" },
  { id: "research", name: "Research Agent", model: "scout-v1", task: "Summarizing 6 vendor docs", status: AgentStatus.Running, progress: 45, icon: SearchIcon, chipClassName: "bg-chart-4/15 text-chart-4" },
  { id: "coder", name: "Coder Agent", model: "forge-v3", task: "Waiting on review for PR #482", status: AgentStatus.Review, progress: 100, icon: CodeXmlIcon, chipClassName: "bg-chart-1/15 text-chart-1" },
  { id: "billing", name: "Billing Agent", model: "ledger-v1", task: "Reconciling March invoices", status: AgentStatus.Paused, progress: 88, icon: ReceiptIcon, chipClassName: "bg-chart-3/15 text-chart-3" },
  { id: "scheduler", name: "Scheduler", model: "clock-v1", task: "Idle until the 14:00 run", status: AgentStatus.Idle, progress: 0, icon: CalendarClockIcon, chipClassName: "bg-chart-5/15 text-chart-5" },
]

const PROGRESS_STEP = 4

// One tick of simulated work: running agents advance, and finish when they hit 100.
export function advanceAgents(agents: ActiveAgent[]): ActiveAgent[] {
  return agents.map((a) => {
    if (a.status !== AgentStatus.Running) return a
    const progress = Math.min(100, a.progress + PROGRESS_STEP)
    return progress === 100 ? { ...a, progress, status: AgentStatus.Idle, task: "Finished just now" } : { ...a, progress }
  })
}

// Maps a series onto an SVG polyline.
export function buildSparklinePath(points: number[], width: number, height: number): string {
  const min = Math.min(...points)
  const span = Math.max(...points) - min || 1
  return points
    .map((point, i) => {
      const x = (i / (points.length - 1)) * width
      const y = height - 2 - ((point - min) / span) * (height - 4)
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(" ")
}

// Smooth curve through the points (Catmull-Rom converted to cubic beziers).
export function buildSmoothPath(points: readonly (readonly [number, number])[]): string {
  return points
    .map((p, i) => {
      if (i === 0) return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}`
      const p0 = points[i - 2] ?? points[i - 1]
      const p1 = points[i - 1]
      const p3 = points[i + 1] ?? p
      const c1 = [p1[0] + (p[0] - p0[0]) / 6, p1[1] + (p[1] - p0[1]) / 6]
      const c2 = [p[0] - (p3[0] - p1[0]) / 6, p[1] - (p3[1] - p1[1]) / 6]
      return `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`
    })
    .join(" ")
}

export function formatCompact(value: number): string {
  return value >= 1000 ? `${(value / 1000).toFixed(value >= 100000 ? 0 : 1).replace(/\.0$/, "")}k` : String(value)
}

// Grouped bar chart series: one solid, one hatched, each its own color.
export const SeriesKey = { Succeeded: "succeeded", Escalated: "escalated" } as const
export type SeriesKey = (typeof SeriesKey)[keyof typeof SeriesKey]

export const BAR_SERIES: { key: SeriesKey; label: string; className: string }[] = [
  { key: SeriesKey.Succeeded, label: "Succeeded", className: "border-chart-2 bg-linear-to-t from-chart-2/50 to-chart-2 text-chart-2" },
  { key: SeriesKey.Escalated, label: "Escalated", className: "bar-hatch border-chart-5 text-chart-5" },
]

