import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { SiGithub, SiGoogle, SiLinear, SiNotion, SiStripe, SiVercel } from "@icons-pack/react-simple-icons"
import { ArrowLeftIcon, CheckIcon, ImageIcon, MailIcon, XIcon } from "lucide-react"

import {
  CenterMorphDialogContent,
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Bezel } from "@/components/bezel"
import { DitherSpotlight } from "@/components/dither-spotlight"
import { DitherWaves } from "@/components/dither-waves"
import { Input } from "@/components/ui/input"

const AuthMode = { SignUp: "signup", LogIn: "login" } as const
export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode]

export type SplitAuthModalProps = {
  mode: AuthMode
  /** What fills the right-hand panel. Pass an <img> or any element; the default is a placeholder. */
  media?: React.ReactNode
  onGoogle?: () => void
  /** Shows a GitHub button when provided. */
  onGithub?: () => void
  /** Set to false to hide the Google button (it is on by default). */
  showGoogle?: boolean
  /** Set to false to hide the email option. */
  showEmail?: boolean
  /** Called with the email and password once the form is submitted. */
  onEmail?: (email: string, password: string) => void
  /** Passwordless email: when set, the email step asks for the address only and calls this. Resolve with an error message to show it, or null on success. */
  onMagicLink?: (email: string) => Promise<string | null>
  onForgotPassword?: () => void
  /** Controlled open state. When set, the modal has no trigger button, so a route can open it on load. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Overrides any of the sample copy. */
  copy?: Partial<AuthCopy>
  /** Replaces the integrations strip at the bottom of the left panel. */
  footer?: React.ReactNode
  /** Shows a "switch to the other modal" line at the bottom; wire it to close this one and open the other. */
  onSwitch?: () => void
}

export type SplitSignupModalProps = Omit<SplitAuthModalProps, "mode" | "onForgotPassword">
export type SplitLoginModalProps = Omit<SplitAuthModalProps, "mode">

export type AuthCopy = {
  trigger: string
  badge: string
  title: React.ReactNode
  description: string
  submit: string
  success: (email: string) => string
  minPassword: number
  passwordPlaceholder: string
  passwordAutoComplete: string
  switchPrompt: string
  switchAction: string
}

// Sample copy is for Relay, a fictional API monitor.
const COPY: Record<AuthMode, AuthCopy> = {
  [AuthMode.SignUp]: {
    trigger: "Open sign-up modal",
    badge: "Free for 14 days",
    title: (
      <>
        Know when your API breaks, <span className="text-muted-foreground">before they do.</span>
      </>
    ),
    description: "Relay watches your endpoints from six regions and pings you the moment something slows down.",
    submit: "Create account",
    success: (email) => `Account created for ${email}`,
    minPassword: 8,
    passwordPlaceholder: "Password (8+ characters)",
    passwordAutoComplete: "new-password",
    switchPrompt: "Already have an account?",
    switchAction: "Log in",
  },
  [AuthMode.LogIn]: {
    trigger: "Open login modal",
    badge: "Welcome back",
    title: (
      <>
        Your monitors kept watching, <span className="text-muted-foreground">here is what happened.</span>
      </>
    ),
    description: "Log in to see overnight incidents, response times by region, and everything that needs a look.",
    submit: "Log in",
    success: (email) => `Signed in as ${email}`,
    minPassword: 1,
    passwordPlaceholder: "Password",
    passwordAutoComplete: "current-password",
    switchPrompt: "New to Relay?",
    switchAction: "Create an account",
  },
}

const Step = { Choose: "choose", Email: "email", Sent: "sent" } as const
type Step = (typeof Step)[keyof typeof Step]

const CLOSE_AFTER_SENT_MS = 1400
const EMAIL_RE = /^\S+@\S+\.\S+$/
const COLLAPSE = { duration: 0.3, ease: [0.4, 0, 0.2, 1] } as const
const Spring = { type: "spring", stiffness: 400, damping: 30 } as const

const INTEGRATIONS = [
  { name: "GitHub", logo: <SiGithub /> },
  { name: "Notion", logo: <SiNotion /> },
  { name: "Linear", logo: <SiLinear /> },
  { name: "Vercel", logo: <SiVercel /> },
  { name: "Stripe", logo: <SiStripe /> },
] as const

// Switching between sign-up and log-in always brings the new panel in from the left while the old one leaves to the right.
const SLIDE = { duration: 1.2, ease: [0.65, 0, 0.35, 1] } as const
const slideVariants = {
  enter: { x: "-100%" },
  center: { x: 0 },
  exit: { x: "100%" },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: Spring },
}

/** Grows its children open from zero height, so a block appearing pushes the ones below down smoothly instead of snapping. */
function Reveal({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      transition={{ ...COLLAPSE, delay }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  )
}

function MediaPlaceholder() {
  return (
    <div className="flex size-full min-h-64 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed bg-muted/40 p-6 text-center text-muted-foreground">
      <ImageIcon className="size-8" />
      <p className="text-sm font-medium text-foreground">Your image goes here</p>
      <p className="text-xs">Pass an element to the media prop</p>
    </div>
  )
}

type SplitAuthContentProps = SplitAuthModalProps & {
  /** Called a moment after a successful submit, so the dialog can close itself. */
  onSent?: () => void
  /** True once the visitor has switched modes: the panel is already sliding in, so skip the staggered entrance. */
  skipEntrance?: boolean
}

/** The split layout itself: the pitch, social and email sign-in on the left, an image slot on the right. */
function SplitAuthContent({
  mode,
  media,
  onGoogle,
  onGithub,
  showGoogle = true,
  showEmail = true,
  onEmail,
  onMagicLink,
  onForgotPassword,
  onSwitch,
  copy: copyOverrides,
  footer,
  onSent,
  skipEntrance = false,
}: SplitAuthContentProps) {
  const copy = { ...COPY[mode], ...copyOverrides }
  const passwordless = Boolean(onMagicLink)
  const hasSocial = showGoogle || Boolean(onGithub)
  const [step, setStep] = React.useState<Step>(hasSocial || !showEmail ? Step.Choose : Step.Email)
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [sending, setSending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const closeTimer = React.useRef<number | undefined>(undefined)
  const valid = EMAIL_RE.test(email) && (passwordless || password.length >= copy.minPassword)
  const titleClass = "text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"
  const descriptionClass = "text-sm sm:text-base"

  React.useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!valid || sending) return
    if (onMagicLink) {
      setSending(true)
      setError(null)
      const failure = await onMagicLink(email)
      setSending(false)
      if (failure) {
        setError(failure)
        return
      }
    } else {
      onEmail?.(email, password)
    }
    setStep(Step.Sent)
    // A magic link needs the visitor to go read their email, so its confirmation stays up.
    if (onSent && !passwordless) closeTimer.current = window.setTimeout(onSent, CLOSE_AFTER_SENT_MS)
  }

  return (
    <div className="grid sm:min-h-[38rem] sm:grid-cols-[1.15fr_1fr]">
      <motion.div
        initial={skipEntrance ? false : "hidden"}
        animate="visible"
        transition={{ staggerChildren: 0.07, delayChildren: 0.2 }}
        className="relative isolate flex flex-col gap-6 p-6 sm:p-10"
      >
        {/* Dither behind the copy: dots drifting up from the bottom, and a spotlight with a fading tail under the pointer. */}
        <DitherWaves className="-z-10 text-chart-1 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_70%)]" />
        <DitherSpotlight className="-z-10 text-chart-1 opacity-60" />
        <motion.span variants={itemVariants} className="w-fit rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground">
          {copy.badge}
        </motion.span>

        <motion.div variants={itemVariants} className="grid gap-2">
          <DialogTitle className={titleClass}>{copy.title}</DialogTitle>
          <DialogDescription className={descriptionClass}>{copy.description}</DialogDescription>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-auto">
          {/* The social buttons collapse to nothing, so the email field below slides up into their place. */}
          <AnimatePresence initial={false}>
            {step === Step.Choose && hasSocial && (
              <motion.div
                key="social"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={COLLAPSE}
                className="overflow-hidden"
              >
                <div className="space-y-2.5 pb-2.5">
                  {showGoogle && (
                    <MotionButton ripple className="cursor-pointer disabled:cursor-not-allowed h-11 w-full gap-2.5 text-sm" onClick={onGoogle}>
                      <SiGoogle className="size-4" />
                      Continue with Google
                    </MotionButton>
                  )}
                  {onGithub && (
                    <MotionButton variant="outline" ripple className="cursor-pointer disabled:cursor-not-allowed h-11 w-full gap-2.5 text-sm" onClick={onGithub}>
                      <SiGithub className="size-4" />
                      Continue with GitHub
                    </MotionButton>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="popLayout" initial={false}>
            {step === Step.Choose && showEmail && (
              <motion.div key="choose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                <MotionButton variant="outline" className="cursor-pointer disabled:cursor-not-allowed h-11 w-full gap-2 text-sm" onClick={() => setStep(Step.Email)}>
                  <MailIcon className="size-4" />
                  {passwordless ? "Continue with email link" : "Continue with email"}
                </MotionButton>
              </motion.div>
            )}
            {step === Step.Email && (
              <motion.form
                key="email"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Input
                  type="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address"
                  autoComplete="email"
                  className="h-11"
                />
                {!passwordless && (
                  <Reveal delay={0.12}>
                    <div className="-mx-1 px-1 pt-2.5 pb-1">
                      <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={copy.passwordPlaceholder}
                        aria-label="Password"
                        autoComplete={copy.passwordAutoComplete}
                        className="h-11"
                      />
                      {mode === AuthMode.LogIn && (
                        <button
                          type="button"
                          onClick={onForgotPassword}
                          className="mt-2 ml-auto block cursor-pointer text-xs text-muted-foreground outline-none transition-colors hover:text-foreground"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                  </Reveal>
                )}
                <Reveal delay={passwordless ? 0.12 : 0.2}>
                  <div className="pt-2.5">
                    <MotionButton type="submit" ripple disabled={!valid || sending} className="cursor-pointer disabled:cursor-not-allowed h-11 w-full text-sm">
                      {sending ? "Sending..." : copy.submit}
                    </MotionButton>
                    {error && (
                      <p role="alert" className="pt-2 text-sm text-destructive">
                        {error}
                      </p>
                    )}
                  </div>
                </Reveal>
                {hasSocial && (
                  <Reveal delay={passwordless ? 0.2 : 0.28}>
                    <button
                      type="button"
                      onClick={() => {
                        setStep(Step.Choose)
                        setPassword("")
                        setError(null)
                      }}
                      className="mt-3 flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground outline-none transition-colors hover:text-foreground"
                    >
                      <ArrowLeftIcon className="size-3.5" />
                      Use another method
                    </button>
                  </Reveal>
                )}
              </motion.form>
            )}
            {step === Step.Sent && (
              <motion.p
                key="sent"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={Spring}
                className="flex items-center gap-3 rounded-lg border border-status-good/40 bg-card p-3.5 text-left text-sm font-medium text-balance break-words text-foreground shadow-sm"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-status-good text-background">
                  <CheckIcon className="size-4" strokeWidth={3} />
                </span>
                <span className="min-w-0">{copy.success(email)}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div variants={itemVariants} className="grid gap-2.5">
          {footer ?? (
            <>
              <p className="text-xs text-muted-foreground">Works with the tools you already use</p>
              <ul className="flex items-center justify-between gap-3 text-muted-foreground [&_svg]:size-5">
                {INTEGRATIONS.map((tool) => (
                  <li key={tool.name} aria-label={tool.name} className="transition-colors hover:text-foreground">
                    {tool.logo}
                  </li>
                ))}
              </ul>
            </>
          )}
          {onSwitch && (
            <p className="pt-2 text-sm text-muted-foreground">
              {copy.switchPrompt}{" "}
              <button type="button" onClick={onSwitch} className="cursor-pointer font-medium text-foreground underline-offset-4 outline-none hover:underline">
                {copy.switchAction}
              </button>
            </p>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        initial={skipEntrance ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1, transition: { delay: 0.25, duration: 0.4 } }}
        className="hidden p-4 sm:block"
      >
        {media ?? <MediaPlaceholder />}
      </motion.div>
    </div>
  )
}

/** A split auth modal on the center morph, in sign-up or login mode: the pitch, social and email sign-in on the left, an image slot on the right. Choosing email collapses the social buttons so the email field glides up, then reveals password (or just a magic-link submit) ; a confirmation closes the modal. */
function SplitAuthModal({ open, onOpenChange, ...props }: SplitAuthModalProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const controlled = open !== undefined
  const isOpen = open ?? internalOpen
  const copy = { ...COPY[props.mode], ...props.copy }
  // Remember whether the mode ever changed, so the first open plays the full entrance and later slides don't.
  const [shownMode, setShownMode] = React.useState(props.mode)
  const [switched, setSwitched] = React.useState(false)
  if (props.mode !== shownMode) {
    setShownMode(props.mode)
    setSwitched(true)
  }

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      {!controlled && (
        <DialogTrigger asChild>
          <MotionButton variant="outline">{copy.trigger}</MotionButton>
        </DialogTrigger>
      )}
      <CenterMorphDialogContent className="gap-0 rounded-2xl border-0 bg-transparent p-0 shadow-none sm:max-w-5xl" showCloseButton={false}>
        <Bezel>
          <div className="bezel-surface grid overflow-hidden">
            {/* Inside the surface, over the image's corner, with its own backing so it reads on any picture. */}
            <DialogClose className="cursor-pointer absolute top-6 right-6 z-10 flex size-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm outline-none transition-[background-color,transform] hover:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95">
              <XIcon className="size-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
            <AnimatePresence initial={false}>
              <motion.div
                key={props.mode}
                  variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={SLIDE}
                className="col-start-1 row-start-1"
              >
                <SplitAuthContent {...props} skipEntrance={switched} onSent={() => handleOpenChange(false)} />
              </motion.div>
            </AnimatePresence>
          </div>
        </Bezel>
      </CenterMorphDialogContent>
    </Dialog>
  )
}

function SplitSignupModal(props: SplitSignupModalProps) {
  return <SplitAuthModal mode={AuthMode.SignUp} {...props} />
}

function SplitLoginModal(props: SplitLoginModalProps) {
  return <SplitAuthModal mode={AuthMode.LogIn} {...props} />
}

export { SplitAuthModal, SplitSignupModal, SplitLoginModal }
