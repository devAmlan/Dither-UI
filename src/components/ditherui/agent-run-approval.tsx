import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  CheckIcon,
  FileSearchIcon,
  LoaderIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ditherui/motion-accordion"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { CopyButton } from "@/components/copy-button"
import { TextShimmer } from "@/components/ditherui/text-shimmer"
import { RunStepKind } from "@/lib/run-step-kind"

export type ApprovalSnippet = {
  filename: string
  startLine: number
  lines: string[]
  /** index into `lines` to highlight */
  highlight?: number
}

export type ApprovalStep = {
  id: string
  kind: RunStepKind
  title: string
  /** ms the step shows as running; also the duration printed once it is done */
  durationMs: number
  /** what the agent did, revealed line by line while the step runs */
  log: string[]
  snippet?: ApprovalSnippet
  summary?: string
}

export type ApprovalDiffLine = {
  number: number
  type: "add" | "remove" | "context"
  content: string
}

const Phase = {
  Running: "running",
  Paused: "paused",
  Awaiting: "awaiting",
  Approved: "approved",
  Rejected: "rejected",
} as const
type Phase = (typeof Phase)[keyof typeof Phase]

const PhaseLabels: Record<Phase, string> = {
  running: "Working",
  paused: "Paused",
  awaiting: "Needs your approval",
  approved: "Change applied",
  rejected: "Change rejected",
}

const PhaseChipClasses: Record<Phase, string> = {
  running: "bg-status-good/10 text-status-good",
  paused: "bg-muted text-muted-foreground",
  awaiting: "bg-status-warn/15 text-status-warn",
  approved: "bg-status-good/10 text-status-good",
  rejected: "bg-status-bad/10 text-status-bad",
}

const PhaseSegmentClasses: Record<Phase, string> = {
  running: "bg-muted-foreground/40",
  paused: "bg-muted-foreground/40",
  awaiting: "bg-status-warn",
  approved: "bg-status-good",
  rejected: "bg-status-bad",
}

const StepIcons: Record<RunStepKind, LucideIcon> = {
  plan: SparklesIcon,
  search: SearchIcon,
  read: FileSearchIcon,
  cause: SparklesIcon,
}

const ApprovalId = "approval"
const TickMs = 100
const TokensPerTick = 38
const LogLineDelay = 0.32
const ConfirmMs = 900
const Spring = { type: "spring", stiffness: 300, damping: 30 } as const

type AgentRunApprovalOwnProps = {
  /** the request the agent is working on, shown as the chat message above the run */
  prompt: string
  /** The agent's steps, played in order. */
  steps: ApprovalStep[]
  /** File the diff applies to. */
  filename: string
  /** Diff lines shown at the approval step. */
  diff: ApprovalDiffLine[]
  /** Extra classes for the root element. */
  className?: string
}

export type AgentRunApprovalProps = AgentRunApprovalOwnProps & Omit<React.ComponentProps<"div">, keyof AgentRunApprovalOwnProps>

function formatSeconds(ms: number) {
  return `${(ms / 1000).toFixed(1)}s`
}

function StepLog({ step, active }: { step: ApprovalStep; active: boolean }) {
  return (
    <div className="space-y-3">
      <ul className="space-y-1.5 font-mono text-[13px]">
        {step.log.map((line, i) => (
          <motion.li
            key={line}
            initial={active ? { opacity: 0, x: -8 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...Spring, delay: active ? i * LogLineDelay : 0 }}
            className="flex gap-2"
          >
            <span className="text-status-good select-none">›</span>
            <span className="text-foreground/80">{line}</span>
          </motion.li>
        ))}
        {active && (
          <motion.li
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="h-3.5 w-1.5 translate-y-0.5 bg-foreground/70"
          />
        )}
      </ul>

      {step.snippet && (
        <div className="group/snippet overflow-hidden rounded-xl border bg-muted/40">
          <div className="flex items-center justify-between border-b px-3 py-1 font-mono text-xs">
            <span>
              {step.snippet.filename}{" "}
              <span className="text-muted-foreground">
                lines {step.snippet.startLine}–{step.snippet.startLine + step.snippet.lines.length - 1}
              </span>
            </span>
            <CopyButton text={step.snippet.lines.join("\n")} />
          </div>
          <div className="overflow-x-auto py-1.5 font-mono text-[13px] leading-relaxed">
            {step.snippet.lines.map((line, i) => (
              <div
                key={i}
                className={cn(
                  "flex px-3 whitespace-pre transition-colors hover:bg-muted",
                  i === step.snippet?.highlight && "bg-status-warn/10"
                )}
              >
                <span className="w-8 shrink-0 text-muted-foreground/60 select-none">
                  {(step.snippet?.startLine ?? 0) + i}
                </span>
                <span className="text-foreground/90">{line}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {step.summary && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...Spring, delay: active ? step.log.length * LogLineDelay : 0 }}
          className="rounded-lg border-l-2 border-status-warn bg-status-warn/5 py-2 pr-3 pl-3 text-foreground/90"
        >
          {step.summary}
        </motion.p>
      )}
    </div>
  )
}

export function AgentRunApproval({ prompt, steps, filename, diff, className, ...props }: AgentRunApprovalProps) {
  const [phase, setPhase] = useState<Phase>(Phase.Running)
  const [done, setDone] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [tokens, setTokens] = useState(0)
  const [open, setOpen] = useState<string[]>([steps[0]?.id ?? ApprovalId])
  const [deciding, setDeciding] = useState(false)

  const running = phase === Phase.Running
  const decided = phase === Phase.Approved || phase === Phase.Rejected
  const reachedApproval = done >= steps.length

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setElapsed((e) => e + TickMs)
      setTokens((t) => t + TokensPerTick)
    }, TickMs)
    return () => clearInterval(id)
  }, [running])

  useEffect(() => {
    if (!running || reachedApproval) return
    const id = setTimeout(() => {
      const finished = steps[done]
      const nextId = steps[done + 1]?.id ?? ApprovalId
      // the finished step folds away while the next one opens to show its process
      setOpen((o) => [...o.filter((v) => v !== finished.id), nextId])
      setDone(done + 1)
      if (done + 1 === steps.length) setPhase(Phase.Awaiting)
    }, steps[done].durationMs)
    return () => clearTimeout(id)
  }, [running, reachedApproval, done, steps])

  const restart = () => {
    setPhase(Phase.Running)
    setDone(0)
    setElapsed(0)
    setTokens(0)
    setDeciding(false)
    setOpen([steps[0]?.id ?? ApprovalId])
  }
  const decide = (next: typeof Phase.Approved | typeof Phase.Rejected) => {
    setPhase(next)
    setOpen((o) => o.filter((v) => v !== ApprovalId))
  }
  const approve = () => {
    setDeciding(true)
    setTimeout(() => decide(Phase.Approved), ConfirmMs)
  }

  const added = diff.filter((l) => l.type === "add").length
  const removed = diff.filter((l) => l.type === "remove").length
  const canPause = running || phase === Phase.Paused
  const segments = steps.length + 1

  return (
    <div data-slot="agent-run-approval" {...props} className={cn("w-full max-w-2xl space-y-4", className)}>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={Spring}
        className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-3 text-[15px]"
      >
        {prompt}
      </motion.div>

      <div className="rounded-2xl border bg-card p-4">
        <div className="flex gap-1.5" aria-hidden>
          {Array.from({ length: segments }, (_, i) => {
            const isApprovalSegment = i === steps.length
            const fill = isApprovalSegment ? (reachedApproval ? 1 : 0) : i < done ? 1 : i === done && running ? 0.5 : 0
            return (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                <motion.span
                  className={cn(
                    "block h-full origin-left rounded-full transition-colors duration-500",
                    isApprovalSegment ? PhaseSegmentClasses[phase] : "bg-status-good"
                  )}
                  animate={{ scaleX: fill }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              </span>
            )
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative h-7 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={phase}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 26 }}
                className={cn(
                  "inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-sm font-medium",
                  PhaseChipClasses[phase]
                )}
              >
                {running ? (
                  <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}>
                    <LoaderIcon className="size-3.5" />
                  </motion.span>
                ) : (
                  <span className="size-1.5 rounded-full bg-current" />
                )}
                {PhaseLabels[phase]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="ml-auto text-sm text-muted-foreground tabular-nums">
            {formatSeconds(elapsed)} · {tokens.toLocaleString()} tokens
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!canPause}
            onClick={() => setPhase(running ? Phase.Paused : Phase.Running)}
          >
            {running ? <PauseIcon /> : <PlayIcon />}
            {running ? "Pause" : "Resume"}
          </Button>
          <motion.button
            type="button"
            aria-label="Restart run"
            whileHover={{ rotate: -45 }}
            whileTap={{ rotate: -360, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            onClick={restart}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RotateCcwIcon className="size-4" />
          </motion.button>
        </div>

        <Accordion
          type="multiple"
          value={open}
          onValueChange={(next) => setOpen(Array.isArray(next) ? next : [])}
          className="mt-4 rounded-xl"
        >
          {steps.map((step, i) => {
            const Icon = StepIcons[step.kind]
            const active = i === done && !reachedApproval
            const finished = i < done
            const pending = i > done
            return (
              <AccordionItem key={step.id} value={step.id}>
                <AccordionTrigger disabled={pending} className="group/step">
                  <span className="flex items-center gap-3">
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      className={cn(
                        "relative flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500",
                        active ? "bg-status-good/15 text-status-good" : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Icon className="size-4" />
                      <AnimatePresence>
                        {finished && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 18 }}
                            className="absolute -right-1 -bottom-1 flex size-3.5 items-center justify-center rounded-full bg-status-good text-white ring-2 ring-card"
                          >
                            <CheckIcon className="size-2.5" strokeWidth={3} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.span>
                    {active && running ? (
                      <TextShimmer>{step.title}</TextShimmer>
                    ) : (
                      <span className={cn("transition-colors", pending && "text-muted-foreground")}>{step.title}</span>
                    )}
                    {finished && (
                      <motion.span
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="ml-auto text-xs font-normal text-muted-foreground tabular-nums"
                      >
                        {formatSeconds(step.durationMs)}
                      </motion.span>
                    )}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <StepLog step={step} active={active} />
                </AccordionContent>
              </AccordionItem>
            )
          })}

          <AccordionItem value={ApprovalId}>
            <AccordionTrigger disabled={!reachedApproval}>
              <span className="flex items-center gap-3">
                <span
                  className={cn(
                    "relative flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500",
                    !reachedApproval && "bg-muted text-muted-foreground",
                    phase === Phase.Awaiting && "bg-status-warn/15 text-status-warn",
                    phase === Phase.Approved && "bg-status-good/15 text-status-good",
                    phase === Phase.Rejected && "bg-status-bad/15 text-status-bad"
                  )}
                >
                  {phase === Phase.Awaiting && (
                    <motion.span
                      className="absolute inset-0 rounded-lg border border-status-warn"
                      animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={phase}
                      initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    >
                      {phase === Phase.Approved ? (
                        <CheckIcon className="size-4" />
                      ) : phase === Phase.Rejected ? (
                        <XIcon className="size-4" />
                      ) : (
                        <ShieldCheckIcon className="size-4" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className={cn(!reachedApproval && "text-muted-foreground")}>
                  {decided ? PhaseLabels[phase] : "Waiting for approval"}
                </span>
                {reachedApproval && (
                  <span className="ml-auto font-mono text-xs font-normal tabular-nums">
                    <span className="text-status-good">+{added}</span> <span className="text-status-bad">−{removed}</span>
                  </span>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <p className="mb-2.5 font-mono text-foreground">{filename}</p>
              <div className="overflow-x-auto rounded-xl border bg-muted/40 py-1.5 font-mono text-[13px] leading-relaxed">
                {diff.map((line, li) => (
                  <motion.div
                    key={line.number + line.type}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...Spring, delay: 0.1 + li * 0.05 }}
                    className={cn(
                      "flex px-3 py-0.5 whitespace-pre text-foreground/90",
                      line.type === "add" && "bg-status-good/15",
                      line.type === "remove" && "bg-status-bad/15 line-through decoration-status-bad/60"
                    )}
                  >
                    <span className="w-8 shrink-0 text-muted-foreground/60 select-none">
                      {line.type === "remove" ? "" : line.number}
                    </span>
                    <span
                      className={cn(
                        "w-5 shrink-0 select-none",
                        line.type === "add" && "text-status-good",
                        line.type === "remove" && "text-status-bad"
                      )}
                    >
                      {line.type === "add" ? "+" : line.type === "remove" ? "−" : ""}
                    </span>
                    <span>{line.content}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 flex min-h-9 flex-wrap items-center justify-between gap-3">
                <span className="text-[15px] text-foreground">Apply this change to {filename.split("/").pop()}?</span>
                <div className="flex gap-2">
                  <Button variant="outline" disabled={phase !== Phase.Awaiting || deciding} onClick={() => decide(Phase.Rejected)}>
                    <XIcon /> Reject
                  </Button>
                  <ActionSwapButton
                    idleLabel="Approve"
                    activeLabel="Applying…"
                    idleIcon={<CheckIcon className="size-4" />}
                    activeIcon={<LoaderIcon className="size-4 animate-spin" />}
                    resetAfter={ConfirmMs * 2}
                    disabled={phase !== Phase.Awaiting}
                    onClick={approve}
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
