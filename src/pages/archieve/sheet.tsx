import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/motion-sheet"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const sheetCode = `import * as React from "react"
import { Dialog as SheetPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const SheetOpenContext = React.createContext(false)

function Sheet({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Root>) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <SheetPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <SheetOpenContext.Provider value={isOpen}>{children}</SheetOpenContext.Provider>
    </SheetPrimitive.Root>
  )
}

function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

type Side = "top" | "right" | "bottom" | "left"

const offscreen: Record<Side, { x?: number | string; y?: number | string }> = {
  right: { x: "100%" },
  left: { x: "-100%" },
  top: { y: "-100%" },
  bottom: { y: "100%" },
}

const sideClass: Record<Side, string> = {
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
  top: "inset-x-0 top-0 h-auto border-b",
  bottom: "inset-x-0 bottom-0 h-auto border-t",
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & { side?: Side; showCloseButton?: boolean }) {
  const isOpen = React.useContext(SheetOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <SheetPrimitive.Portal forceMount>
          <SheetPrimitive.Overlay asChild forceMount>
            <motion.div
              data-slot="sheet-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="fixed inset-0 z-50 bg-black/40"
            />
          </SheetPrimitive.Overlay>
          <SheetPrimitive.Content asChild forceMount {...props}>
            <motion.div
              data-slot="sheet-content"
              data-side={side}
              initial={offscreen[side]}
              animate={{ x: 0, y: 0, transition: { type: "spring", stiffness: 320, damping: 34, mass: 0.9 } }}
              exit={{ ...offscreen[side], transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }}
              className={cn(
                "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg",
                sideClass[side],
                className
              )}
            >
              {children}
              {showCloseButton && (
                <SheetPrimitive.Close data-slot="sheet-close" asChild>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-3 right-3 flex size-7 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <XIcon className="size-4" />
                    <span className="sr-only">Close</span>
                  </motion.button>
                </SheetPrimitive.Close>
              )}
            </motion.div>
          </SheetPrimitive.Content>
        </SheetPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-0.5 p-4", className)} {...props} />
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-heading text-base font-medium text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription }`

const sheetUsageCode = `import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/motion-sheet"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <MotionButton variant="outline">Open</MotionButton>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`

const sheetProps = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"' },
  { name: "open", type: "boolean", default: "—" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "showCloseButton", type: "boolean", default: "true" },
]

export function SheetPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/archieve">Archive</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Sheet</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Sheet"
        description="A slide-over panel driven by a spring instead of a fixed-duration CSS transition, so it settles with a little weight from any of the four edges — the day-detail / edit-in-place pattern used across the blocks."
        component="sheet"
        code={sheetCode}
        filename="components/motion-sheet.tsx"
        usageCode={sheetUsageCode}
        props={sheetProps}
        renderPreview={() => (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <MotionButton variant="outline">Open right</MotionButton>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Edit profile</SheetTitle>
                  <SheetDescription>Update your display name and handle.</SheetDescription>
                </SheetHeader>
                <div className="grid gap-4 px-4">
                  <div className="grid gap-1.5">
                    <Label htmlFor="sheet-name">Name</Label>
                    <Input id="sheet-name" defaultValue="Alex Rivera" />
                  </div>
                </div>
                <SheetFooter>
                  <MotionButton>Save changes</MotionButton>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            <Sheet>
              <SheetTrigger asChild>
                <MotionButton variant="outline">Open bottom</MotionButton>
              </SheetTrigger>
              <SheetContent side="bottom">
                <SheetHeader>
                  <SheetTitle>Quick actions</SheetTitle>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </div>
        )}
      />
    </div>
  )
}
