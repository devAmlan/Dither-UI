import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { AnalyticsEvent, trackEvent } from "@/lib/posthog"

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false)

  return (
    <button
      aria-label="Copy code"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        trackEvent(AnalyticsEvent.CodeCopied, { path: window.location.pathname })
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
      className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-background/60 hover:text-foreground"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "check" : "copy"}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.15 }}
          className="inline-flex"
        >
          {copied ? <CheckIcon className="size-3.5 text-status-good" /> : <CopyIcon className="size-3.5" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
