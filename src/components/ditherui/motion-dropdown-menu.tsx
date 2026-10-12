import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"

export {
  DropdownMenuPortal,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"

const DropdownMenuOpenContext = React.createContext(false)

const contentVariants = {
  hidden: { opacity: 0, scale: 0.9, y: -6, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 420,
      damping: 32,
      mass: 0.7,
      staggerChildren: 0.03,
      delayChildren: 0.02,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -4,
    filter: "blur(4px)",
    transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: -6, filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 500, damping: 30 },
  },
}

export type DropdownMenuProps = React.ComponentProps<typeof DropdownMenuPrimitive.Root>

function DropdownMenu({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <DropdownMenuPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <DropdownMenuOpenContext.Provider value={isOpen}>{children}</DropdownMenuOpenContext.Provider>
    </DropdownMenuPrimitive.Root>
  )
}

export type DropdownMenuTriggerProps = React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>

function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

export type DropdownMenuContentProps = React.ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  /** Classes for the outer positioned wrapper, which is trigger-width by default; pass a `w-*` here to widen the menu. */
  wrapperClassName?: string
}

function DropdownMenuContent({
  className,
  wrapperClassName,
  align = "start",
  sideOffset = 4,
  children,
  ...props
}: DropdownMenuContentProps) {
  const isOpen = React.useContext(DropdownMenuOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <DropdownMenuPrimitive.Portal forceMount>
          {/* Radix positions this element via its own transform — keep framer-motion off it
              and animate a nested div instead, or the two fight over `transform`. */}
          <DropdownMenuPrimitive.Content
            forceMount
            sideOffset={sideOffset}
            align={align}
            className={cn("z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 overflow-hidden rounded-lg", wrapperClassName)}
            {...props}
          >
            <motion.div
              data-slot="dropdown-menu-content"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                "origin-(--radix-dropdown-menu-content-transform-origin) max-h-(--radix-dropdown-menu-content-available-height) overflow-x-hidden overflow-y-auto rounded-lg bg-popover/80 p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 supports-backdrop-filter:backdrop-blur-md",
                className
              )}
            >
              {children}
            </motion.div>
          </DropdownMenuPrimitive.Content>
        </DropdownMenuPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item asChild data-slot="dropdown-menu-item" data-inset={inset} data-variant={variant} {...props}>
      <motion.div
        variants={itemVariants}
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
          className
        )}
      >
        {children}
      </motion.div>
    </DropdownMenuPrimitive.Item>
  )
}

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }
