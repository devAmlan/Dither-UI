import type { ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { badgeVariants } from "@/components/ui/badge"

export type BadgeProps = HTMLMotionProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Shows a close button that unmounts the badge with an exit animation. */
    onDismiss?: () => void
  }

const popTransition = { type: "spring", stiffness: 480, damping: 26 } as const

function Badge({ className, variant = "default", onDismiss, children, ...props }: BadgeProps) {
  return (
    <motion.span
      data-slot="badge"
      data-variant={variant}
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={popTransition}
      className={cn(badgeVariants({ variant }), onDismiss && "pr-1", className)}
      {...props}
    >
      {children as ReactNode}
      {onDismiss && (
        <motion.button
          type="button"
          onClick={onDismiss}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="ml-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full outline-none hover:bg-black/10 dark:hover:bg-white/15"
        >
          <XIcon className="size-2.5!" />
          <span className="sr-only">Remove</span>
        </motion.button>
      )}
    </motion.span>
  )
}

export { Badge }
