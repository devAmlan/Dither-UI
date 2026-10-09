import type * as React from "react"
import { motion } from "framer-motion"

import { CodeBlock } from "@/components/code-block"
import { CopyButton } from "@/components/copy-button"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ditherui/motion-dialog"

const ENTER_STAGGER_S = 0.08

/** One tile of a docs gallery: a live preview, then a footer with the name, a copy button and a View code dialog. */
export function ChartGalleryCard({
  name,
  code,
  filename,
  index,
  children,
}: {
  name: string
  code: string
  filename: string
  index: number
  children: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 26, delay: index * ENTER_STAGGER_S }}
      className="@container flex flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex min-h-72 flex-1 items-center justify-center bg-muted/30 p-6">
        <div className="w-full max-w-sm">{children}</div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t px-4 py-3">
        <span className="min-w-0 truncate text-sm text-muted-foreground">{name}</span>
        <div className="flex shrink-0 items-center gap-2">
          <div className="rounded-md border">
            <CopyButton text={code} />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <MotionButton size="sm" variant="outline">View code</MotionButton>
            </DialogTrigger>
            <DialogContent className="max-h-[85svh] overflow-y-auto sm:max-w-3xl">
              <DialogTitle>{name}</DialogTitle>
              <DialogDescription className="sr-only">Source for the {name}.</DialogDescription>
              <CodeBlock code={code} filename={filename} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </motion.div>
  )
}
