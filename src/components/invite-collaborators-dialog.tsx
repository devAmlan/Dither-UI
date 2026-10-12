import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, UserPlusIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Select, type SelectOption } from "@/components/ditherui/motion-select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const EMAIL_RE = /^\S+@\S+\.\S+$/

const ROLES: SelectOption[] = [
  { label: "Can view", value: "viewer" },
  { label: "Can edit", value: "editor" },
  { label: "Admin", value: "admin" },
]

// Same family as the Avatar component's profile orbs, inlined here so this block stays copy-paste standalone.
const AVATAR_GRADIENTS = [
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.75_0.17_335),_oklch(0.48_0.22_300)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)]",
  "bg-[radial-gradient(circle_at_30%_30%,_oklch(0.82_0.17_145),_oklch(0.72_0.15_195)_75%)]",
]

type Invite = { email: string; role: string }

export function InviteCollaboratorsDialog() {
  const [open, setOpen] = React.useState(false)
  const [email, setEmail] = React.useState("")
  const [invites, setInvites] = React.useState<Invite[]>([{ email: "jordan@company.com", role: "editor" }])

  function handleAdd() {
    const value = email.trim()
    if (!EMAIL_RE.test(value) || invites.some((invite) => invite.email === value)) return
    setInvites((prev) => [...prev, { email: value, role: "editor" }])
    setEmail("")
  }

  function updateRole(index: number, role: string) {
    setInvites((prev) => prev.map((invite, i) => (i === index ? { ...invite, role } : invite)))
  }

  function removeInvite(index: number) {
    setInvites((prev) => prev.filter((_, i) => i !== index))
  }

  const sendLabel =
    invites.length === 0 ? "Send invites" : `Send ${invites.length} invite${invites.length === 1 ? "" : "s"}`

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Invite people</MotionButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <UserPlusIcon className="size-4" />
            </span>
            <div>
              <DialogTitle>Invite to workspace</DialogTitle>
              <DialogDescription>Invite teammates and set what they can do here.</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex items-center gap-2">
          <Input
            type="email"
            placeholder="teammate@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleAdd()
              }
            }}
          />
          <MotionButton type="button" variant="secondary" onClick={handleAdd}>
            Add
          </MotionButton>
        </div>

        <div className="max-h-48 space-y-1 overflow-y-auto overscroll-contain">
          <AnimatePresence initial={false}>
            {invites.map((invite, i) => (
              <motion.div
                key={invite.email}
                layout
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className="flex items-center gap-2 py-1"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white/95",
                    AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
                  )}
                >
                  {invite.email[0].toUpperCase()}
                </span>
                <p className="min-w-0 flex-1 truncate text-sm">{invite.email}</p>
                <Select
                  options={ROLES}
                  value={invite.role}
                  onValueChange={(role) => updateRole(i, role)}
                  className="h-7 w-24 text-xs"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="shrink-0 rounded-full"
                  onClick={() => removeInvite(i)}
                >
                  <XIcon className="size-3.5" />
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
          {invites.length === 0 && (
            <p className="py-4 text-center text-sm text-muted-foreground">No one added yet.</p>
          )}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Cancel</MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel={sendLabel}
            activeLabel="Sent!"
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            disabled={invites.length === 0}
            onClick={() => setTimeout(() => setOpen(false), 900)}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
