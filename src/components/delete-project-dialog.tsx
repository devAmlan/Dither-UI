import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, FileIcon, Loader2Icon, RocketIcon, Trash2Icon, UsersIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  CenterMorphDialogContent,
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export type DeleteImpact = { icon: React.ReactNode; count: number; label: string }

export type DeleteProjectDialogProps = {
  projectName: string
  /** What goes away with the project, listed so nobody deletes blind. */
  impact?: DeleteImpact[]
  /** Called once the deletion has finished and the dialog is about to close. */
  onDelete?: () => void
  className?: string
}

const Phase = { Idle: "idle", Deleting: "deleting", Done: "done" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

const DELETE_MS = 900
const DONE_HOLD_MS = 900
const Spring = { type: "spring", stiffness: 400, damping: 30 } as const

const DEFAULT_IMPACT: DeleteImpact[] = [
  { icon: <FileIcon className="size-4" />, count: 128, label: "files and assets" },
  { icon: <UsersIcon className="size-4" />, count: 6, label: "collaborators lose access" },
  { icon: <RocketIcon className="size-4" />, count: 3, label: "live deployments go offline" },
]

/** Pure: the confirm button unlocks only when the typed text is exactly the project name. */
function isNameMatch(typed: string, projectName: string) {
  return typed.trim() === projectName
}

const rowVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: Spring },
}

/** A type-to-confirm delete dialog on the center morph modal: the impact is listed, the Delete button stays locked until the name is typed exactly, then it runs Deleting, Deleted, and closes. */
function DeleteProjectDialog({ projectName, impact = DEFAULT_IMPACT, onDelete, className }: DeleteProjectDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [typed, setTyped] = React.useState("")
  const [phase, setPhase] = React.useState<Phase>(Phase.Idle)
  const timers = React.useRef<number[]>([])
  const matched = isNameMatch(typed, projectName)
  const busy = phase !== Phase.Idle

  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(window.clearTimeout)
  }, [])

  function handleOpenChange(next: boolean) {
    if (busy) return // never close on someone mid-delete
    if (next) {
      setTyped("")
      setPhase(Phase.Idle)
    }
    setOpen(next)
  }

  function handleDelete() {
    if (!matched || busy) return
    setPhase(Phase.Deleting)
    timers.current.push(
      window.setTimeout(() => {
        setPhase(Phase.Done)
        timers.current.push(
          window.setTimeout(() => {
            onDelete?.()
            setOpen(false)
            setPhase(Phase.Idle)
          }, DONE_HOLD_MS)
        )
      }, DELETE_MS)
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <MotionButton variant="destructive" className={className}>
          <Trash2Icon className="size-4" />
          Delete project
        </MotionButton>
      </DialogTrigger>
      <CenterMorphDialogContent showCloseButton={!busy} className="sm:max-w-md">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.06, delayChildren: 0.2 }}
          className="grid gap-5"
        >
          <motion.div variants={rowVariants} className="flex items-start gap-3 pr-8">
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <motion.span
                aria-hidden
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full border border-destructive"
              />
              <Trash2Icon className="size-5" />
            </span>
            <div className="grid gap-1">
              <DialogTitle className="text-base font-semibold">Delete {projectName}?</DialogTitle>
              <DialogDescription>This permanently deletes the project and everything in it. This cannot be undone.</DialogDescription>
            </div>
          </motion.div>

          <ul className="grid gap-1.5 rounded-xl border bg-muted/30 p-3">
            {impact.map((row) => (
              <motion.li key={row.label} variants={rowVariants} className="flex items-center gap-2.5 text-sm">
                <span className="text-muted-foreground">{row.icon}</span>
                <span className="font-medium tabular-nums">{row.count}</span>
                <span className="text-muted-foreground">{row.label}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div variants={rowVariants} className="grid gap-2">
            <Label htmlFor="delete-confirm" className="text-sm font-normal text-muted-foreground">
              Type <span className="font-medium text-foreground">{projectName}</span> to confirm
            </Label>
            <div className="relative">
              <Input
                id="delete-confirm"
                value={typed}
                disabled={busy}
                autoComplete="off"
                spellCheck={false}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleDelete()}
                placeholder={projectName}
                className={cn("pr-9 transition-colors", matched && "border-status-good/60 focus-visible:ring-status-good/30")}
              />
              <AnimatePresence>
                {matched && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.4 }}
                    transition={Spring}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-status-good"
                  >
                    <CheckIcon className="size-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div variants={rowVariants} className="flex justify-end gap-2">
            <MotionButton type="button" variant="ghost" disabled={busy} onClick={() => handleOpenChange(false)}>
              Cancel
            </MotionButton>
            <MotionButton
              type="button"
              variant="destructive"
              disabled={!matched || busy}
              onClick={handleDelete}
              className="min-w-32 overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={phase}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-2"
                >
                  {phase === Phase.Idle && "Delete project"}
                  {phase === Phase.Deleting && (
                    <>
                      <Loader2Icon className="size-4 animate-spin" />
                      Deleting…
                    </>
                  )}
                  {phase === Phase.Done && (
                    <>
                      <CheckIcon className="size-4" />
                      Deleted
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </MotionButton>
          </motion.div>
        </motion.div>
      </CenterMorphDialogContent>
    </Dialog>
  )
}

export { DeleteProjectDialog }
