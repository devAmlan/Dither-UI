import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, PencilIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { QuestionKind, type Answers, type Question, type QuestionOption } from "@/lib/questionnaire"

const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const

const DEFAULT_QUESTIONS: Question[] = [
  {
    id: "goal",
    title: "What are you trying to build?",
    description: "This helps me pick the right starting point.",
    kind: QuestionKind.Single,
    options: [
      { id: "landing", label: "Landing page", hint: "Hero, features, pricing" },
      { id: "dashboard", label: "Dashboard", hint: "Charts, tables, filters" },
      { id: "app", label: "Web app", hint: "Auth, settings, flows" },
      { id: "other", label: "Something else" },
    ],
  },
  {
    id: "style",
    title: "Which feel do you want?",
    description: "Pick as many as you like.",
    kind: QuestionKind.Multiple,
    options: [
      { id: "minimal", label: "Minimal" },
      { id: "playful", label: "Playful" },
      { id: "bold", label: "Bold" },
      { id: "technical", label: "Technical" },
    ],
  },
  {
    id: "motion",
    title: "How much motion?",
    kind: QuestionKind.Single,
    options: [
      { id: "subtle", label: "Subtle", hint: "Fades and small springs" },
      { id: "rich", label: "Rich", hint: "Staggers, shared layout, hover effects" },
      { id: "none", label: "None", hint: "Respect reduced motion everywhere" },
    ],
  },
  {
    id: "audience",
    title: "Who is it for?",
    description: "Choose one.",
    kind: QuestionKind.Single,
    options: [
      { id: "me", label: "Just me", hint: "A personal project" },
      { id: "team", label: "My team", hint: "Internal tool" },
      { id: "public", label: "The public", hint: "Anyone on the web" },
    ],
  },
]

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -32 }),
}

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: SPRING },
}

function OptionRow({ option, kind, selected, onSelect, ringId }: {
  option: QuestionOption
  kind: QuestionKind
  selected: boolean
  onSelect: () => void
  ringId: string
}) {
  const isMultiple = kind === QuestionKind.Multiple
  return (
    <motion.button
      type="button"
      variants={itemVariants}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      role={isMultiple ? "checkbox" : "radio"}
      aria-checked={selected}
      className={cn(
        "relative flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors",
        selected ? "border-transparent" : "hover:bg-muted/60"
      )}
    >
      {selected && <motion.span layoutId={ringId} transition={SPRING} className="absolute inset-0 rounded-xl bg-primary/10" />}
      <span
        className={cn(
          "relative flex size-5 shrink-0 items-center justify-center border transition-colors",
          isMultiple ? "rounded-md" : "rounded-full",
          selected ? "border-primary" : "border-input",
          selected && isMultiple && "bg-primary text-primary-foreground"
        )}
      >
        <AnimatePresence>
          {selected && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 600, damping: 20 }}
              className={cn("flex", !isMultiple && "size-2.5 rounded-full bg-primary")}
            >
              {isMultiple && <CheckIcon className="size-3" />}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block text-sm font-medium">{option.label}</span>
        {option.hint && <span className="block text-xs text-muted-foreground">{option.hint}</span>}
      </span>
    </motion.button>
  )
}

type AIQuestionnaireOwnProps = {
  /** The questions to ask, one per step. */
  questions?: Question[]
  /** Fires when the answers are submitted from the summary step. */
  onComplete?: (answers: Answers) => void
  /** Controlled answers, keyed by question id. */
  value?: Answers
  /** Initial answers when uncontrolled. */
  defaultValue?: Answers
  /** Called with the next value when it changes. */
  onValueChange?: (answers: Answers) => void
  /** Controlled step index; one past the last question is the summary. */
  step?: number
  /** Initial step when uncontrolled. */
  defaultStep?: number
  /** Called with the next step index. */
  onStepChange?: (step: number) => void
}

export type AIQuestionnaireProps = AIQuestionnaireOwnProps &
  Omit<React.ComponentProps<"div">, keyof AIQuestionnaireOwnProps | "onSubmit">

function AIQuestionnaire({
  className,
  questions = DEFAULT_QUESTIONS,
  onComplete,
  value,
  defaultValue,
  onValueChange,
  step: stepProp,
  defaultStep = 0,
  onStepChange,
  ...props
}: AIQuestionnaireProps) {
  const ringId = React.useId()
  const [step, setStep] = useControllableState({ value: stepProp, defaultValue: defaultStep, onChange: onStepChange })
  const [direction, setDirection] = React.useState(1)
  const [answers, setAnswers] = useControllableState<Answers>({ value, defaultValue: defaultValue ?? {}, onChange: onValueChange })
  const [submitted, setSubmitted] = React.useState(false)

  const total = questions.length
  const isSummary = step >= total
  const question = questions[step]
  const selected = question ? (answers[question.id] ?? []) : []

  function goTo(next: number) {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  function toggle(q: Question, optionId: string) {
    setAnswers((prev) => {
      const current = prev[q.id] ?? []
      if (q.kind === QuestionKind.Single) return { ...prev, [q.id]: [optionId] }
      return { ...prev, [q.id]: current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId] }
    })
  }

  function submit() {
    setSubmitted(true)
    onComplete?.(answers)
  }

  function restart() {
    setAnswers({})
    setSubmitted(false)
    setDirection(-1)
    setStep(0)
  }

  const labelFor = (q: Question, id: string) => q.options.find((o) => o.id === id)?.label ?? id

  return (
    <div data-slot="ai-questionnaire" className={cn("w-full max-w-md overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-muted">
          <SparklesIcon className="size-3.5" />
        </span>
        <div className="flex-1">
          <p className="text-sm font-medium">{isSummary ? "Review your answers" : "A few quick questions"}</p>
          <p className="text-xs text-muted-foreground tabular-nums">{isSummary ? `${total} of ${total} answered` : `Step ${step + 1} of ${total}`}</p>
        </div>
      </div>

      <div className="flex gap-1.5 px-4 pt-4" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(step, total)}>
        {questions.map((q, i) => (
          <span key={q.id} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <motion.span
              initial={false}
              animate={{ scaleX: i <= step ? 1 : 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ originX: 0 }}
              className="block size-full rounded-full bg-primary"
            />
          </span>
        ))}
      </div>

      <div className="relative overflow-hidden px-4 py-5">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div key={isSummary ? "summary" : question?.id} custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }}>
            {isSummary ? (
              <div className="space-y-2">
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={SPRING} className="flex flex-col items-center gap-2 py-6 text-center">
                    <span className="flex size-10 items-center justify-center rounded-full bg-status-good/10 text-status-good">
                      <CheckIcon className="size-5" />
                    </span>
                    <p className="text-sm font-medium">Thanks — got it.</p>
                    <button type="button" onClick={restart} className="text-xs text-muted-foreground underline-offset-4 hover:underline">
                      Start over
                    </button>
                  </motion.div>
                ) : (
                  <motion.ul variants={listVariants} initial="hidden" animate="visible" className="space-y-2">
                    {questions.map((q, i) => (
                      <motion.li key={q.id} variants={itemVariants} className="flex items-start gap-3 rounded-xl border px-3.5 py-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-muted-foreground">{q.title}</p>
                          <p className="text-sm font-medium">{(answers[q.id] ?? []).map((id) => labelFor(q, id)).join(", ") || "Skipped"}</p>
                        </div>
                        <button type="button" onClick={() => goTo(i)} aria-label={`Edit ${q.title}`} className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:scale-[0.96]">
                          <PencilIcon className="size-3.5" />
                        </button>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </div>
            ) : (
              question && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold">{question.title}</h3>
                    {question.description && <p className="mt-0.5 text-sm text-muted-foreground">{question.description}</p>}
                  </div>
                  <motion.div variants={listVariants} initial="hidden" animate="visible" role={question.kind === QuestionKind.Multiple ? "group" : "radiogroup"} className="space-y-2">
                    {question.options.map((option) => (
                      <OptionRow key={option.id} option={option} kind={question.kind} selected={selected.includes(option.id)} onSelect={() => toggle(question, option.id)} ringId={`${ringId}-${question.id}`} />
                    ))}
                  </motion.div>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {!submitted && (
        <div className="flex items-center justify-between border-t px-4 py-3">
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground enabled:active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeftIcon className="size-3.5" />
            Back
          </button>
          <div className="flex items-center gap-2">
            {!isSummary && (
              <button type="button" onClick={() => goTo(step + 1)} className="rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground active:scale-[0.96]">
                Skip
              </button>
            )}
            <motion.button
              type="button"
              onClick={isSummary ? submit : () => goTo(step + 1)}
              disabled={!isSummary && selected.length === 0}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-opacity disabled:pointer-events-none disabled:opacity-40"
            >
              {isSummary ? "Submit" : step === total - 1 ? "Review" : "Next"}
              <ArrowRightIcon className="size-3.5" />
            </motion.button>
          </div>
        </div>
      )}
    </div>
  )
}

export { AIQuestionnaire }
