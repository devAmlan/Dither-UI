import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRightIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type FaqMorphItem = {
  id: string
  question: string
  answer: string
  /** Rendered under the answer, e.g. a code block. */
  extra?: React.ReactNode
}

export type FaqMorphProps = {
  items?: FaqMorphItem[]
  /** Which question starts open; none when omitted. */
  defaultOpenId?: string
  /** Small label above the heading. */
  eyebrow?: string
  /** The heading. */
  title?: string
  /** Text under the heading. */
  description?: string
  /** Link under the description; pass `null` to hide it. */
  action?: { label: string; href: string } | null
  /** Replaces the default eyebrow/heading/description column. */
  header?: React.ReactNode
  /** Smaller question and answer text, for docs pages. */
  compact?: boolean
  className?: string
}

// Sample copy is for Relay, a fictional API monitor.
const DEFAULT_DESCRIPTION = "The things people ask before they set up their first monitor. Anything else, we reply within a day."
const DEFAULT_ACTION = { label: "Talk to support", href: "#" }

const DEFAULT_ITEMS: FaqMorphItem[] = [
  { id: "regions", question: "Which regions do you check from?", answer: "Six: Virginia, Oregon, Frankfurt, Singapore, Sydney and São Paulo. Every endpoint is probed from all of them, and you can pause any region you do not care about." },
  { id: "frequency", question: "How often is each endpoint checked?", answer: "Every 30 seconds on paid plans and every 5 minutes on Free. A failing check is retried from a second region before anyone is paged, so a single network blip never wakes you up." },
  { id: "alerts", question: "Where do the alerts go?", answer: "Slack, email, SMS, PagerDuty or any webhook. Each alert carries the failing region, the status code and the last good response time, so the first message already tells you where to look." },
  { id: "history", question: "How long do you keep the history?", answer: "Thirty days of per-check results on Free and a year on paid plans. Uptime percentages and response-time charts are always computed from the raw checks, never from samples." },
  { id: "cancel", question: "Can I cancel any time?", answer: "Yes. There is no contract. Cancel from settings and you keep your plan until the end of the period, then drop to Free with your monitors and history intact." },
]

const SurfaceSpring = { type: "spring", stiffness: 380, damping: 36 } as const
const Instant = { duration: 0 } as const

/** An FAQ in a rounded tray of filled question pills. The open answer sits on a lighter card that morphs from question to question: one surface slides and resizes to whichever is open, the answer unblurs into view, and the plus turns into a cross. */
function FaqMorph({ items = DEFAULT_ITEMS, defaultOpenId, eyebrow = "FAQ", title = "Questions, answered.", description = DEFAULT_DESCRIPTION, action = DEFAULT_ACTION, header, compact = false, className }: FaqMorphProps) {
  const reduceMotion = useReducedMotion()
  const surfaceId = React.useId()
  const [openId, setOpenId] = React.useState<string | undefined>(defaultOpenId)

  return (
    <div className={cn("grid w-full gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16", className)}>
      {header ?? (
      <div className="max-w-sm">
        <p className="text-sm font-medium text-chart-1">{eyebrow}</p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-3 text-muted-foreground">{description}</p>
        {action && (
          <motion.a
            href={action.href}
            whileHover={{ x: 2 }}
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium outline-none"
          >
            {action.label}
            <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        )}
      </div>
      )}

      <ul className="grid content-start gap-1.5">
        {items.map((item) => {
          const open = item.id === openId
          return (
            <li key={item.id} className="relative rounded-xl bg-foreground/[0.04]">
              {open && (
                <motion.span
                  layoutId={`${surfaceId}-surface`}
                  transition={reduceMotion ? Instant : SurfaceSpring}
                  className="absolute inset-0 rounded-xl border bg-card shadow-sm"
                />
              )}
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${surfaceId}-${item.id}`}
                onClick={() => setOpenId(open ? undefined : item.id)}
                className={cn(
                  "relative flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  !open && "hover:bg-foreground/5"
                )}
              >
                <span className={cn("font-medium transition-colors", compact && "text-sm", !open && "text-foreground/80")}>{item.question}</span>
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    open ? "bg-background text-foreground shadow-sm" : "border-transparent bg-foreground/5 text-muted-foreground"
                  )}
                >
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={reduceMotion ? Instant : { type: "spring", stiffness: 400, damping: 26 }}
                    className="flex"
                  >
                    <PlusIcon className="size-4" />
                  </motion.span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`${surfaceId}-${item.id}`}
                    role="region"
                    initial={{ height: 0, opacity: 0, filter: "blur(12px)" }}
                    animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                    exit={{ height: 0, opacity: 0, filter: "blur(8px)" }}
                    transition={
                      reduceMotion
                        ? Instant
                        : { height: { type: "spring", stiffness: 320, damping: 34 }, opacity: { duration: 0.25 }, filter: { duration: 0.4 } }
                    }
                    className="relative overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className={cn("text-muted-foreground", compact && "text-sm")}>{item.answer}</p>
                      {item.extra && <div className="mt-3">{item.extra}</div>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { FaqMorph }
