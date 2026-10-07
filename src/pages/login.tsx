import * as React from "react"
import { motion } from "framer-motion"
import { getRouteApi } from "@tanstack/react-router"
import { MailCheckIcon } from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { MotionButton } from "@/components/motion-button"
import { Input } from "@/components/ui/input"
import { SiteHeader } from "@/components/site-header"

type SocialProvider = "github" | "google"
export type LoginProviders = { github: boolean; google: boolean; email: boolean }

const SOCIAL_LABELS: Record<SocialProvider, string> = { github: "GitHub", google: "Google" }
const SOCIAL_PROVIDERS = Object.keys(SOCIAL_LABELS) as SocialProvider[]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 26 } },
} as const

function EmailLinkForm() {
  const [email, setEmail] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent">("idle")
  const [error, setError] = React.useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus("sending")
    setError(null)
    const { error: failure } = await authClient.signIn.magicLink({ email, callbackURL: "/" })
    if (failure) {
      setError(failure.message ?? "Could not send the link. Try again.")
      setStatus("idle")
      return
    }
    setStatus("sent")
  }

  if (status === "sent") {
    return (
      <motion.p
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-2 rounded-lg border bg-muted/40 p-3 text-sm"
      >
        <MailCheckIcon className="size-4 text-chart-1" />
        Check {email} for your sign-in link.
      </motion.p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" aria-label="Email" />
      <MotionButton type="submit" ripple className="h-9 w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Email me a link"}
      </MotionButton>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </form>
  )
}

/** Sign-in options: whichever of GitHub, Google and an emailed magic link the server has credentials for. */
function LoginPage({ providers }: { providers: LoginProviders }) {
  const social = SOCIAL_PROVIDERS.filter((provider) => providers[provider])
  const nothingConfigured = social.length === 0 && !providers.email

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-sm px-4 pt-12 pb-20">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-5">
          <motion.div variants={item} className="space-y-1 text-center">
            <h1 className="text-2xl font-semibold">Sign in to DitherUI</h1>
            <p className="text-sm text-muted-foreground">Sign in to unlock what you&apos;ve bought.</p>
          </motion.div>

          {social.map((provider) => (
            <motion.div key={provider} variants={item}>
              <MotionButton
                variant="outline"
                ripple
                className="h-10 w-full"
                onClick={() => authClient.signIn.social({ provider, callbackURL: "/" })}
              >
                Continue with {SOCIAL_LABELS[provider]}
              </MotionButton>
            </motion.div>
          ))}

          {social.length > 0 && providers.email && (
            <motion.p variants={item} className="text-center text-xs text-muted-foreground">or</motion.p>
          )}

          {providers.email && <motion.div variants={item}><EmailLinkForm /></motion.div>}

          {nothingConfigured && (
            <motion.p variants={item} className="rounded-lg border p-3 text-sm text-muted-foreground">
              No sign-in method is configured yet. Add provider credentials to the server environment.
            </motion.p>
          )}
        </motion.div>
      </main>
    </div>
  )
}

const loginRoute = getRouteApi("/login")

/** The /login route's component: reads the provider flags its loader fetched. */
export function LoginRoute() {
  return <LoginPage providers={loginRoute.useLoaderData()} />
}
