import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeftIcon, CheckIcon, LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Textarea } from "@/components/ditherui/motion-textarea"

const Step = { Rate: "rate", Details: "details", Sending: "sending", Done: "done" } as const
type Step = (typeof Step)[keyof typeof Step]

const SEND_MS = 900
const MESSAGE_MAX = 280

const MOODS = [
  { label: "Terrible", emoji: "😡" },
  { label: "Not great", emoji: "🙁" },
  { label: "Okay", emoji: "😐" },
  { label: "Good", emoji: "🙂" },
  { label: "Loved it", emoji: "😍" },
]

const TOPICS = ["Bug", "Idea", "Design", "Other"] as const

export type FeedbackValue = { rating: number; topic: string; message: string }

export type FeedbackCardProps = {
  title?: string
  onSubmit?: (value: FeedbackValue) => void
  className?: string
}

/** A three-step feedback card: pick a mood, add a topic and a note, then a confirmation. The mood and topic pickers share a sliding highlight, steps crossfade, and Send spins before it flips to Done. */
function FeedbackCard({ title = "How is it going?", onSubmit, className }: FeedbackCardProps) {
  const [step, setStep] = React.useState<Step>(Step.Rate)
  const [rating, setRating] = React.useState<number | null>(null)
  const [topic, setTopic] = React.useState<string>(TOPICS[0])
  const [message, setMessage] = React.useState("")

  React.useEffect(() => {
    if (step !== Step.Sending) return
    const timer = window.setTimeout(() => {
      setStep(Step.Done)
      if (rating !== null) onSubmit?.({ rating: rating + 1, topic, message })
    }, SEND_MS)
    return () => window.clearTimeout(timer)
  }, [step, rating, topic, message, onSubmit])

  function handleRate(index: number) {
    setRating(index)
    setStep(Step.Details)
  }

  function handleReset() {
    setRating(null)
    setMessage("")
    setTopic(TOPICS[0])
    setStep(Step.Rate)
  }

  const mood = rating === null ? null : MOODS[rating]

  return (
    <div data-slot="feedback-card" className={cn("w-full max-w-sm", className)}>
      <div className="overflow-hidden rounded-2xl border bg-card">
        <AnimatePresence mode="wait" initial={false}>
          {step === Step.Rate && (
            <motion.div
              key="rate"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-5 p-5"
            >
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Pick the face that fits. It takes ten seconds.</p>
              </div>
              <div className="flex justify-between gap-1">
                {MOODS.map(({ label, emoji }, i) => (
                  <motion.button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() => handleRate(i)}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 500, damping: 26 }}
                    className={cn("flex size-11 items-center justify-center rounded-xl border bg-background shadow-sm text-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50")}
                  >
                    <span aria-hidden>{emoji}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {(step === Step.Details || step === Step.Sending) && mood && (
            <motion.form
              key="details"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onSubmit={(event) => {
                event.preventDefault()
                setStep(Step.Sending)
              }}
              className="space-y-4 p-5"
            >
              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  aria-label="Back to mood"
                  disabled={step === Step.Sending}
                  onClick={() => setStep(Step.Rate)}
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  className="-ml-1 flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeftIcon className="size-4" />
                </motion.button>
                <h3 className="flex-1 font-medium">Tell us more</h3>
                <span className="flex items-center gap-1.5 rounded-full border bg-muted/50 py-1 pr-3 pl-2 text-xs font-medium">
                  <span aria-hidden>{mood.emoji}</span>
                  {mood.label}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">What is it about?</p>
                <div className="grid grid-cols-4 rounded-xl bg-muted p-1">
                  {TOPICS.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setTopic(name)}
                      className="relative flex h-7 items-center justify-center rounded-lg text-xs font-medium"
                    >
                      {topic === name && (
                        <motion.span layoutId="feedback-card-topic" transition={{ type: "spring", stiffness: 400, damping: 30 }} className="absolute inset-0 rounded-lg border bg-background shadow-sm" />
                      )}
                      <span className={cn("relative z-10 transition-colors", topic === name ? "text-foreground" : "text-muted-foreground")}>{name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <Textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Anything else we should know? (optional)"
                  maxLength={MESSAGE_MAX}
                  rows={3}
                  className="min-h-24 pb-7"
                />
                <span className="pointer-events-none absolute right-3 bottom-2 text-xs text-muted-foreground tabular-nums">
                  {message.length}/{MESSAGE_MAX}
                </span>
              </div>

              <MotionButton type="submit" disabled={step === Step.Sending} className="w-full">
                {step === Step.Sending ? (
                  <>
                    <LoaderCircleIcon className="animate-spin" /> Sending
                  </>
                ) : (
                  "Send feedback"
                )}
              </MotionButton>
            </motion.form>
          )}

          {step === Step.Done && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="flex flex-col items-center gap-3 p-8 text-center"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 16, delay: 0.1 }}
                className="flex size-12 items-center justify-center rounded-full bg-status-good/15 text-status-good"
              >
                <CheckIcon className="size-6" />
              </motion.span>
              <div>
                <p className="font-medium">Thanks, that helps</p>
                <p className="mt-1 text-sm text-muted-foreground">We read every note.</p>
              </div>
              <button type="button" onClick={handleReset} className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
                Send another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export { FeedbackCard }
