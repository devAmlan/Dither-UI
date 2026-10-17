import { SectionPath } from "@/lib/docs-nav"
import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Link, useRouter } from "@tanstack/react-router"
import { CheckIcon, ClockIcon, LoaderCircleIcon, MailIcon } from "lucide-react"

import { WelcomePath } from "@/lib/dodo-checkout"
import { PlanId } from "@/lib/plan-id"
import { useCurrentUser } from "@/lib/use-current-user"
import { getMyPlan, simulatePayment } from "@/server/session"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { MotionButton } from "@/components/ditherui/motion-button"

const PollIntervalMs = 2000
const MaxPolls = 15

const WelcomeStatus = { SignIn: "sign-in", Activating: "activating", Ready: "ready", Delayed: "delayed" } as const
type WelcomeStatus = (typeof WelcomeStatus)[keyof typeof WelcomeStatus]

const Spring = { type: "spring", stiffness: 260, damping: 24 } as const

const StatusCopy: Record<WelcomeStatus, { title: string; description: string; icon: React.ReactNode; tone: string }> = {
  "sign-in": {
    title: "Payment received. Sign in to unlock it.",
    description: "Sign in with the email address you paid with, by emailed link, Google or GitHub. All-Access is already waiting on that account, and we've emailed you the same instructions.",
    icon: <MailIcon className="size-6" />,
    tone: "bg-chart-1 text-black",
  },
  activating: {
    title: "Activating your All-Access…",
    description: "Payment received. We're waiting for Dodo to confirm it, which usually takes a few seconds.",
    icon: <LoaderCircleIcon className="size-6 animate-spin" />,
    tone: "bg-muted text-muted-foreground",
  },
  ready: {
    title: "You're in. Welcome to All-Access.",
    description: "Every component, block and template is unlocked on your account. Generate an API key to install them from the CLI or MCP.",
    icon: <CheckIcon className="size-6" />,
    tone: "bg-chart-1 text-black",
  },
  delayed: {
    title: "Still confirming your payment",
    description: "It's taking longer than usual. Your payment is safe and the unlock lands as soon as it's confirmed. Check again, or write to us if it doesn't show up.",
    icon: <ClockIcon className="size-6" />,
    tone: "bg-muted text-muted-foreground",
  },
}

/** Where Dodo sends the buyer after checkout. The webhook that grants All-Access can land after the redirect, so this polls the plan until it does. */
export function WelcomePage() {
  const router = useRouter()
  const user = useCurrentUser()
  const owned = user?.plan === PlanId.AllAccess
  const [attempt, setAttempt] = React.useState(0)
  const timedOut = attempt >= MaxPolls
  const status: WelcomeStatus = !user ? WelcomeStatus.SignIn : owned ? WelcomeStatus.Ready : timedOut ? WelcomeStatus.Delayed : WelcomeStatus.Activating

  React.useEffect(() => {
    if (!user || owned || timedOut) return
    const timer = window.setTimeout(async () => {
      if ((await getMyPlan()) === PlanId.AllAccess) await router.invalidate()
      else setAttempt((count) => count + 1)
    }, PollIntervalMs)
    return () => window.clearTimeout(timer)
  }, [user, owned, timedOut, attempt, router])

  const copy = StatusCopy[status]
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={Spring}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={Spring}
              className={`flex size-14 items-center justify-center rounded-full ${copy.tone}`}
            >
              {copy.icon}
            </motion.div>
            <h1 className="text-3xl font-semibold">{copy.title}</h1>
            <p className="text-muted-foreground">{copy.description}</p>
            {status === WelcomeStatus.Ready && (
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link to={SectionPath.Components}>Browse components</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/profile">Get your API key</Link>
                </Button>
              </div>
            )}
            {status === WelcomeStatus.SignIn && (
              <Button asChild className="mt-2">
                <Link to="/login" search={{ redirect: WelcomePath }}>
                  Sign in to unlock
                </Link>
              </Button>
            )}
            {status === WelcomeStatus.Delayed && (
              <MotionButton ripple onClick={() => setAttempt(0)}>
                Check again
              </MotionButton>
            )}
            {import.meta.env.DEV && status !== WelcomeStatus.Ready && (
              <MotionButton ripple variant="outline" onClick={() => void simulatePayment().then(() => setAttempt(0))}>
                Simulate webhook (dev only)
              </MotionButton>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
