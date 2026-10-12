import * as React from "react"
import { CheckIcon, TerminalIcon } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  CenterMorphDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Switch } from "@/components/ditherui/motion-switch"
import { Label } from "@/components/ui/label"

export function ToolApprovalDialog() {
  const [open, setOpen] = React.useState(false)
  const [alwaysAllow, setAlwaysAllow] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Simulate tool call</MotionButton>
      </DialogTrigger>
      <CenterMorphDialogContent className="sm:max-w-md">
        <DialogHeader className="pr-8">
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <TerminalIcon className="size-4" />
            </span>
            <div>
              <DialogTitle>Run shell command</DialogTitle>
              <DialogDescription>The agent wants to run a command on your machine.</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-warn opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-status-warn" />
            </span>
            <span className="text-xs font-medium text-status-warn dark:text-status-warn">
              Caution — modifies local files
            </span>
          </div>

          <pre className="overflow-x-auto rounded-lg bg-muted px-3 py-2 font-mono text-xs text-foreground">
            <code>rm -rf node_modules/.cache &amp;&amp; pnpm install</code>
          </pre>

          <p className="text-sm text-muted-foreground">
            Clearing a corrupted cache before reinstalling dependencies.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Switch id="always-allow" size="sm" checked={alwaysAllow} onCheckedChange={setAlwaysAllow} />
          <Label htmlFor="always-allow" className="text-sm font-normal text-muted-foreground">
            Always allow this command
          </Label>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Deny</MotionButton>
          </DialogClose>
          <ActionSwapButton
            mode="pulse"
            idleLabel="Approve"
            activeLabel="Approved"
            activeIcon={<CheckIcon className="size-4" />}
            resetAfter={1100}
            onClick={() => setTimeout(() => setOpen(false), 900)}
          />
        </DialogFooter>
      </CenterMorphDialogContent>
    </Dialog>
  )
}
