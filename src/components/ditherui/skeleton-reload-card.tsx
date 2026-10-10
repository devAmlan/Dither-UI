import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ditherui/motion-skeleton"

const LoadMs = 1800

const Phase = { Loading: "loading", Ready: "ready" } as const
type Phase = (typeof Phase)[keyof typeof Phase]

export type SkeletonReloadCardProps = React.ComponentProps<"div">

export function SkeletonReloadCard({ className, ...props }: SkeletonReloadCardProps) {
  const [phase, setPhase] = useState<Phase>(Phase.Loading)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const id = setTimeout(() => setPhase(Phase.Ready), LoadMs)
    return () => clearTimeout(id)
  }, [run])

  const reload = () => {
    setPhase(Phase.Loading)
    setRun((r) => r + 1)
  }

  return (
    <div data-slot="skeleton-reload-card" {...props} className={cn("w-full max-w-xs overflow-hidden rounded-2xl border bg-card", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {phase === Phase.Loading ? (
          <motion.div
            key="loading"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="grid gap-2 p-4">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="mt-2 h-6 w-16" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
          >
            <div className="aspect-[4/3] w-full bg-gradient-to-br from-primary/30 via-primary/10 to-muted" />
            <div className="grid gap-1 p-4">
              <p className="font-medium">Aero Desk Lamp</p>
              <p className="text-sm text-muted-foreground">
                Dimmable aluminium lamp with a wireless charging base.
              </p>
              <p className="mt-2 text-lg font-semibold">$89</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="flex justify-end border-t p-3">
        <Button
          size="sm"
          variant="ghost"
          onClick={reload}
          disabled={phase === Phase.Loading}
        >
          Reload
        </Button>
      </div>
    </div>
  )
}
