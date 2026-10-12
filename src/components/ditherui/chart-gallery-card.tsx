import type * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

import { CodeBlock } from "@/components/code-block"
import { CopyButton } from "@/components/copy-button"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ditherui/motion-dialog"

const ENTER_STAGGER_S = 0.08

/** One tile of a docs gallery: a live preview, then a footer with the name, a copy button and a View code dialog. */
type ChartGalleryCardOwnProps = {
  /** Chart name shown in the footer. */
  name: string
  /** Source code shown in the code dialog. */
  code: string
  /** File name shown in the code dialog. */
  filename: string
  /** Position in the gallery; staggers the entrance. */
  index: number
  /** The chart to display. */
  children: React.ReactNode
}

export type ChartGalleryCardProps = ChartGalleryCardOwnProps &
  Omit<React.ComponentProps<typeof motion.div>, keyof ChartGalleryCardOwnProps>

export function ChartGalleryCard({ name, code, filename, index, children, className, ...props }: ChartGalleryCardProps) {
  return (
    <motion.div data-slot="chart-gallery-card"
      {...props}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: index * ENTER_STAGGER_S }}
      className={cn("@container flex flex-col overflow-hidden rounded-2xl border bg-card", className)}
    >
      <div className="flex flex-1 flex-col">
      <div className="flex min-h-72 flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">{children}</div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t px-4 py-3">
        <span className="min-w-0 truncate text-sm text-muted-foreground">{name}</span>
        <div className="flex shrink-0 items-center gap-2">
          <div>
            <CopyButton text={code} />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <MotionButton size="sm" variant="outline">View code</MotionButton>
            </DialogTrigger>
            <DialogContent className="flex max-h-[85svh] flex-col sm:max-w-3xl">
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <DialogTitle>{name}</DialogTitle>
                <DialogDescription className="sr-only">Source for the {name}.</DialogDescription>
                <CodeBlock code={code} filename={filename} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      </div>
    </motion.div>
  )
}
