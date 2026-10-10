import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, PauseIcon, PlayIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ACTIVE_AGENTS, AgentStatus, advanceAgents, type ActiveAgent } from "@/lib/agent-ops-data"

const TICK_MS = 2000

const STATUS_STYLES: Record<AgentStatus, { label: string; chip: string; dot: string; bar: string }> = {
  [AgentStatus.Running]: { label: "Running", chip: "bg-status-good/10 text-status-good", dot: "bg-status-good", bar: "border-status-good text-status-good" },
  [AgentStatus.Paused]: { label: "Paused", chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground", bar: "border-muted-foreground text-muted-foreground" },
  [AgentStatus.Review]: { label: "Needs review", chip: "bg-status-warn/10 text-status-warn", dot: "bg-status-warn", bar: "border-status-warn text-status-warn" },
  [AgentStatus.Idle]: { label: "Idle", chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground/60", bar: "border-muted-foreground text-muted-foreground" },
}

type RowAction = { label: string; icon: LucideIcon; next: Partial<ActiveAgent> }

// What the button on each row does for the agent's current status.
const getAction = (agent: ActiveAgent): RowAction => {
  switch (agent.status) {
    case AgentStatus.Running:
      return { label: "Pause", icon: PauseIcon, next: { status: AgentStatus.Paused } }
    case AgentStatus.Paused:
      return { label: "Resume", icon: PlayIcon, next: { status: AgentStatus.Running } }
    case AgentStatus.Review:
      return { label: "Approve", icon: CheckIcon, next: { status: AgentStatus.Idle, task: "Approved · PR #482 merged" } }
    case AgentStatus.Idle:
      return { label: "Run now", icon: PlayIcon, next: { status: AgentStatus.Running, progress: 4, task: "Warming up…" } }
  }
}

const rowVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 26 } },
}

export function AgentRoster() {
  const [agents, setAgents] = React.useState(ACTIVE_AGENTS)

  React.useEffect(() => {
    const timer = setInterval(() => setAgents(advanceAgents), TICK_MS)
    return () => clearInterval(timer)
  }, [])

  const handleAction = (id: string, next: Partial<ActiveAgent>) =>
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, ...next } : a)))

  const runningCount = agents.filter((a) => a.status === AgentStatus.Running).length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="font-medium">Active agents</h4>
          <p className="text-xs text-muted-foreground">Pause, resume or approve work as it happens</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-status-good/10 px-2.5 py-1 text-xs font-medium text-status-good tabular-nums">
          <span className="size-1.5 animate-pulse rounded-full bg-status-good" />
          {runningCount} running
        </span>
      </div>

      <motion.ul initial="hidden" animate="visible" transition={{ staggerChildren: 0.07 }} className="space-y-2">
        {agents.map((agent) => {
          const style = STATUS_STYLES[agent.status]
          const action = getAction(agent)
          const ActionIcon = action.icon
          const AgentIcon = agent.icon
          return (
            <motion.li
              key={agent.id}
              variants={rowVariants}
              whileHover={{ y: -1 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border bg-background/40 p-3 transition-colors hover:bg-muted/40 @3xl:flex-nowrap"
            >
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", agent.chipClassName)}>
                <AgentIcon className="size-5" />
              </span>

              <div className="min-w-0 flex-1 basis-40">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="truncate text-sm font-medium">{agent.name}</span>
                  <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{agent.model}</span>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={agent.task}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="mt-0.5 truncate text-xs text-muted-foreground"
                  >
                    {agent.task}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="order-last w-full space-y-1.5 @3xl:order-none @3xl:w-52">
                <div className="flex items-center justify-between text-xs">
                  <span className={cn("flex items-center gap-1.5 rounded-full px-2 py-0.5 font-medium", style.chip)}>
                    <span className={cn("size-1.5 rounded-full", style.dot, agent.status === AgentStatus.Running && "animate-pulse")} />
                    {style.label}
                  </span>
                  <span className="text-muted-foreground tabular-nums">{agent.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    animate={{ width: `${agent.progress}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 22 }}
                    className={cn("bar-hatch h-full rounded-full border", style.bar)}
                  />
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleAction(agent.id, action.next)}
                className="w-24 shrink-0 justify-center overflow-hidden active:scale-[0.96]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={action.label}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="flex items-center gap-1.5"
                  >
                    <ActionIcon className="size-3.5" />
                    {action.label}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </motion.li>
          )
        })}
      </motion.ul>
    </div>
  )
}
