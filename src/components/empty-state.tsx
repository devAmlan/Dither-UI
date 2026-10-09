import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"
import { EmptyProjectsFigure, EmptyResultsFigure, InboxZeroFigure } from "@/components/empty-state-figures"

type Scenario = {
  id: string
  label: string
  figure: React.ComponentType
  title: string
  description: string
  action: string
}

const SCENARIOS: Scenario[] = [
  {
    id: "projects",
    label: "No projects",
    figure: EmptyProjectsFigure,
    title: "No projects yet",
    description: "Projects you create will show up here. Start with a blank one or import from a template.",
    action: "New project",
  },
  {
    id: "results",
    label: "No results",
    figure: EmptyResultsFigure,
    title: "No results found",
    description: "We couldn't find anything matching your search. Try a different keyword or clear the filters.",
    action: "Clear filters",
  },
  {
    id: "inbox",
    label: "Inbox zero",
    figure: InboxZeroFigure,
    title: "You're all caught up",
    description: "No new notifications. We'll let you know when something needs your attention.",
    action: "Refresh",
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

export type EmptyStateProps = React.ComponentProps<"div">

function EmptyState({ className, ...props }: EmptyStateProps) {
  const [activeId, setActiveId] = React.useState(SCENARIOS[0].id)
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0]
  const Figure = scenario.figure

  return (
    <div data-slot="empty-state" className={cn("flex w-full max-w-md flex-col items-center gap-6", className)} {...props}>
      <div className="relative inline-flex items-center gap-0.5 rounded-lg bg-muted p-[3px]">
        {SCENARIOS.map((s) => {
          const isActive = s.id === activeId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              aria-pressed={isActive}
              className={cn(
                "relative z-10 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="empty-state-pill"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  className="absolute inset-0 -z-10 rounded-md bg-background shadow-sm"
                />
              )}
              {s.label}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={scenario.id}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <motion.div variants={itemVariants} className="-mb-2 w-52">
            <Figure />
          </motion.div>
          <motion.h3 variants={itemVariants} className="text-base font-semibold tracking-tight">
            {scenario.title}
          </motion.h3>
          <motion.p variants={itemVariants} className="max-w-xs text-sm text-muted-foreground">
            {scenario.description}
          </motion.p>
          <motion.div variants={itemVariants} className="mt-3">
            <MotionButton size="sm">{scenario.action}</MotionButton>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export { EmptyState }
