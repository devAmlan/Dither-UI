import * as React from "react"
import { motion } from "framer-motion"
import { CheckIcon, PlusIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Select, type SelectOption } from "@/components/ditherui/motion-select"

export type StepOption = {
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
  kindLabel: string
  chipClassName: string
}

export type NewStep = { optionId: string; title: string; subtitle: string; parentId: string }

type AddStepDialogProps = {
  options: StepOption[]
  parents: SelectOption[]
  defaultParentId: string
  disabled?: boolean
  onCreate: (step: NewStep) => void
  children: React.ReactNode
}

const CONFIRM_CLOSE_MS = 900

export function AddStepDialog({ options, parents, defaultParentId, disabled, onCreate, children }: AddStepDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [optionId, setOptionId] = React.useState(options[0]?.id ?? "")
  const [title, setTitle] = React.useState(options[0]?.title ?? "")
  const [subtitle, setSubtitle] = React.useState(options[0]?.subtitle ?? "")
  const [parentId, setParentId] = React.useState(defaultParentId)

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) return
    setParentId(defaultParentId)
    const first = options[0]
    if (!first) return
    setOptionId(first.id)
    setTitle(first.title)
    setSubtitle(first.subtitle)
  }

  const handlePick = (option: StepOption) => {
    setOptionId(option.id)
    setTitle(option.title)
    setSubtitle(option.subtitle)
  }

  const handleCreate = () =>
    setTimeout(() => {
      onCreate({ optionId, title: title.trim(), subtitle: subtitle.trim(), parentId })
      setOpen(false)
    }, CONFIRM_CLOSE_MS)

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild disabled={disabled}>
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a step</DialogTitle>
          <DialogDescription>Pick what the step does, name it, and choose where it connects.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2">
          {options.map((option, i) => {
            const active = option.id === optionId
            return (
              <motion.button
                key={option.id}
                type="button"
                onClick={() => handlePick(option)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 340, damping: 26, delay: i * 0.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors hover:bg-muted/50"
              >
                {active && (
                  <motion.span
                    layoutId="add-step-tile"
                    className="pointer-events-none absolute -inset-px rounded-xl ring-2 ring-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", option.chipClassName)}>
                  <option.icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{option.title}</span>
                  <span className="block text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{option.kindLabel}</span>
                </span>
              </motion.button>
            )
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="add-step-title">Name</Label>
            <Input id="add-step-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="add-step-subtitle">Details</Label>
            <Input id="add-step-subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Connect after</Label>
          <Select options={parents} value={parentId} onValueChange={setParentId} className="w-full" />
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Cancel</MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel="Add step"
            activeLabel="Added!"
            idleIcon={<PlusIcon className="size-4" />}
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            disabled={title.trim() === ""}
            onClick={handleCreate}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
