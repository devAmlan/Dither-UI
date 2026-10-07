import * as React from "react"
import { Slot } from "radix-ui"
import { motion, type HTMLMotionProps } from "framer-motion"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Breadcrumb } from "@/components/ui/breadcrumb"

const spring = { type: "spring", stiffness: 420, damping: 32 } as const
const STAGGER_S = 0.06

// Shared by every part, so the whole trail cascades in and, inside <AnimatePresence>, out again.
const partVariants = {
  hidden: { opacity: 0, x: -10, filter: "blur(4px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: spring },
  exit: { opacity: 0, x: 10, filter: "blur(4px)" },
}

const separatorVariants = {
  hidden: { opacity: 0, rotate: -90, scale: 0.6 },
  visible: { opacity: 1, rotate: 0, scale: 1, transition: spring },
  exit: { opacity: 0, scale: 0.6 },
}

function BreadcrumbList({ className, ...props }: HTMLMotionProps<"ol">) {
  return (
    <motion.ol
      data-slot="breadcrumb-list"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: STAGGER_S } } }}
      className={cn("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: HTMLMotionProps<"li">) {
  return (
    <motion.li
      data-slot="breadcrumb-item"
      layout="position"
      variants={partVariants}
      exit="exit"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

// The underline grows from the left on hover; it's CSS so it also works with asChild.
const linkClassName =
  "relative inline-block transition-colors hover:text-foreground active:scale-95 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100"

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: HTMLMotionProps<"a"> & { asChild?: boolean }) {
  if (asChild) {
    return <Slot.Root data-slot="breadcrumb-link" className={cn(linkClassName, className)} {...(props as React.ComponentProps<"a">)} />
  }
  return (
    <motion.a
      data-slot="breadcrumb-link"
      whileHover={{ y: -1 }}
      transition={spring}
      className={cn(linkClassName, className)}
      {...props}
    />
  )
}

type BreadcrumbPageProps = Omit<HTMLMotionProps<"span">, "children"> & {
  children?: React.ReactNode
  /** Give every page's underline the same id and it slides between crumbs instead of redrawing. */
  layoutId?: string
}

function BreadcrumbPage({ className, children, layoutId, ...props }: BreadcrumbPageProps) {
  return (
    <motion.span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className={cn("relative font-normal text-foreground", className)}
      {...props}
    >
      {children}
      <motion.span
        aria-hidden
        layoutId={layoutId}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={spring}
        className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary"
      />
    </motion.span>
  )
}

function BreadcrumbSeparator({ children, className, ...props }: HTMLMotionProps<"li">) {
  return (
    <motion.li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      layout="position"
      variants={separatorVariants}
      exit="exit"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon />}
    </motion.li>
  )
}

function BreadcrumbEllipsis({ className, ...props }: HTMLMotionProps<"span">) {
  return (
    <motion.span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      transition={spring}
      className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </motion.span>
  )
}

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis }
