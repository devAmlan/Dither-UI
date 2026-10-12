import * as React from "react"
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
          whileTap={{ scale: 0.95 }}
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
                  isConnected && "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400",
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

export { ConnectorsCard }
