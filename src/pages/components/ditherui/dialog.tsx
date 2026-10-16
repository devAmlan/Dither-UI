import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
  FluidDialogContent,
  FluidDialogHeader,
  FluidDialogBody,
  FluidDialogFooter,
  CenterMorphDialogContent,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const dialogCode = `import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "motion/react"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const DialogOpenContext = React.createContext(false)

function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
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

function DialogTrigger(props: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }) {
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

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5 text-left", className)} {...props} />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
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

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg font-semibold tracking-tight", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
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
}`

const dialogUsageCode = `import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Edit profile</MotionButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Ava Chen" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <MotionButton variant="outline">Cancel</MotionButton>
          </DialogClose>
          <MotionButton>Save changes</MotionButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`

const dialogProps = [
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "showCloseButton", type: "boolean", default: "true" },
]

const fluidDialogCode = `function FluidDialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }) {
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

// Sits above the scroll region — never scrolls with the body.
function FluidDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="fluid-dialog-header"
      className={cn("flex shrink-0 flex-col gap-1.5 border-b border-border/60 px-6 py-4 pr-14 text-left", className)}
      {...props}
    />
  )
}

// The only part of the dialog that scrolls.
function FluidDialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="fluid-dialog-body"
      className={cn("flex-1 overflow-y-auto overscroll-contain px-6 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
      {...props}
    />
  )
}

// Sits below the scroll region — never scrolls with the body.
function FluidDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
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
}`

const fluidDialogUsageCode = `import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  FluidDialogContent,
  FluidDialogHeader,
  FluidDialogBody,
  FluidDialogFooter,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Open fluid dialog</MotionButton>
      </DialogTrigger>
      <FluidDialogContent>
        <FluidDialogHeader>
          <DialogTitle>Release notes</DialogTitle>
          <DialogDescription>Everything that shipped this quarter.</DialogDescription>
        </FluidDialogHeader>
        <FluidDialogBody>{/* long scrollable content */}</FluidDialogBody>
        <FluidDialogFooter>
          <MotionButton>Done</MotionButton>
        </FluidDialogFooter>
      </FluidDialogContent>
    </Dialog>
  )
}`

const fluidDialogProps = [
  { name: "FluidDialogContent size", type: "w-4/5 h-4/5 (fixed to viewport)", default: "—" },
  { name: "FluidDialogHeader", type: "shrink-0, border-b — stays put", default: "—" },
  { name: "FluidDialogBody", type: "flex-1, overflow-y-auto — the scroll region", default: "—" },
  { name: "FluidDialogFooter", type: "shrink-0, border-t — stays put", default: "—" },
]

const centerMorphDialogCode = `// Radius stays constant across both keyframes so motion interpolates
// clip-path as one continuous unfold instead of snapping between two
// differently-shaped strings.
const CENTER_MORPH_FOLDED_CLIP = "inset(50% round 28px)"
const CENTER_MORPH_OPEN_CLIP = "inset(0% round 28px)"

function CenterMorphDialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }) {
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
}`

const centerMorphDialogUsageCode = `import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
  CenterMorphDialogContent,
} from "@/components/ditherui/motion-dialog"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <MotionButton variant="outline">Open center morph</MotionButton>
      </DialogTrigger>
      <CenterMorphDialogContent>
        <DialogTitle>Center Morph Modal</DialogTitle>
        <DialogDescription>
          Unfolds from its exact center toward every edge, then folds back the same way.
        </DialogDescription>
      </CenterMorphDialogContent>
    </Dialog>
  )
}`

const centerMorphDialogProps = [
  { name: "showCloseButton", type: "boolean", default: "true" },
  { name: "className", type: "string", default: "—" },
]

export function DialogPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dialog</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Dialog"
        description="Big soft corners, a heavy backdrop blur that pulls focus onto the card, and a divider that separates the footer's actions from the body instead of shadcn's boxed, muted-background footer. The card springs in with a gentle overshoot; closing is a fast, spring-free fade so dismissal never lingers."
        component="dialog"
        slug="motion-dialog"
        code={dialogCode}
        filename="components/ditherui/motion-dialog.tsx"
        usageCode={dialogUsageCode}
        props={dialogProps}
        renderPreview={() => (
          <Dialog>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Edit profile</MotionButton>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label htmlFor="dialog-demo-name">Name</Label>
                <Input id="dialog-demo-name" defaultValue="Ava Chen" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dialog-demo-email">Email</Label>
                <Input id="dialog-demo-email" defaultValue="ava@ditherui.dev" />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <MotionButton variant="outline">Cancel</MotionButton>
                </DialogClose>
                <MotionButton>Save changes</MotionButton>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Fluid Dialog"
        description="A large-format dialog for content-heavy flows — fixed to 4/5 of the viewport, with a sticky header and footer flanking a scrollable body, so the title and actions stay put while the middle scrolls."
        component="fluid-dialog"
        code={fluidDialogCode}
        filename="components/ditherui/motion-dialog.tsx"
        usageCode={fluidDialogUsageCode}
        props={fluidDialogProps}
        renderPreview={() => (
          <Dialog>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Open fluid dialog</MotionButton>
            </DialogTrigger>
            <FluidDialogContent>
              <FluidDialogHeader>
                <DialogTitle>Release notes</DialogTitle>
                <DialogDescription>Everything that shipped this quarter, in one place.</DialogDescription>
              </FluidDialogHeader>
              <FluidDialogBody>
                <div className="space-y-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="space-y-1.5">
                      <p className="font-medium">Update {i + 1}</p>
                      <p className="text-muted-foreground">
                        Placeholder body copy so the scroll region has enough height to actually
                        scroll independently of the header and footer above and below it.
                      </p>
                    </div>
                  ))}
                </div>
              </FluidDialogBody>
              <FluidDialogFooter>
                <DialogClose asChild>
                  <MotionButton variant="outline">Close</MotionButton>
                </DialogClose>
                <MotionButton>Done</MotionButton>
              </FluidDialogFooter>
            </FluidDialogContent>
          </Dialog>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Center Morph Modal"
        description="A composable modal whose full-size surface unfolds from its exact center toward every edge on open, then folds back the same way on close — via a clip-path inset instead of a scale/translate entrance."
        component="center-morph-dialog"
        code={centerMorphDialogCode}
        filename="components/ditherui/motion-dialog.tsx"
        usageCode={centerMorphDialogUsageCode}
        props={centerMorphDialogProps}
        renderPreview={() => (
          <Dialog>
            <DialogTrigger asChild>
              <MotionButton variant="outline">Open center morph</MotionButton>
            </DialogTrigger>
            <CenterMorphDialogContent>
              <DialogHeader>
                <DialogTitle>Center Morph Modal</DialogTitle>
                <DialogDescription>
                  Unfolds from its exact center toward every edge, then folds back the same way.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <MotionButton variant="outline">Close</MotionButton>
                </DialogClose>
              </DialogFooter>
            </CenterMorphDialogContent>
          </Dialog>
        )}
      />
      <ComponentGuide slug="dialog" />
    </div>
  )
}
