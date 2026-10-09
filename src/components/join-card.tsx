import * as React from "react"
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

const EMAIL_RE = /^\S+@\S+\.\S+$/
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
    const digit = value.replace(/\D/g, "").slice(-1)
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

export { JoinCard }
