import { Link } from "@tanstack/react-router"
import { LockIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

/** Stands in for a premium section's source: explains the lock and links to pricing. */
export function LockedPanel() {
  return (
    <div className="bezel-surface flex min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="flex size-10 items-center justify-center rounded-full bg-chart-1/15 text-chart-1">
        <LockIcon className="size-4" />
      </span>
      <p className="font-medium">This source is part of All-Access</p>
      <p className="max-w-sm text-sm text-muted-foreground">One payment unlocks every component, block and template, including future ones.</p>
      <Button asChild size="sm">
        <Link to="/pricing">See pricing</Link>
      </Button>
    </div>
  )
}
