import type { ReactNode } from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { type VariantProps } from "class-variance-authority"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { badgeVariants } from "@/components/ui/badge"

const TagVariant = "tag"

type BaseVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>

export type BadgeProps = HTMLMotionProps<"span"> & {
  /** Visual style of the badge. */
  variant?: BaseVariant | typeof TagVariant
  /** For variant "tag": the solid pill on the left, e.g. an avatar and a name. */
  tag?: ReactNode
  /** Shows a close button that unmounts the badge with an exit animation. */
  onDismiss?: () => void
}

const popTransition = { type: "spring", stiffness: 480, damping: 26 } as const

function Badge({ className, variant = "default", tag, onDismiss, children, ...props }: BadgeProps) {
  return (
    <motion.span
      data-slot="badge"
      data-variant={variant}
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={popTransition}
      className={cn(
        variant === TagVariant
          ? "inline-flex h-auto items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 p-1 pr-3 text-sm font-medium whitespace-nowrap text-emerald-600 dark:text-emerald-400"
          : badgeVariants({ variant }),
        onDismiss && "pr-1",
        className
      )}
      {...props}
    >
      {variant === TagVariant && tag && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.04 }}
          transition={{ type: "spring", stiffness: 380, damping: 26, delay: 0.1 }}
          className="flex items-center gap-1.5 rounded-full bg-emerald-500 py-1 pr-3 pl-1 text-white [&_[data-slot=avatar]]:size-6"
        >
          {tag}
        </motion.span>
      )}
      {variant === TagVariant ? (
        <motion.span
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          {children as ReactNode}
        </motion.span>
      ) : (
        (children as ReactNode)
      )}
      {onDismiss && (
        <motion.button
          type="button"
          onClick={onDismiss}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.96 }}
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
