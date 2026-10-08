import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SiGithub, SiGoogle, SiLinear, SiNotion, SiStripe, SiVercel } from "@icons-pack/react-simple-icons"
import { ArrowLeftIcon, CheckIcon, ImageIcon, MailIcon } from "lucide-react"

import {
  CenterMorphDialogContent,
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/motion-dialog"
import { MotionButton } from "@/components/motion-button"
import { Input } from "@/components/ui/input"

const AuthMode = { SignUp: "signup", LogIn: "login" } as const
export type AuthMode = (typeof AuthMode)[keyof typeof AuthMode]

export type SplitAuthModalProps = {
  mode: AuthMode
  /** What fills the right-hand panel. Pass an <img> or any element; the default is a placeholder. */
  media?: React.ReactNode
  onGoogle?: () => void
  /** Called with the email and password once the form is submitted. */
  onEmail?: (email: string, password: string) => void
  onForgotPassword?: () => void
  /** Shows a "switch to the other modal" line at the bottom; wire it to close this one and open the other. */
  onSwitch?: () => void
}

export type SplitSignupModalProps = Omit<SplitAuthModalProps, "mode" | "onForgotPassword">
export type SplitLoginModalProps = Omit<SplitAuthModalProps, "mode">

type AuthCopy = {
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

/** A split auth modal on the center morph, in sign-up or login mode: the pitch, Google and email on the left, an image slot on the right. Choosing email collapses the Google button so the email field glides up, then reveals password and submit; a confirmation closes the modal. */
function SplitAuthModal({ mode, media, onGoogle, onEmail, onForgotPassword, onSwitch }: SplitAuthModalProps) {
  const copy = COPY[mode]
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState<Step>(Step.Choose)
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const closeTimer = React.useRef<number | undefined>(undefined)
  const valid = EMAIL_RE.test(email) && password.length >= copy.minPassword

  React.useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  function handleOpenChange(next: boolean) {
    if (next) {
      setStep(Step.Choose)
      setEmail("")
      setPassword("")
    }
    setOpen(next)
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!valid) return
    onEmail?.(email, password)
    setStep(Step.Sent)
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_AFTER_SENT_MS)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">{copy.trigger}</MotionButton>
      </DialogTrigger>
      <CenterMorphDialogContent className="gap-0 p-0 sm:max-w-5xl">
        <div className="grid sm:min-h-[38rem] sm:grid-cols-[1.15fr_1fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.07, delayChildren: 0.2 }}
            className="flex flex-col gap-6 p-6 sm:p-10"
          >
            <motion.span
              variants={itemVariants}
              className="w-fit rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {copy.badge}
            </motion.span>

            <motion.div variants={itemVariants} className="grid gap-2">
              <DialogTitle className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
                {copy.title}
              </DialogTitle>
              <DialogDescription className="text-base sm:text-lg">
                {copy.description}
              </DialogDescription>
            </motion.div>

            <motion.div variants={itemVariants}>
              {/* Google collapses to nothing, so the email field below slides up into its place. */}
              <AnimatePresence initial={false}>
                {step === Step.Choose && (
                  <motion.div
                    key="google"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={COLLAPSE}
                    className="overflow-hidden"
                  >
                    <div className="pb-2.5">
                      <MotionButton ripple className="h-11 w-full gap-2.5 text-sm" onClick={onGoogle}>
                        <SiGoogle className="size-4" />
                        Continue with Google
                      </MotionButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="popLayout" initial={false}>
                {step === Step.Choose && (
                  <motion.div key="choose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                    <MotionButton variant="outline" className="h-11 w-full gap-2 text-sm" onClick={() => setStep(Step.Email)}>
                      <MailIcon className="size-4" />
                      Continue with email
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
                            className="mt-2 ml-auto block text-xs text-muted-foreground outline-none transition-colors hover:text-foreground"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>
                    </Reveal>
                    <Reveal delay={0.2}>
                      <div className="pt-1.5">
                        <MotionButton type="submit" ripple disabled={!valid} className="h-11 w-full text-sm">
                          {copy.submit}
                        </MotionButton>
                      </div>
                    </Reveal>
                    <Reveal delay={0.28}>
                      <button
                        type="button"
                        onClick={() => {
                          setStep(Step.Choose)
                          setPassword("")
                        }}
                        className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground outline-none transition-colors hover:text-foreground"
                      >
                        <ArrowLeftIcon className="size-3.5" />
                        Use another method
                      </button>
                    </Reveal>
                  </motion.form>
                )}
                {step === Step.Sent && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={Spring}
                    className="flex h-11 items-center justify-center gap-2 rounded-lg bg-status-good/10 text-sm font-medium text-status-good"
                  >
                    <CheckIcon className="size-4" />
                    {copy.success(email)}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-auto grid gap-2.5 pt-2">
              <p className="text-xs text-muted-foreground">Works with the tools you already use</p>
              <ul className="flex items-center justify-between gap-3 text-muted-foreground [&_svg]:size-5">
                {INTEGRATIONS.map((tool) => (
                  <li key={tool.name} aria-label={tool.name} className="transition-colors hover:text-foreground">
                    {tool.logo}
                  </li>
                ))}
              </ul>
              {onSwitch && (
                <p className="pt-2 text-sm text-muted-foreground">
                  {copy.switchPrompt}{" "}
                  <button type="button" onClick={onSwitch} className="font-medium text-foreground underline-offset-4 outline-none hover:underline">
                    {copy.switchAction}
                  </button>
                </p>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 0.25, duration: 0.4 } }}
            className="hidden p-4 sm:block"
          >
            {media ?? <MediaPlaceholder />}
          </motion.div>
        </div>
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
