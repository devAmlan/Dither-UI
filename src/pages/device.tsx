import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Link, getRouteApi } from "@tanstack/react-router"
import { BotIcon, CheckIcon, LoaderCircleIcon, XIcon } from "lucide-react"

import { authClient } from "@/lib/auth-client"
import { normalizeUserCode, parseDeviceSearch } from "@/lib/device-code"
import { useCurrentUser } from "@/lib/use-current-user"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MotionButton } from "@/components/ditherui/motion-button"

const Step = { Enter: "enter", Review: "review", Approved: "approved", Denied: "denied" } as const
type Step = (typeof Step)[keyof typeof Step]

const Spring = { type: "spring", stiffness: 260, damping: 24 } as const
const InvalidCodeMessage = "That code is invalid or has expired. Ask your agent for a new one."
const FailedMessage = "Something went wrong. Try again."

const route = getRouteApi("/device")

/** The page an agent points the user at: enter or confirm the code, see which client is asking, then approve or deny its sign-in. */
export function DevicePage() {
  const search = route.useSearch()
  const user = useCurrentUser()
  const [code, setCode] = React.useState(search.user_code ?? "")
  const [clientId, setClientId] = React.useState<string | null>(null)
  const [step, setStep] = React.useState<Step>(Step.Enter)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function lookUp(raw: string) {
    const userCode = normalizeUserCode(raw)
    if (!parseDeviceSearch({ user_code: userCode }).user_code) return setError(InvalidCodeMessage)
    setBusy(true)
    setError(null)
    const { data, error: lookupError } = await authClient.device({ query: { user_code: userCode } })
    setBusy(false)
    if (lookupError || !data) return setError(InvalidCodeMessage)
    setCode(userCode)
    setClientId(data.client_id ?? null)
    setStep(Step.Review)
  }

  async function decide(approve: boolean) {
    setBusy(true)
    setError(null)
    const userCode = normalizeUserCode(code)
    const { error: decideError } = approve ? await authClient.device.approve({ userCode }) : await authClient.device.deny({ userCode })
    setBusy(false)
    if (decideError) return setError(decideError.error_description ?? FailedMessage)
    setStep(approve ? Step.Approved : Step.Denied)
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={Spring} className="flex w-full flex-col items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-chart-1 text-black">
              {step === Step.Approved ? <CheckIcon className="size-6" /> : step === Step.Denied ? <XIcon className="size-6" /> : <BotIcon className="size-6" />}
            </span>

            {step === Step.Enter && (
              <form
                className="flex w-full flex-col gap-4"
                onSubmit={(event) => {
                  event.preventDefault()
                  void lookUp(code)
                }}
              >
                <h1 className="text-2xl font-semibold tracking-tight">Connect your coding agent</h1>
                <p className="text-muted-foreground">Enter the code your agent is showing to let it use DitherUI as {user?.email ?? "you"}.</p>
                <div className="space-y-2 text-left">
                  <Label htmlFor="user-code">Code</Label>
                  <Input id="user-code" value={code} onChange={(event) => setCode(event.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false} className="text-center font-mono text-lg tracking-widest" />
                </div>
                <MotionButton type="submit" disabled={busy || code.trim() === ""} className="cursor-pointer">
                  {busy ? <LoaderCircleIcon className="animate-spin" /> : "Continue"}
                </MotionButton>
              </form>
            )}

            {step === Step.Review && (
              <div className="flex w-full flex-col gap-4">
                <h1 className="text-2xl font-semibold tracking-tight">Let this agent sign in?</h1>
                <p className="text-muted-foreground">
                  <span className="font-mono text-foreground">{clientId ?? "An unnamed client"}</span> wants to use DitherUI as {user?.email}. It can install components and read premium source your plan includes. Only continue if you started this from your own agent.
                </p>
                <p className="font-mono text-xl tracking-widest">{code}</p>
                <div className="flex justify-center gap-3">
                  <MotionButton disabled={busy} onClick={() => void decide(true)} className="cursor-pointer">
                    Approve
                  </MotionButton>
                  <Button variant="outline" disabled={busy} onClick={() => void decide(false)} className="cursor-pointer">
                    Deny
                  </Button>
                </div>
              </div>
            )}

            {step === Step.Approved && (
              <>
                <h1 className="text-2xl font-semibold tracking-tight">Agent connected</h1>
                <p className="text-muted-foreground">You can close this tab. Your agent will pick up the sign-in on its next check.</p>
              </>
            )}

            {step === Step.Denied && (
              <>
                <h1 className="text-2xl font-semibold tracking-tight">Request denied</h1>
                <p className="text-muted-foreground">Nothing was shared with that agent.</p>
              </>
            )}

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            {(step === Step.Approved || step === Step.Denied) && (
              <Button asChild variant="outline" className="cursor-pointer">
                <Link to="/docs/ai-agents">Back to the agent docs</Link>
              </Button>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
