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
import { AgentConsole } from "@/components/agent-console"

const agentConsoleCode = `import * as React from "react"
import { AnimatePresence, animate, motion } from "framer-motion"
import {
  AudioLinesIcon,
  CheckIcon,
  ChevronDownIcon,
  FileIcon,
  PauseIcon,
  PlayIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/motion-dropdown-menu"

const TASKS = [
  "Read theme tokens",
  "Search open-source examples",
  "Pick a token strategy",
  "Implement the toggle",
  "Fix contrast on hover",
]

const TOOLS = ["GitHub", "Files", "Figma", "Linear", "npm"] as const
const MODELS = ["Opus 4.7", "Sonnet 5", "Haiku 4.5"]

type Accent = "emerald" | "blue"

const ACCENT: Record<
  Accent,
  { dot: string; text: string; bar: string; chip: string; spinner: string; tab: string }
> = {
  emerald: {
    dot: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    chip: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    spinner: "border-t-emerald-500",
    tab: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
  blue: {
    dot: "bg-blue-500",
    text: "text-blue-600 dark:text-blue-400",
    bar: "bg-blue-500",
    chip: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    spinner: "border-t-blue-500",
    tab: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  },
}

type ConsoleStep = {
  id: string
  activeTask: number
  status: string
  tool: (typeof TOOLS)[number]
  tokens: number
  cost: number
  elapsed: string
  accent: Accent
  activity:
    | { kind: "search"; query: string; results: { title: string; domain: string }[] }
    | { kind: "write"; filename: string; description: string }
}

const STEPS: ConsoleStep[] = [
  {
    id: "search",
    activeTask: 1,
    status: "Searching web",
    tool: "GitHub",
    tokens: 3.1,
    cost: 0.009,
    elapsed: "0:04",
    accent: "blue",
    activity: {
      kind: "search",
      query: "dark mode token strategy",
      results: [
        { title: "next-themes", domain: "pacocoursey/next-themes" },
        { title: "Tailwind dark mode patterns", domain: "tailwindcss.com" },
        { title: "Radix theme switcher", domain: "radix-ui/themes" },
      ],
    },
  },
  {
    id: "write",
    activeTask: 3,
    status: "Writing",
    tool: "Files",
    tokens: 7.5,
    cost: 0.022,
    elapsed: "0:10",
    accent: "emerald",
    activity: {
      kind: "write",
      filename: "theme-toggle.tsx",
      description: "Theme tokens swap via CSS variables. System pref honored by default.",
    },
  },
]

const TYPE_INTERVAL = 28
const HOLD_AFTER_TYPE = 2200

function AnimatedStat({ value, format }: { value: number; format: (n: number) => string }) {
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    })
    return () => controls.stop()
  }, [value])

  return <>{format(display)}</>
}

export type AgentConsoleProps = React.ComponentProps<"div">

function AgentConsole({ className, ...props }: AgentConsoleProps) {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [typed, setTyped] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [model, setModel] = React.useState(MODELS[0])

  const step = STEPS[stepIndex]
  const target = step.activity.kind === "search" ? step.activity.query : step.activity.description
  const doneTyping = typed >= target.length

  React.useEffect(() => {
    if (paused) return
    if (!doneTyping) {
      const timer = setTimeout(() => setTyped((n) => n + 1), TYPE_INTERVAL)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(() => {
      setStepIndex((i) => (i + 1) % STEPS.length)
      setTyped(0)
    }, HOLD_AFTER_TYPE)
    return () => clearTimeout(timer)
  }, [paused, typed, doneTyping])

  const accent = ACCENT[step.accent]
  const progressPct = ((step.activeTask + 1) / TASKS.length) * 100
  const typedText = target.slice(0, typed)

  function statusFor(index: number): "completed" | "in-progress" | "pending" {
    if (index < step.activeTask) return "completed"
    if (index === step.activeTask) return "in-progress"
    return "pending"
  }

  function handleStop() {
    setPaused(true)
    setStepIndex(0)
  }

  return (
    <div
      data-slot="agent-console"
      className={cn("w-full max-w-md overflow-hidden rounded-2xl border bg-card text-sm shadow-sm", className)}
      {...props}
    >
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <AudioLinesIcon className={cn("size-4", accent.text)} />
            Coding Agent
          </div>
          <div className={cn("flex items-center gap-1.5 text-xs font-medium", accent.text)}>
            {paused ? "Paused" : step.status}
            {paused ? (
              <span className="size-1.5 rounded-full bg-muted-foreground" />
            ) : (
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className={cn("size-1.5 rounded-full", accent.dot)}
              />
            )}
          </div>
        </div>
        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            animate={{ width: \`\${progressPct}%\` }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            className={cn("h-full rounded-full", accent.bar)}
          />
        </div>
      </div>

      <div className="mx-4 rounded-xl border bg-background p-4">
        <div className="flex items-center gap-2 text-[13px] font-semibold">
          Ship dark mode toggle
          <span className="font-normal text-muted-foreground">
            {step.activeTask + 1} / {TASKS.length}
          </span>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {TASKS.map((label, index) => {
            const s = statusFor(index)
            return (
              <li key={label} className="flex items-center gap-2.5 text-[13px]">
                {s === "completed" ? (
                  <span className={cn("flex size-4 shrink-0 items-center justify-center rounded-full", accent.bar)}>
                    <CheckIcon className="size-2.5 text-white" strokeWidth={3} />
                  </span>
                ) : s === "in-progress" ? (
                  <span
                    className={cn("size-4 shrink-0 animate-spin rounded-full border-2 border-muted", accent.spinner)}
                  />
                ) : (
                  <span className="size-4 shrink-0 rounded-full border-2 border-muted" />
                )}
                <span
                  className={cn(
                    s === "completed" && "text-muted-foreground line-through",
                    s === "pending" && "text-muted-foreground",
                    s === "in-progress" && "font-medium"
                  )}
                >
                  {label}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mx-4 mt-3 min-h-28 rounded-xl border bg-background p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {step.activity.kind === "write" ? (
              <div className="flex items-start gap-2.5">
                <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", accent.chip)}>
                  <FileIcon className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-muted-foreground">{step.activity.filename}</p>
                  <p className="mt-0.5 leading-relaxed">
                    {typedText}
                    {!doneTyping && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className={cn("ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5", accent.bar)}
                      />
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className={cn("flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px]", accent.chip)}>
                  <SearchIcon className="size-3.5 shrink-0" />
                  <span className="font-mono">
                    {typedText}
                    {!doneTyping && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className={cn("ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5", accent.bar)}
                      />
                    )}
                  </span>
                </div>
                {doneTyping && (
                  <motion.ul
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    className="mt-2.5 flex flex-col gap-1.5"
                  >
                    {step.activity.results.map((r) => (
                      <motion.li
                        key={r.domain}
                        variants={{ hidden: { opacity: 0, x: -6 }, visible: { opacity: 1, x: 0 } }}
                        className="flex items-center gap-2 text-[13px]"
                      >
                        <span className={cn("size-1.5 shrink-0 rounded-full", accent.bar)} />
                        <span className="truncate">{r.title}</span>
                        <span className="truncate font-mono text-[11px] text-muted-foreground">{r.domain}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-between border-t px-4 py-2 text-xs">
        <div className="flex items-center gap-1">
          {TOOLS.map((tool) => (
            <span key={tool} className="relative px-2 py-1">
              {tool === step.tool && (
                <motion.span
                  layoutId="agent-console-tool-pill"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  className={cn("absolute inset-0 rounded-full", accent.tab)}
                />
              )}
              <span
                className={cn("relative", tool === step.tool ? cn("font-medium", accent.text) : "text-muted-foreground")}
              >
                {tool}
              </span>
            </span>
          ))}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1 rounded-md px-1.5 py-1 text-muted-foreground hover:bg-muted">
              {model}
              <ChevronDownIcon className="size-3.5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {MODELS.map((m) => (
              <DropdownMenuItem key={m} onSelect={() => setModel(m)}>
                {m}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center justify-between border-t px-4 py-2.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-2.5 tabular-nums">
          <span className="size-1.5 rounded-full bg-muted-foreground/50" />
          <span>
            <AnimatedStat key={\`\${step.id}-tokens\`} value={step.tokens} format={(n) => \`\${n.toFixed(1)}k tokens\`} />
          </span>
          <span>
            <AnimatedStat key={\`\${step.id}-cost\`} value={step.cost} format={(n) => \`$\${n.toFixed(3)}\`} />
          </span>
          <span>{step.elapsed}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPaused((p) => !p)}
            className="flex items-center gap-1 rounded-full border px-2.5 py-1 font-medium text-foreground transition-colors hover:bg-muted active:scale-95"
          >
            {paused ? <PlayIcon className="size-3" /> : <PauseIcon className="size-3" />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            onClick={handleStop}
            aria-label="Stop"
            className="flex size-6 items-center justify-center rounded-full border text-foreground transition-colors hover:bg-muted active:scale-95"
          >
            <XIcon className="size-3" />
          </button>
        </div>
      </div>
    </div>
  )
}

export { AgentConsole }`

const agentConsoleUsageCode = `import { AgentConsole } from "@/components/agent-console"

export function Example() {
  // fully self-driving — cycles between "Searching web" and "Writing" on a timer
  return <AgentConsole />
}`

const agentConsoleProps = [
  { name: "className / ...div props", type: "React.ComponentProps<\"div\">", default: "—" },
]

export function AgentConsolePage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Agent Console</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Agent Console"
        description="A self-driving status panel for a coding agent — header status dot and progress bar, a task checklist that advances automatically, and an activity card that crossfades between web search and file-write views with typewriter reveal. Tool tabs slide a shared highlight (layoutId), and the model picker reuses the motion dropdown menu. Pause and stop controls are wired up."
        component="agent-console"
        code={agentConsoleCode}
        filename="components/agent-console.tsx"
        usageCode={agentConsoleUsageCode}
        props={agentConsoleProps}
        renderPreview={() => <AgentConsole />}
      />
    </div>
  )
}
