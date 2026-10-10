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
import { Separator } from "@/components/ui/separator"
import { SignupCard } from "@/components/signup-card"
import { JoinCard } from "@/components/join-card"
import { LogoutDialog } from "@/components/logout-dialog"
import logoutDialogCode from "@/components/logout-dialog.tsx?raw"
import { SplitLoginModal, SplitSignupModal } from "@/components/split-auth-modal"
import splitAuthModalCode from "@/components/split-auth-modal.tsx?raw"

const splitSignupModalUsageCode = `import { SplitSignupModal } from "@/components/split-auth-modal"

export function Example() {
  return (
    <SplitSignupModal
      media={<img src="/signup.jpg" alt="" className="size-full rounded-2xl object-cover" />}
      onGoogle={() => startGoogleSignIn()}
      onEmail={(email, password) => createAccount(email, password)}
    />
  )
}`

const splitLoginModalUsageCode = `import { SplitLoginModal } from "@/components/split-auth-modal"

export function Example() {
  return (
    <SplitLoginModal
      media={<img src="/login.jpg" alt="" className="size-full rounded-2xl object-cover" />}
      onGoogle={() => startGoogleSignIn()}
      onEmail={(email, password) => signIn(email, password)}
      onForgotPassword={() => openPasswordReset()}
    />
  )
}`

const splitLoginModalProps = [
  { name: "media", type: "ReactNode", default: "placeholder" },
  { name: "onGoogle", type: "() => void", default: "—" },
  { name: "showGoogle", type: "boolean", default: "true" },
  { name: "onGithub", type: "() => void", default: "— (button hidden)" },
  { name: "showEmail", type: "boolean", default: "true" },
  { name: "onEmail", type: "(email: string, password: string) => void", default: "—" },
  { name: "onMagicLink", type: "(email: string) => Promise<string | null>", default: "— (passwordless when set)" },
  { name: "onForgotPassword", type: "() => void", default: "—" },
  { name: "copy", type: "Partial<AuthCopy>", default: "—" },
  { name: "footer", type: "ReactNode", default: "integrations strip" },
  { name: "onSwitch", type: "() => void", default: "—" },
]

const splitSignupModalProps = [
  { name: "media", type: "ReactNode", default: "placeholder" },
  { name: "onGoogle", type: "() => void", default: "—" },
  { name: "onEmail", type: "(email: string, password: string) => void", default: "—" },
  { name: "onSwitch", type: "() => void", default: "—" },
]

const signupCardCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, EyeIcon, EyeOffIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Checkbox } from "@/components/ditherui/motion-checkbox"

const EMAIL_RE = /^\\S+@\\S+\\.\\S+$/

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.89c2.28-2.1 3.59-5.2 3.59-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.89-3c-1.08.73-2.46 1.16-4.05 1.16-3.11 0-5.75-2.1-6.69-4.92H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.31 14.33a7.2 7.2 0 0 1 0-4.63V6.61H1.29a12 12 0 0 0 0 10.81l4.02-3.09Z" />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4.02 3.09C6.25 6.88 8.89 4.77 12 4.77Z"
      />
    </svg>
  )
}

function GithubMarkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function getPasswordScore(password: string) {
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return score
}

const STRENGTH_LABEL = ["Weak", "Weak", "Fair", "Good", "Strong"]
const STRENGTH_COLOR = ["bg-destructive", "bg-destructive", "bg-status-warn", "bg-status-warn", "bg-status-good"]

// Only the very first character typed into an empty field gets the pop-in —
// animating every keystroke reads as noisy, not delightful. The real input
// stays transparent for that one moment only; from the second character on
// it's just a normal input.
function AnimatedInput({
  value,
  onChange,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange"> & {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) {
  const isFirstChar = value.length === 1

  return (
    <div className="relative">
      <input
        value={value}
        onChange={onChange}
        className={cn(
          "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
          isFirstChar && "text-transparent caret-foreground",
          className
        )}
        {...props}
      />
      <AnimatePresence>
        {isFirstChar && (
          <motion.span
            key="first-char"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-base text-foreground md:text-sm"
          >
            {value}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

export type SignupCardProps = React.ComponentProps<"div">

function SignupCard({ className, ...props }: SignupCardProps) {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [agreed, setAgreed] = React.useState<boolean | "indeterminate">(false)

  const score = getPasswordScore(password)
  const isValid = name.trim().length > 0 && EMAIL_RE.test(email) && password.length >= 8 && agreed === true

  return (
    <div
      data-slot="signup-card"
      className={cn("w-full max-w-sm rounded-2xl border bg-background p-6 shadow-sm", className)}
      {...props}
    >
      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold tracking-tight">Create an account</h2>
        <p className="text-sm text-muted-foreground">Start building with DitherUI in seconds.</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <MotionButton type="button" variant="outline" whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
          <GoogleIcon className="size-4" />
          Google
        </MotionButton>
        <MotionButton type="button" variant="outline" whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
          <GithubMarkIcon className="size-4" />
          GitHub
        </MotionButton>
      </div>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or continue with email</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form
        className="space-y-4"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid gap-2">
          <Label htmlFor="signup-name">Name</Label>
          <AnimatedInput
            id="signup-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ava Chen"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="signup-email">Email</Label>
          <AnimatedInput
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ava@ditherui.dev"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="signup-password">Password</Label>
          <div className="relative">
            <Input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="pr-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={showPassword ? "hide" : "show"}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="flex"
                >
                  {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {password.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-1.5 pt-1">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                      <motion.span
                        className={cn("block h-full rounded-full", STRENGTH_COLOR[score])}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: i < score ? 1 : 0 }}
                        style={{ transformOrigin: "left" }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    </span>
                  ))}
                </div>
                <p className="pt-1 text-xs text-muted-foreground">{STRENGTH_LABEL[score]} password</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Checkbox id="signup-terms" checked={agreed} onCheckedChange={setAgreed} />
          <label htmlFor="signup-terms" className="text-sm whitespace-nowrap text-muted-foreground">
            I agree to the{" "}
            <a href="#" className="text-foreground underline underline-offset-4">
              Terms
            </a>{" "}
            &{" "}
            <a href="#" className="text-foreground underline underline-offset-4">
              Privacy Policy
            </a>
            .
          </label>
        </div>

        <ActionSwapButton
          mode="pulse"
          idleLabel="Create account"
          activeLabel="Account created!"
          activeIcon={<CheckIcon className="size-4" />}
          resetAfter={1600}
          disabled={!isValid}
          className="w-full"
        />
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <a href="#" className="text-foreground underline underline-offset-4">
          Sign in
        </a>
      </p>
    </div>
  )
}

export { SignupCard }`

const signupCardUsageCode = `import { SignupCard } from "@/components/signup-card"

export function Example() {
  return <SignupCard />
}`

const signupCardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const joinCardCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeftIcon, CheckIcon, MailIcon, SparklesIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { AvatarStack } from "@/components/ditherui/avatar-stack"

const EMAIL_RE = /^\\S+@\\S+\\.\\S+$/
const OTP_LENGTH = 6

const MEMBERS = [
  { name: "Ava Chen" },
  { name: "Marcus Reid" },
  { name: "Priya Nair" },
  { name: "Nora Wilder" },
]

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.89c2.28-2.1 3.59-5.2 3.59-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.89-3c-1.08.73-2.46 1.16-4.05 1.16-3.11 0-5.75-2.1-6.69-4.92H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.31 14.33a7.2 7.2 0 0 1 0-4.63V6.61H1.29a12 12 0 0 0 0 10.81l4.02-3.09Z" />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4.02 3.09C6.25 6.88 8.89 4.77 12 4.77Z"
      />
    </svg>
  )
}

type Step = "email" | "otp"

export type JoinCardProps = {
  workspace?: string
  memberCount?: number
}

function JoinCard({ workspace = "DitherUI", memberCount = 1855 }: JoinCardProps) {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState<Step>("email")
  const [email, setEmail] = React.useState("")
  const [otp, setOtp] = React.useState<string[]>(Array(OTP_LENGTH).fill(""))
  const otpRefs = React.useRef<(HTMLInputElement | null)[]>([])

  const isFirstChar = email.length === 1
  const isEmailValid = EMAIL_RE.test(email)
  const isOtpComplete = otp.every((digit) => digit !== "")

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) {
      setTimeout(() => {
        setStep("email")
        setEmail("")
        setOtp(Array(OTP_LENGTH).fill(""))
      }, 200)
    }
  }

  function handleContinue() {
    setTimeout(() => setStep("otp"), 900)
  }

  function handleOtpChange(index: number, value: string) {
    const digit = value.replace(/\\D/g, "").slice(-1)
    setOtp((prev) => {
      const next = [...prev]
      next[index] = digit
      return next
    })
    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  function handleBack() {
    setStep("email")
    setOtp(Array(OTP_LENGTH).fill(""))
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Join {workspace}</MotionButton>
      </DialogTrigger>
      <DialogContent className="max-w-sm rounded-3xl p-8 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)] text-white/95">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={step}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="flex"
            >
              {step === "email" ? <SparklesIcon className="size-6" /> : <MailIcon className="size-6" />}
            </motion.span>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {step === "email" ? (
            <motion.div
              key="email-step"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="space-y-6"
            >
              <div>
                <DialogTitle className="text-2xl">Join {workspace}</DialogTitle>
                <DialogDescription className="sr-only">
                  Sign in with Google or continue with your email to join {workspace}.
                </DialogDescription>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <AvatarStack items={MEMBERS} max={3} />
                  <span className="text-sm text-muted-foreground">
                    Join {memberCount.toLocaleString()} members
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-left">
                <MotionButton
                  type="button"
                  variant="outline"
                  className="w-full rounded-full"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <GoogleIcon className="size-4" />
                  Continue with Google
                </MotionButton>

                <div className="flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-xs text-muted-foreground">or</span>
                  <span className="h-px flex-1 bg-border" />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={cn(
                      "h-11 w-full rounded-full border border-input bg-transparent px-4 text-left text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                      isFirstChar && "text-transparent caret-foreground"
                    )}
                  />
                  <AnimatePresence>
                    {isFirstChar && (
                      <motion.span
                        key="first-char"
                        initial={{ y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-left text-sm text-foreground"
                      >
                        {email}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <ActionSwapButton
                  mode="pulse"
                  idleLabel="Continue"
                  activeLabel="Sent!"
                  activeIcon={<CheckIcon className="size-4" />}
                  resetAfter={1000}
                  disabled={!isEmailValid}
                  onClick={handleContinue}
                  className="w-full rounded-full"
                />
              </div>

              <p className="text-xs text-muted-foreground">
                By continuing you agree to our{" "}
                <a href="#" className="text-foreground underline underline-offset-4">
                  Privacy notice
                </a>
                .
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="otp-step"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="space-y-6"
            >
              <button
                type="button"
                onClick={handleBack}
                className="absolute top-8 left-8 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Back"
              >
                <ArrowLeftIcon className="size-4" />
              </button>

              <div>
                <DialogTitle className="text-2xl">Enter the code</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-muted-foreground">
                  We sent a 6-digit code to <span className="font-medium text-foreground">{email}</span>
                </DialogDescription>
              </div>

              <div className="flex justify-center gap-2">
                {otp.map((digit, i) => (
                  <motion.input
                    key={i}
                    ref={(el) => {
                      otpRefs.current[i] = el
                    }}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    inputMode="numeric"
                    maxLength={1}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30, delay: i * 0.04 }}
                    className="h-12 w-10 rounded-xl border border-input bg-transparent text-center text-lg font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  />
                ))}
              </div>

              <div className="space-y-3 text-left">
                <ActionSwapButton
                  mode="pulse"
                  idleLabel="Verify"
                  activeLabel="Verified!"
                  activeIcon={<CheckIcon className="size-4" />}
                  resetAfter={1200}
                  disabled={!isOtpComplete}
                  onClick={() => setTimeout(() => setOpen(false), 900)}
                  className="w-full rounded-full"
                />
              </div>

              <p className="text-xs text-muted-foreground">
                Didn&apos;t get a code?{" "}
                <button type="button" className="text-foreground underline underline-offset-4">
                  Resend
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

export { JoinCard }`

const joinCardUsageCode = `import { JoinCard } from "@/components/join-card"

export function Example() {
  return <JoinCard />
}`

const joinCardProps = [
  { name: "workspace", type: "string", default: '"DitherUI"' },
  { name: "memberCount", type: "number", default: "1855" },
]

const logoutDialogUsageCode = `import { LogoutDialog } from "@/components/logout-dialog"

export function Example() {
  return <LogoutDialog email="maya@acme.com" onSignOut={() => authClient.signOut()} />
}`

const logoutDialogProps = [
  { name: "email", type: "string", default: '"maya@acme.com"' },
  { name: "onSignOut", type: "() => void", default: "— (called as the dialog closes)" },
  { name: "trigger", type: "ReactNode", default: "outline Sign out button" },
]

export function AuthBlocksPage() {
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
            <BreadcrumbPage>Auth Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Auth Blocks</h1>
        <p className="text-muted-foreground">
          Sign-in, sign-up, and account flows — login forms, OTP/passcode
          entry, and password reset built on shadcn primitives.
        </p>
      </div>

      <ComponentDocSection
        title="Signup Card"
        description="Social buttons, name/email fields where only the very first character pops up from below — animating every keystroke reads as noisy, not delightful — a live 4-segment password-strength meter, a show/hide toggle that crossfades its icon, and the Checkbox component's grow-in tick for the terms row — Create account stays disabled until name, email, an 8+ character password, and the terms checkbox are all satisfied."
        component="signup-card"
        code={signupCardCode}
        filename="components/signup-card.tsx"
        usageCode={signupCardUsageCode}
        props={signupCardProps}
        renderPreview={() => <SignupCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Join Card"
        description="A two-step passwordless flow, not just a single form — social-proof (the same AvatarStack component, reused for 'N members'), Google as the primary path, and an email step that crossfades into a 6-digit OTP step once you continue. Each OTP box springs in staggered, auto-advances focus as you type, and the header badge swaps icon between steps. A back arrow returns to the email step without losing what you typed."
        component="join-card"
        code={joinCardCode}
        filename="components/join-card.tsx"
        usageCode={joinCardUsageCode}
        props={joinCardProps}
        renderPreview={() => <JoinCard />}
      />

      <Separator />

      <ComponentDocSection
        title="Split Sign-up Modal"
        description="A sign-up modal on the Center Morph Modal with the pitch on the left and an image slot on the right, which is a dashed placeholder until you pass your own element to the media prop (it is hidden on phones). Google is the primary path. Continue with email collapses the Google button so the email field glides up into its place, then password, a Create account button and a back link open out beneath it one after another; submitting confirms the account and closes the modal. A works-with row of integration logos closes the pitch. Sample copy is for Relay, a fictional API monitor, so swap in your own."
        component="split-signup-modal"
        code={splitAuthModalCode}
        filename="components/split-auth-modal.tsx"
        usageCode={splitSignupModalUsageCode}
        props={splitSignupModalProps}
        renderPreview={() => <SplitSignupModal />}
      />

      <Separator />

      <ComponentDocSection
        title="Split Login Modal"
        description="The login twin of the Split Sign-up Modal, built from the same file so the two stay visually identical: the same Center Morph unfold, image slot and email flow. Continue with email collapses the Google button and the email field glides up, then password, Forgot password?, Log in and a back link open out beneath it, and a confirmation closes the modal. Pass onSwitch to either modal to show a link to the other. Sample copy is for Relay, a fictional API monitor."
        component="split-login-modal"
        code={splitAuthModalCode}
        filename="components/split-auth-modal.tsx"
        usageCode={splitLoginModalUsageCode}
        props={splitLoginModalProps}
        renderPreview={() => <SplitLoginModal />}
      />

      <Separator />

      <ComponentDocSection
        title="Logout Dialog"
        description="A sign-out confirmation on the Motion Dialog. A warning badge springs in with a slow pulse ring and an arrow that keeps nudging out, the account email sits under the copy so it is clear which session is ending, and the footer is a full-bleed split by dividers: Stay signed in on the left, Sign out on the right. Sign out spins, flips to a green Signed out confirmation, then the dialog closes by itself and calls onSignOut."
        component="logout-dialog"
        code={logoutDialogCode}
        filename="components/logout-dialog.tsx"
        usageCode={logoutDialogUsageCode}
        props={logoutDialogProps}
        renderPreview={() => <LogoutDialog />}
      />
    </div>
  )
}
