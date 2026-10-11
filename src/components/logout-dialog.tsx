import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { CheckIcon, LoaderCircleIcon, LogOutIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ditherui/motion-dialog"

const Phase = { Idle: "idle", SigningOut: "signing-out", Done: "done" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

const SIGN_OUT_MS = 800
const DONE_MS = 900

export type LogoutDialogProps = {
  /** Shown as "Signed in as …" so people know which account they are leaving. */
  email?: string
  /** Called once the confirmation has played, right as the dialog closes. */
  onSignOut?: () => void
  /** Replaces the default trigger button. */
  trigger?: React.ReactNode
  /** Controlled open state. When set, no trigger is rendered: open it from elsewhere, e.g. a menu item. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/** A sign-out confirmation: a warning badge, who is signed in, and a full-bleed footer split by dividers. Sign out spins, flips to a confirmation, then the dialog closes by itself. */
function LogoutDialog({ email = "maya@acme.com", onSignOut, trigger, open: openProp, onOpenChange }: LogoutDialogProps) {
  const reduceMotion = useReducedMotion()
  const [internalOpen, setInternalOpen] = React.useState(false)
  const controlled = openProp !== undefined
  const open = openProp ?? internalOpen
  const setOpen = React.useCallback(
    (next: boolean) => {
      setInternalOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange]
  )
  const [phase, setPhase] = React.useState<Phase>(Phase.Idle)

  React.useEffect(() => {
    if (phase === Phase.Idle) return
    const timer = window.setTimeout(
      () => {
        if (phase === Phase.SigningOut) {
          setPhase(Phase.Done)
          return
        }
        setOpen(false)
        setPhase(Phase.Idle)
        onSignOut?.()
      },
      phase === Phase.SigningOut ? SIGN_OUT_MS : DONE_MS
    )
    return () => window.clearTimeout(timer)
  }, [phase, onSignOut, setOpen])

  const busy = phase !== Phase.Idle

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
      {!controlled && <DialogTrigger asChild>{trigger ?? <MotionButton variant="outline">Sign out</MotionButton>}</DialogTrigger>}
      <DialogContent showCloseButton={false} className="gap-0 overflow-hidden p-0 sm:max-w-sm">
        <DialogHeader className="items-center gap-0 px-6 pt-8 pb-7 text-center">
          <motion.span
            initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 18, delay: 0.1 }}
            className="relative flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive"
          >
            {!reduceMotion && (
              <motion.span
                aria-hidden
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-destructive/40"
              />
            )}
            <motion.span
              animate={reduceMotion ? undefined : { x: [0, 3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="flex"
            >
              <LogOutIcon className="size-6" />
            </motion.span>
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.3 }}
            className="mt-5 flex flex-col items-center gap-1.5"
          >
            <DialogTitle>Sign out of DitherUI?</DialogTitle>
            <DialogDescription>Unsaved changes on this device will be lost.</DialogDescription>
            <span className="mt-2 inline-flex items-center gap-2 rounded-full border bg-muted/50 py-1 pr-3 pl-1 text-xs text-muted-foreground">
              <span className="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background uppercase">
                {email.charAt(0)}
              </span>
              {email}
            </span>
          </motion.div>
        </DialogHeader>

        <DialogFooter className="grid grid-cols-2 gap-0 divide-x divide-border/60 pt-0">
          <DialogClose asChild disabled={busy}>
            <button
              type="button"
              className="h-14 text-sm font-medium outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 active:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              Stay signed in
            </button>
          </DialogClose>
          <button
            type="button"
            disabled={busy}
            onClick={() => setPhase(Phase.SigningOut)}
            className={cn(
              "relative h-14 overflow-hidden text-sm font-medium outline-none transition-colors hover:bg-destructive/10 focus-visible:bg-destructive/10 active:bg-destructive/15",
              phase === Phase.Done ? "text-status-good" : "text-destructive"
            )}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={phase}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="flex items-center justify-center gap-2"
              >
                {phase === Phase.SigningOut && <LoaderCircleIcon className="size-4 animate-spin" />}
                {phase === Phase.Done && <CheckIcon className="size-4" />}
                {phase === Phase.Idle ? "Sign out" : phase === Phase.SigningOut ? "Signing out" : "Signed out"}
              </motion.span>
            </AnimatePresence>
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { LogoutDialog }
