import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowBigUpIcon, CommandIcon, LockIcon, SearchIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Switch } from "@/components/ditherui/motion-switch"

const SEARCH_DEMOS = [
  { query: "invoice", results: ["Invoice #2041 — PDF", "billing@acme.co", "Pay invoice by Friday"] },
  { query: "api key", results: ["sk_live_•••• 9f2a", "API key rotation notes", "Copy api key from vault"] },
  { query: "meeting", results: ["Meeting notes — Q3", "zoom.us/j/884 201 9", "Move meeting to 3 PM"] },
]

type ShortcutKey = { id: string; icon?: LucideIcon; label?: string }

const SHORTCUT_KEYS: ShortcutKey[] = [
  { id: "command", icon: CommandIcon },
  { id: "shift", icon: ArrowBigUpIcon },
  { id: "v", label: "V" },
]
const HISTORY_ROWS = ["Design review notes", "https://clipwise.app", "screenshot-2041.png"]

const PRIVATE_APPS = [
  { id: "vault", name: "Password vault" },
  { id: "bank", name: "Banking app" },
  { id: "notes", name: "Private notes" },
]

const blurSwap = {
  initial: { opacity: 0, y: 6, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -6, filter: "blur(6px)" },
  transition: { duration: 0.22 },
}

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const rowVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

function useCycle(length: number, intervalMs: number) {
  const [index, setIndex] = React.useState(0)
  React.useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % length), intervalMs)
    return () => clearInterval(timer)
  }, [length, intervalMs])
  return index
}

export function SearchPreview() {
  const index = useCycle(SEARCH_DEMOS.length, 2800)
  const demo = SEARCH_DEMOS[index]

  return (
    <div className="w-full max-w-60 space-y-2">
      <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm shadow-sm">
        <SearchIcon className="size-4 text-muted-foreground" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={demo.query} {...blurSwap}>
            {demo.query}
          </motion.span>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={demo.query}
          variants={listVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, filter: "blur(6px)", transition: { duration: 0.15 } }}
          className="space-y-1.5"
        >
          {demo.results.map((result) => (
            <motion.li
              key={result}
              variants={rowVariants}
              className="truncate rounded-md border bg-background/70 px-2.5 py-1.5 text-xs text-muted-foreground"
            >
              {result}
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  )
}

export function ShortcutPreview() {
  const phase = useCycle(3, 1400)
  const pressed = phase >= 1

  return (
    <div className="flex w-full max-w-60 flex-col items-center gap-3">
      <div className="flex gap-1.5">
        {SHORTCUT_KEYS.map((key, index) => (
          <motion.kbd
            key={key.id}
            animate={{ y: pressed ? 2 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25, delay: pressed ? index * 0.08 : 0 }}
            className={cn(
              "flex size-9 items-center justify-center rounded-lg border bg-background font-mono text-sm shadow-[0_2px_0_0] shadow-border transition-colors duration-200",
              pressed && "bg-muted"
            )}
          >
            {key.icon ? <key.icon className="size-4" /> : key.label}
          </motion.kbd>
        ))}
      </div>
      <div className="h-24 w-full">
        <AnimatePresence>
          {phase === 2 && (
            <motion.ul
              variants={listVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
              className="space-y-1.5 rounded-xl border bg-background p-2 shadow-md"
            >
              {HISTORY_ROWS.map((row, index) => (
                <motion.li
                  key={row}
                  variants={rowVariants}
                  className={cn("truncate rounded-md px-2 py-1 text-xs", index === 0 ? "bg-muted" : "text-muted-foreground")}
                >
                  {row}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function PrivacyPreview() {
  const [ignored, setIgnored] = React.useState<Record<string, boolean>>({ vault: true, bank: true, notes: false })

  return (
    <div className="w-full max-w-60 space-y-2">
      {PRIVATE_APPS.map((app) => {
        const isIgnored = ignored[app.id] === true
        return (
          <div key={app.id} className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2 shadow-sm">
            <div className="min-w-0">
              <p className="truncate text-sm">{app.name}</p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <LockIcon className="size-3" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={String(isIgnored)} {...blurSwap}>
                    {isIgnored ? "Never recorded" : "Recording"}
                  </motion.span>
                </AnimatePresence>
              </p>
            </div>
            <Switch
              size="sm"
              checked={isIgnored}
              aria-label={`Ignore ${app.name}`}
              onCheckedChange={(next) => setIgnored((prev) => ({ ...prev, [app.id]: next }))}
            />
          </div>
        )
      })}
    </div>
  )
}
