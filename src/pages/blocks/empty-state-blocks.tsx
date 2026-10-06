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
import { EmptyState } from "@/components/empty-state"

const emptyStateCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FolderPlusIcon, InboxIcon, SearchXIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/motion-button"

type Scenario = {
  id: string
  label: string
  icon: LucideIcon
  title: string
  description: string
  action: string
}

const SCENARIOS: Scenario[] = [
  {
    id: "projects",
    label: "No projects",
    icon: FolderPlusIcon,
    title: "No projects yet",
    description: "Projects you create will show up here. Start with a blank one or import from a template.",
    action: "New project",
  },
  {
    id: "results",
    label: "No results",
    icon: SearchXIcon,
    title: "No results found",
    description: "We couldn't find anything matching your search. Try a different keyword or clear the filters.",
    action: "Clear filters",
  },
  {
    id: "inbox",
    label: "Inbox zero",
    icon: InboxIcon,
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
  const Icon = scenario.icon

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
          <motion.div variants={itemVariants} className="relative mb-3">
            <span className="absolute inset-0 -m-3 rounded-full bg-primary/10 blur-xl" />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex size-16 items-center justify-center rounded-2xl border bg-card text-muted-foreground shadow-sm"
            >
              <Icon className="size-7" />
            </motion.div>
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

export { EmptyState }`

const emptyStateUsageCode = `import { EmptyState } from "@/components/empty-state"

export function Example() {
  return <EmptyState />
}`

const emptyStateProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function EmptyStateBlocksPage() {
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
            <BreadcrumbPage>Empty State Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Empty State Blocks</h1>
        <p className="text-muted-foreground">
          What users see when there is nothing to show yet — turn a dead end into a next step.
        </p>
      </div>

      <ComponentDocSection
        title="Empty State"
        description="A friendly placeholder for empty screens with three scenarios (no projects, no search results, inbox zero). A sliding-pill switcher picks the scenario; the content crossfades, then the icon tile, title, copy, and call-to-action cascade in with a staggered spring. The icon floats gently on a soft glow, and the CTA is the shared MotionButton with hover and press feedback."
        component="empty-state"
        code={emptyStateCode}
        filename="components/empty-state.tsx"
        usageCode={emptyStateUsageCode}
        props={emptyStateProps}
        renderPreview={() => <EmptyState />}
      />
    </div>
  )
}
