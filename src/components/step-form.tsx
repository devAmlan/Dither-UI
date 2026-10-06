import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeftIcon, BuildingIcon, CheckIcon, GlobeIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyButton } from "@/components/copy-button"
import { MotionButton } from "@/components/motion-button"

const StepId = { Name: "name", Team: "team", Review: "review" } as const
type StepId = (typeof StepId)[keyof typeof StepId]

const STEPS: { id: StepId; label: string }[] = [
  { id: StepId.Name, label: "Name" },
  { id: StepId.Team, label: "Team" },
  { id: StepId.Review, label: "Review" },
]

const TEAM_TYPES = ["Design", "Engineering", "Marketing", "Operations"]
const DOMAIN = "teamly.app"
const DESCRIPTION_LIMIT = 80
const MIN_NAME_LENGTH = 2
const CHECK_MS = 900

const successContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

const successItem = {
  hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring" as const, stiffness: 260, damping: 24 } },
}

const spring = { type: "spring", stiffness: 380, damping: 34 } as const

const swap = {
  initial: { opacity: 0, y: 6, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -6, filter: "blur(6px)" },
  transition: { duration: 0.2 },
}

// "Acme Design Co." -> "acme-design-co"
function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

type FormState = { name: string; slug: string; description: string; teamType: string }

const EMPTY_FORM: FormState = { name: "", slug: "", description: "", teamType: "" }

function Skeleton({ className }: { className: string }) {
  return <span className={cn("block rounded-full bg-foreground/15", className)} />
}

type PreviewPanelProps = { form: FormState; slug: string; nameValid: boolean; step: number; created: boolean }

function PreviewPanel({ form, slug, nameValid, step, created }: PreviewPanelProps) {
  const showTeam = step >= 1
  const letter = (form.name.trim() || "T").charAt(0).toUpperCase()

  return (
    <div className="flex min-h-80 items-center rounded-3xl bg-muted/50 p-5 sm:p-8">
      <div className="w-full space-y-3">
        <div className="flex h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm">
          <GlobeIcon className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate">
            <span className="text-muted-foreground">{DOMAIN}/</span>
            {slug ? <span>{slug}</span> : <span className="text-muted-foreground">yourteam</span>}
          </span>
        </div>

        <motion.div
          animate={{ boxShadow: created ? "0 0 0 2px var(--color-primary)" : "0 0 0 0px var(--color-primary)" }}
          transition={{ duration: 0.4 }}
          className="space-y-4 rounded-2xl border bg-card p-4"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary text-lg font-semibold text-primary-foreground">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={letter} {...swap}>
                  {letter}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <AnimatePresence mode="wait" initial={false}>
                {nameValid ? (
                  <motion.p key="name" {...swap} className="truncate text-sm font-semibold">
                    {form.name.trim()}
                  </motion.p>
                ) : (
                  <motion.div key="name-skeleton" {...swap}>
                    <Skeleton className="h-2.5 w-3/5 bg-foreground/40" />
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence mode="wait" initial={false}>
                {showTeam && form.description ? (
                  <motion.p key="description" {...swap} className="truncate text-xs text-muted-foreground">
                    {form.description}
                  </motion.p>
                ) : (
                  <motion.div key="description-skeleton" {...swap}>
                    <Skeleton className="h-2 w-5/6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex min-h-7 items-center justify-between gap-3">
            <AnimatePresence mode="wait" initial={false}>
              {showTeam && form.teamType ? (
                <motion.span key="team" {...swap} className="rounded-full bg-muted px-2.5 py-1 text-xs">
                  {form.teamType} team
                </motion.span>
              ) : (
                <motion.div key="team-skeleton" {...swap}>
                  <Skeleton className="h-6 w-24 bg-muted" />
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {nameValid && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 480, damping: 26 }}
                  className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"
                >
                  {created ? <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" /> : <CheckIcon className="size-3" />}
                  {created ? "Live" : "Available"}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function StepHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

export type StepFormProps = React.ComponentProps<"div">

function StepForm({ className, ...props }: StepFormProps) {
  const pillId = React.useId()
  const [step, setStep] = React.useState(0)
  const [direction, setDirection] = React.useState(1)
  const [form, setForm] = React.useState<FormState>(EMPTY_FORM)
  const [slugEdited, setSlugEdited] = React.useState(false)
  const [checking, setChecking] = React.useState(false)
  const [created, setCreated] = React.useState(false)

  const slug = slugEdited ? slugify(form.slug) : slugify(form.name)
  const nameValid = form.name.trim().length >= MIN_NAME_LENGTH && slug.length >= MIN_NAME_LENGTH

  function goTo(next: number) {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }

  React.useEffect(() => {
    if (!checking) return
    const timer = setTimeout(() => {
      setChecking(false)
      setDirection(1)
      setStep(1)
    }, CHECK_MS)
    return () => clearTimeout(timer)
  }, [checking])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function restart() {
    setForm(EMPTY_FORM)
    setSlugEdited(false)
    setCreated(false)
    setDirection(-1)
    setStep(0)
  }

  const slide = {
    initial: { opacity: 0, x: direction * 24, filter: "blur(6px)" },
    animate: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: { opacity: 0, x: direction * -24, filter: "blur(6px)" },
    transition: { duration: 0.25 },
  }

  const backButton = (
    <MotionButton type="button" variant="ghost" className="h-11 rounded-full px-4" onClick={() => goTo(step - 1)}>
      <ArrowLeftIcon className="size-4" />
      Back
    </MotionButton>
  )

  return (
    <div data-slot="step-form" className={cn("w-full space-y-8", className)} {...props}>
      <div className="space-y-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">Create a workspace</h1>
        <p className="text-muted-foreground">Free for teams of up to five. You can invite people once it's set up.</p>
      </div>

      <ol className="flex flex-wrap items-center gap-y-2">
        {STEPS.map((item, index) => {
          const isActive = index === step && !created
          const isDone = index < step || created
          return (
            <li key={item.id} className="flex items-center">
              <button
                type="button"
                disabled={!isDone || created}
                onClick={() => goTo(index)}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "relative flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "text-primary-foreground" : "text-muted-foreground",
                  isDone && !created && "cursor-pointer hover:text-foreground"
                )}
              >
                {isActive && <motion.span layoutId={`${pillId}-pill`} transition={spring} className="absolute inset-0 rounded-full bg-primary" />}
                <span className="relative flex items-center gap-2">
                  {isDone ? <CheckIcon className="size-4" /> : <span className="tabular-nums">{index + 1}</span>}
                  <span>{item.label}</span>
                </span>
              </button>
              {index < STEPS.length - 1 && (
                <span className="mx-2 h-px w-8 overflow-hidden bg-border sm:w-14">
                  <motion.span
                    initial={false}
                    animate={{ scaleX: index < step ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="block h-full origin-left bg-primary"
                  />
                </span>
              )}
            </li>
          )
        })}
      </ol>

      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="min-h-80">
          <AnimatePresence mode="wait" initial={false}>
            {created ? (
              <motion.div key="done" {...slide}>
                <motion.div variants={successContainer} initial="hidden" animate="visible" className="space-y-5">
                  <motion.div variants={successItem} className="relative flex size-16 items-center justify-center">
                    {[0, 0.25].map((delay) => (
                      <motion.span
                        key={delay}
                        initial={{ scale: 1, opacity: 0.45 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 1.1, delay: 0.2 + delay, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full border-2 border-primary"
                      />
                    ))}
                    <motion.span
                      initial={{ scale: 0.4 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}
                      className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="size-8">
                        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }} />
                      </svg>
                    </motion.span>
                  </motion.div>

                  <motion.div variants={successItem}>
                    <StepHeading title="Your workspace is ready" description={`${form.name.trim()} is live. Share the link and invite your first teammate to get started.`} />
                  </motion.div>

                  <motion.div variants={successItem} className="flex h-11 items-center justify-between gap-2 rounded-full border bg-card pr-2 pl-4 text-sm">
                    <span className="flex min-w-0 items-center gap-2">
                      <GlobeIcon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="truncate">
                        <span className="text-muted-foreground">{DOMAIN}/</span>
                        {slug}
                      </span>
                    </span>
                    <CopyButton text={`https://${DOMAIN}/${slug}`} />
                  </motion.div>

                  <motion.div variants={successItem} className="flex flex-wrap items-center gap-2">
                    <MotionButton type="button" className="h-11 rounded-full px-6">
                      Open workspace
                    </MotionButton>
                    <MotionButton type="button" variant="ghost" className="h-11 rounded-full px-4" onClick={restart}>
                      Create another
                    </MotionButton>
                  </motion.div>
                </motion.div>
              </motion.div>
            ) : step === 0 ? (
              <motion.form
                key={StepId.Name}
                {...slide}
                onSubmit={(event) => {
                  event.preventDefault()
                  if (nameValid) setChecking(true)
                }}
                className="space-y-6"
              >
                <StepHeading title="Name your workspace" description="This is how your team will find you. We'll turn it into an address you can change on the next step." />
                <div className="space-y-2">
                  <Label htmlFor="step-form-name">Workspace name</Label>
                  <div className="relative">
                    <BuildingIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="step-form-name"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      placeholder="Acme Design Co."
                      autoComplete="organization"
                      className="h-12 rounded-full pl-10 text-base"
                    />
                  </div>
                </div>
                <MotionButton type="submit" disabled={!nameValid || checking} className="h-11 rounded-full px-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={checking ? "checking" : "idle"} {...swap}>
                      {checking ? "Checking availability…" : "Continue"}
                    </motion.span>
                  </AnimatePresence>
                </MotionButton>
              </motion.form>
            ) : step === 1 ? (
              <motion.form
                key={StepId.Team}
                {...slide}
                onSubmit={(event) => {
                  event.preventDefault()
                  if (slug.length >= MIN_NAME_LENGTH && form.teamType) goTo(2)
                }}
                className="space-y-6"
              >
                <StepHeading title="Tell us about your team" description="We use this to set up sensible defaults. You can change any of it later." />
                <div className="space-y-2">
                  <Label htmlFor="step-form-slug">Workspace address</Label>
                  <div className="relative flex h-12 items-center rounded-full border border-input pr-11 pl-10 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 dark:bg-input/30">
                    <GlobeIcon className="pointer-events-none absolute left-4 size-4 text-muted-foreground" />
                    <span className="text-base text-muted-foreground select-none md:text-sm">{DOMAIN}/</span>
                    <input
                      id="step-form-slug"
                      value={slug}
                      onChange={(event) => {
                        setSlugEdited(true)
                        update("slug", event.target.value)
                      }}
                      spellCheck={false}
                      autoComplete="off"
                      className="h-full min-w-0 flex-1 bg-transparent text-base outline-none md:text-sm"
                    />
                    <AnimatePresence>
                      {slug.length >= MIN_NAME_LENGTH && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5 }}
                          transition={{ type: "spring", stiffness: 480, damping: 26 }}
                          className="absolute right-3 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
                        >
                          <CheckIcon className="size-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="step-form-description">What does your team do?</Label>
                    <span className="text-xs text-muted-foreground tabular-nums">{form.description.length}/{DESCRIPTION_LIMIT}</span>
                  </div>
                  <Input
                    id="step-form-description"
                    value={form.description}
                    maxLength={DESCRIPTION_LIMIT}
                    onChange={(event) => update("description", event.target.value)}
                    placeholder="Brand and product design for startups"
                    className="h-11 rounded-xl text-base"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Team type</Label>
                  <div className="flex flex-wrap gap-2">
                    {TEAM_TYPES.map((teamType) => {
                      const selected = form.teamType === teamType
                      return (
                        <motion.button
                          key={teamType}
                          type="button"
                          aria-pressed={selected}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => update("teamType", teamType)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                            selected ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {teamType}
                        </motion.button>
                      )
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {backButton}
                  <MotionButton type="submit" disabled={slug.length < MIN_NAME_LENGTH || !form.teamType} className="h-11 rounded-full px-6">
                    Continue
                  </MotionButton>
                </div>
              </motion.form>
            ) : (
              <motion.div key={StepId.Review} {...slide} className="space-y-6">
                <StepHeading title="Ready to launch?" description="Check the details below. Everything stays editable from your settings." />
                <dl className="divide-y rounded-xl border text-sm">
                  {[
                    ["Name", form.name.trim()],
                    ["Address", `${DOMAIN}/${slug}`],
                    ["Team", `${form.teamType} team`],
                    ["About", form.description || "—"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="truncate font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex items-center gap-2">
                  {backButton}
                  <MotionButton type="button" className="h-11 rounded-full px-6" onClick={() => setCreated(true)}>
                    Create workspace
                  </MotionButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <PreviewPanel form={form} slug={slug} nameValid={nameValid} step={created ? STEPS.length : step} created={created} />
      </div>
    </div>
  )
}

export { StepForm }
