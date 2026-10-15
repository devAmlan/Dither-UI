import * as React from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, Loader2Icon, ScanSearchIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bezel } from "@/components/bezel"
import { SiteHeader } from "@/components/site-header"
import { MoreTools } from "@/components/tool-shell"
import { ToolSpring } from "@/lib/tool-utils"
import {
  getSlopTier,
  SlopCheckErrorSchema,
  SlopCheckResponseSchema,
  SlopFixes,
  SlopSeverity,
  SlopTier,
  SlopTierLabels,
  type SlopCheckResponse,
} from "@/lib/slop-check"

const ApiPath = "/api/slop-check"
const GenericError = "Something went wrong. Try again."
const NetworkError = "Couldn't reach the checker. Check your connection and try again."

const Status = { Idle: "idle", Loading: "loading", Done: "done", Failed: "failed" } as const
type Status = (typeof Status)[keyof typeof Status]

type CheckState =
  | { status: typeof Status.Idle }
  | { status: typeof Status.Loading }
  | { status: typeof Status.Failed; message: string }
  | { status: typeof Status.Done; result: SlopCheckResponse }

const SeverityDot: Record<SlopSeverity, string> = {
  [SlopSeverity.Low]: "bg-muted-foreground",
  [SlopSeverity.Medium]: "bg-chart-4",
  [SlopSeverity.High]: "bg-destructive",
}

const TierBar: Record<SlopTier, string> = {
  [SlopTier.Clean]: "bg-chart-1",
  [SlopTier.Mixed]: "bg-chart-4",
  [SlopTier.Sloppy]: "bg-destructive",
}

const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const staggerItem = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: ToolSpring } }

async function requestCheck(url: string): Promise<CheckState> {
  try {
    const res = await fetch(ApiPath, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url }) })
    const body: unknown = await res.json().catch(() => null)
    const result = SlopCheckResponseSchema.safeParse(body)
    if (res.ok && result.success) return { status: Status.Done, result: result.data }
    const error = SlopCheckErrorSchema.safeParse(body)
    return { status: Status.Failed, message: error.success ? error.data.error : GenericError }
  } catch {
    return { status: Status.Failed, message: NetworkError }
  }
}

function ScoreCard({ result }: { result: SlopCheckResponse }) {
  const tier = getSlopTier(result.score)
  return (
    <Bezel className="space-y-4 p-6">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{result.host}</p>
          <p className="text-xl font-semibold tracking-tight">{SlopTierLabels[tier]}</p>
        </div>
        <p className="text-5xl font-semibold tabular-nums">
          {result.score}
          <span className="text-lg text-muted-foreground">/100</span>
        </p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className={cn("h-full rounded-full", TierBar[tier])}
          initial={{ width: 0 }}
          animate={{ width: `${result.score}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
      <p className="text-sm text-muted-foreground">{result.summary}</p>
    </Bezel>
  )
}

function TellList({ result }: { result: SlopCheckResponse }) {
  if (result.tells.length === 0) {
    return <p className="text-sm text-muted-foreground">No clear AI-slop tells found in what we could read from this page.</p>
  }
  return (
    <motion.ul variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
      {result.tells.map((tell) => {
        const fix = SlopFixes[tell.id]
        return (
          <motion.li key={tell.id} variants={staggerItem}>
            <Bezel className="space-y-2 p-4">
              <div className="flex items-center gap-2">
                <span aria-hidden className={cn("size-2 rounded-full", SeverityDot[tell.severity])} />
                <h3 className="font-medium">{fix.title}</h3>
                <span className="text-xs text-muted-foreground capitalize">{tell.severity}</span>
              </div>
              <p className="text-sm text-muted-foreground">{tell.evidence}</p>
              <Link to={fix.to} className="group inline-flex items-center gap-1 text-sm font-medium text-chart-1 hover:underline">
                Fix it with {fix.label}
                <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Bezel>
          </motion.li>
        )
      })}
    </motion.ul>
  )
}

export function SlopCheckPage() {
  const [url, setUrl] = React.useState("")
  const [state, setState] = React.useState<CheckState>({ status: Status.Idle })
  const loading = state.status === Status.Loading

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!url.trim() || loading) return
    setState({ status: Status.Loading })
    setState(await requestCheck(url))
  }

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl space-y-8 px-4 py-6">
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="space-y-2">
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">How much AI slop is your site?</h1>
            <p className="text-muted-foreground">
              Paste a website address. We read the page and score it from 0 to 100 on the tells that make a site look AI-generated. No sign-up.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="yourwebsite.com"
              inputMode="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              maxLength={300}
              aria-label="Website address"
            />
            <motion.div whileTap={{ scale: 0.96 }} transition={ToolSpring}>
              <Button type="submit" disabled={loading || !url.trim()} className="bg-chart-1 font-medium text-background hover:bg-chart-1/90">
                {loading ? <Loader2Icon className="animate-spin" /> : <ScanSearchIcon />}
                {loading ? "Checking" : "Check"}
              </Button>
            </motion.div>
          </form>

          <AnimatePresence mode="wait" initial={false}>
            {state.status === Status.Failed && (
              <motion.p
                key="error"
                role="alert"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="text-sm text-destructive"
              >
                {state.message}
              </motion.p>
            )}
            {state.status === Status.Done && (
              <motion.div
                key={state.result.host}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-4"
              >
                <ScoreCard result={state.result} />
                <TellList result={state.result} />
                <Button asChild className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90">
                  <Link to="/docs/components">
                    Improve it with DitherUI <ArrowRightIcon />
                  </Link>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-xs text-muted-foreground">
            The page text and styling facts are sent to OpenAI to produce the score. Nothing is stored. It reads markup, not a screenshot, so treat the score as a guide.
          </p>
        </div>
        <MoreTools current="/tools/slop-check" />
      </main>
    </div>
  )
}
