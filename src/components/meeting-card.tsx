import * as React from "react"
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
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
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
        "relative w-full max-w-sm overflow-hidden rounded-2xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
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

export { MeetingCard }
