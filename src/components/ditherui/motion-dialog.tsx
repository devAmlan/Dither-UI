import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const DialogOpenContext = React.createContext(false)

export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>

function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <DialogOpenContext.Provider value={isOpen}>{children}</DialogOpenContext.Provider>
    </DialogPrimitive.Root>
  )
}

export type DialogTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>

function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

export type DialogCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>

function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

export type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  const isOpen = React.useContext(DialogOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              data-slot="dialog-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content asChild forceMount {...props}>
            <motion.div
              data-slot="dialog-content"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 30, mass: 0.9 },
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 8,
                transition: { duration: 0.15, ease: [0.4, 0, 1, 1] },
              }}
              className={cn(
                "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[28px] border border-border/60 bg-popover p-6 text-sm text-popover-foreground shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] outline-none sm:max-w-sm",
                className
              )}
            >
              {children}
              {showCloseButton && (
                <DialogPrimitive.Close data-slot="dialog-close" asChild>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <XIcon className="size-4" />
                    <span className="sr-only">Close</span>
                  </motion.button>
                </DialogPrimitive.Close>
              )}
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

export type DialogHeaderProps = React.ComponentProps<"div">

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5 text-left", className)} {...props} />
  )
}

export type DialogFooterProps = React.ComponentProps<"div">

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-border/60 pt-5 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

export type DialogTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>

function DialogTitle({
  className,
  ...props
}: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg font-semibold tracking-tight", className)}
      {...props}
    />
  )
}

export type DialogDescriptionProps = React.ComponentProps<typeof DialogPrimitive.Description>

function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export type FluidDialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }

function FluidDialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: FluidDialogContentProps) {
  const isOpen = React.useContext(DialogOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              data-slot="dialog-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content asChild forceMount {...props}>
            <motion.div
              data-slot="fluid-dialog-content"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 32, mass: 0.9 },
              }}
              exit={{
                opacity: 0,
                scale: 0.98,
                y: 8,
                transition: { duration: 0.15, ease: [0.4, 0, 1, 1] },
              }}
              className={cn(
                "fixed top-1/2 left-1/2 z-50 flex h-4/5 w-4/5 -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border/60 bg-popover text-sm text-popover-foreground shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] outline-none",
                className
              )}
            >
              {children}
              {showCloseButton && (
                <DialogPrimitive.Close data-slot="dialog-close" asChild>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-4 right-4 z-10 flex size-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <XIcon className="size-4" />
                    <span className="sr-only">Close</span>
                  </motion.button>
                </DialogPrimitive.Close>
              )}
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

export type FluidDialogHeaderProps = React.ComponentProps<"div">

function FluidDialogHeader({ className, ...props }: FluidDialogHeaderProps) {
  return (
    <div
      data-slot="fluid-dialog-header"
      className={cn("flex shrink-0 flex-col gap-1.5 border-b border-border/60 px-6 py-4 pr-14 text-left", className)}
      {...props}
    />
  )
}

export type FluidDialogBodyProps = React.ComponentProps<"div">

function FluidDialogBody({ className, ...props }: FluidDialogBodyProps) {
  return (
    <div
      data-slot="fluid-dialog-body"
      className={cn("flex-1 overflow-y-auto overscroll-contain px-6 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
      {...props}
    />
  )
}

export type FluidDialogFooterProps = React.ComponentProps<"div">

function FluidDialogFooter({ className, ...props }: FluidDialogFooterProps) {
  return (
    <div
      data-slot="fluid-dialog-footer"
      className={cn(
        "flex shrink-0 flex-col-reverse gap-2 border-t border-border/60 px-6 py-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

// Radius stays constant across both keyframes so framer-motion interpolates
// clip-path as one continuous unfold instead of snapping between two
// differently-shaped strings.
const CENTER_MORPH_FOLDED_CLIP = "inset(50% round 28px)"
const CENTER_MORPH_OPEN_CLIP = "inset(0% round 28px)"

export type CenterMorphDialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }

function CenterMorphDialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: CenterMorphDialogContentProps) {
  const isOpen = React.useContext(DialogOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <DialogPrimitive.Portal forceMount>
          <DialogPrimitive.Overlay asChild forceMount>
            <motion.div
              data-slot="dialog-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
            />
          </DialogPrimitive.Overlay>
          <DialogPrimitive.Content asChild forceMount {...props}>
            <motion.div
              data-slot="center-morph-dialog-content"
              initial={{ clipPath: CENTER_MORPH_FOLDED_CLIP }}
              animate={{ clipPath: CENTER_MORPH_OPEN_CLIP, transition: { duration: 0.42, ease: [0.2, 0, 0.2, 1] } }}
              exit={{ clipPath: CENTER_MORPH_FOLDED_CLIP, transition: { duration: 0.3, ease: [0.2, 0, 0.2, 1] } }}
              className={cn(
                "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 overflow-hidden rounded-[28px] border border-border/60 bg-popover p-6 text-sm text-popover-foreground shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] outline-none will-change-[clip-path] sm:max-w-sm",
                className
              )}
            >
              {children}
              {showCloseButton && (
                <DialogPrimitive.Close data-slot="dialog-close" asChild>
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, transition: { delay: 0.18, duration: 0.2 } }}
                    exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.1 } }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground outline-none transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <XIcon className="size-4" />
                    <span className="sr-only">Close</span>
                  </motion.button>
                </DialogPrimitive.Close>
              )}
            </motion.div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

export {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  FluidDialogContent,
  FluidDialogHeader,
  FluidDialogBody,
  FluidDialogFooter,
  CenterMorphDialogContent,
}
