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
import { MorphList } from "@/components/morph-list"

const morphListCode = `import * as React from "react"
import { motion } from "motion/react"
import {
  BarChart3Icon,
  CodeIcon,
  LayoutGridIcon,
  ListIcon,
  MessageCircleIcon,
  SearchIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const AGENTS = [
  {
    name: "Research Agent",
    icon: SearchIcon,
    runs: 1204,
    model: "GPT-4o",
    tileClassName: "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]",
    modelDotClassName: "bg-sky-400",
  },
  {
    name: "Code Reviewer",
    icon: CodeIcon,
    runs: 640,
    model: "Sonnet",
    tileClassName: "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]",
    modelDotClassName: "bg-violet-400",
  },
  {
    name: "Support Agent",
    icon: MessageCircleIcon,
    runs: 3412,
    model: "Haiku",
    tileClassName: "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]",
    modelDotClassName: "bg-emerald-400",
  },
  {
    name: "Data Analyst",
    icon: BarChart3Icon,
    runs: 218,
    model: "Opus",
    tileClassName: "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.72_0.18_30),_oklch(0.65_0.19_55)_75%)]",
    modelDotClassName: "bg-amber-400",
  },
]

type View = "list" | "card"

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 400, damping: 30 } },
}

const morphTransition = { type: "spring" as const, bounce: 0.25, duration: 0.9 }

export type MorphListProps = React.ComponentProps<"div">

function MorphList({ className, ...props }: MorphListProps) {
  const [view, setView] = React.useState<View>("list")

  return (
    <div data-slot="morph-list" className={cn("w-full max-w-md", className)} {...props}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Agents</h3>

        <div className="relative inline-flex items-center gap-0.5 rounded-lg bg-muted p-[3px]">
          {(["list", "card"] as const).map((v) => {
            const Icon = v === "list" ? ListIcon : LayoutGridIcon
            const isActive = view === v
            return (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={isActive}
                aria-label={v === "list" ? "List view" : "Card view"}
                className={cn(
                  "relative z-10 flex size-7 items-center justify-center rounded-md transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="morph-list-view-pill"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    className="absolute inset-0 -z-10 rounded-md bg-background shadow-sm"
                  />
                )}
                <Icon className="size-3.5" />
              </button>
            )
          })}
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={cn(
          "mt-3",
          view === "list" ? "flex flex-col divide-y divide-border" : "grid grid-cols-2 gap-x-4 gap-y-5"
        )}
      >
        {AGENTS.map((agent) => {
          const Icon = agent.icon
          return (
            <motion.div
              key={agent.name}
              layout
              variants={itemVariants}
              transition={morphTransition}
              className={cn(
                "flex rounded-lg transition-colors hover:bg-muted/40",
                view === "list" ? "items-center gap-3 px-1.5 py-3" : "flex-col gap-2 p-1.5"
              )}
            >
              <motion.div
                layout
                transition={morphTransition}
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-2xl text-white/90",
                  agent.tileClassName,
                  view === "list" ? "size-14" : "aspect-square w-full"
                )}
              >
                <Icon className={view === "list" ? "size-6" : "size-9"} />
              </motion.div>

              <motion.div layout transition={morphTransition} className="min-w-0 flex-1">
                <motion.p layout="position" transition={morphTransition} className="truncate text-sm font-semibold">
                  {agent.name}
                </motion.p>
                <motion.p layout="position" transition={morphTransition} className="mt-0.5 text-sm">
                  {agent.runs.toLocaleString()} <span className="text-muted-foreground">runs</span>
                </motion.p>
              </motion.div>

              <motion.div
                layout
                transition={morphTransition}
                className={cn("flex shrink-0 items-center gap-1.5", view === "list" && "ml-auto")}
              >
                <motion.span
                  layout="position"
                  transition={morphTransition}
                  className={cn("size-2 shrink-0 rotate-45 rounded-[2px]", agent.modelDotClassName)}
                />
                <motion.span
                  layout="position"
                  transition={morphTransition}
                  className="text-xs font-medium text-muted-foreground"
                >
                  {agent.model}
                </motion.span>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export { MorphList }`

const morphListUsageCode = `import { MorphList } from "@/components/morph-list"

export function Example() {
  return <MorphList />
}`

const morphListProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function ListBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/archieve">Archive</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>List Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">List Blocks</h1>
        <p className="text-muted-foreground">
          Collections of records with more than one way to look at them —
          same data, different shape.
        </p>
      </div>

      <ComponentDocSection
        title="Morph List"
        description="A roster of AI agents that reshapes itself between a compact row list and a two-up card grid, using the same items rather than swapping content — each icon tile, name, and run count slides and resizes into its new spot (Framer Motion's shared layout animation) instead of cross-fading two separate layouts. The model badge (a colored gem plus the model name, standing in for an edition number) rides along, sliding from the row's far right into its own line under the card. The view toggle is the same sliding-pill segmented control used elsewhere in the app, and the whole list checks itself in with a staggered entrance on mount."
        component="morph-list"
        code={morphListCode}
        filename="components/morph-list.tsx"
        usageCode={morphListUsageCode}
        props={morphListProps}
        renderPreview={() => <MorphList />}
      />
    </div>
  )
}
