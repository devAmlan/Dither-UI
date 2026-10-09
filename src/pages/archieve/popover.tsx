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
  MorphPopover,
  MorphPopoverContent,
  MorphPopoverTrigger,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
} from "@/components/ditherui/popover-morph"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const popoverCode = `import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

export {
  PopoverAnchor,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"

const MorphOpenContext = React.createContext(false)

export type MorphPopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>

/** Composable root. Controlled (\`open\`/\`onOpenChange\`) or uncontrolled (\`defaultOpen\`). */
function MorphPopover({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: MorphPopoverProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <MorphOpenContext.Provider value={isOpen}>{children}</MorphOpenContext.Provider>
    </PopoverPrimitive.Root>
  )
}

function MorphPopoverTrigger(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function MorphPopoverContent({
  className,
  children,
  align = "center",
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  const open = React.useContext(MorphOpenContext)

  return (
    <PopoverPrimitive.Portal>
      {/*
        Radix's Content owns positioning (side/align flipping, collision) and
        writes the result back as data-side/data-align/data-state — the morph
        below reads those instead of re-measuring the trigger itself, so it
        stays correct through every reposition for free. Content itself carries
        no visual style; the single surface underneath is what actually morphs.
      */}
      <PopoverPrimitive.Content
        forceMount
        align={align}
        sideOffset={sideOffset}
        className="morph-popover-shell z-50 outline-none"
        {...props}
      >
        <style>{\`
          .morph-popover-surface {
            clip-path: inset(0% 0% 0% 0% round 12px);
            filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.16));
            transition: clip-path 320ms cubic-bezier(0.16, 1, 0.3, 1);
          }
          @media (prefers-reduced-motion: no-preference) {
            .morph-popover-shell[data-state="closed"][data-side="bottom"][data-align="start"] .morph-popover-surface { clip-path: inset(0% 82% 82% 0% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="bottom"][data-align="center"] .morph-popover-surface { clip-path: inset(0% 38% 82% 38% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="bottom"][data-align="end"] .morph-popover-surface { clip-path: inset(0% 0% 82% 82% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="top"][data-align="start"] .morph-popover-surface { clip-path: inset(82% 82% 0% 0% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="top"][data-align="center"] .morph-popover-surface { clip-path: inset(82% 38% 0% 38% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="top"][data-align="end"] .morph-popover-surface { clip-path: inset(82% 0% 0% 82% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="left"][data-align="start"] .morph-popover-surface { clip-path: inset(0% 0% 82% 82% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="left"][data-align="center"] .morph-popover-surface { clip-path: inset(38% 0% 38% 82% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="left"][data-align="end"] .morph-popover-surface { clip-path: inset(82% 0% 0% 82% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="right"][data-align="start"] .morph-popover-surface { clip-path: inset(0% 82% 82% 0% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="right"][data-align="center"] .morph-popover-surface { clip-path: inset(38% 82% 38% 0% round 12px); }
            .morph-popover-shell[data-state="closed"][data-side="right"][data-align="end"] .morph-popover-surface { clip-path: inset(82% 82% 0% 0% round 12px); }
          }
        \`}</style>
        <motion.div
          data-slot="popover-content"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: 0.12 }}
          style={{ pointerEvents: open ? "auto" : "none" }}
          className={cn(
            "morph-popover-surface flex w-72 flex-col gap-2.5 rounded-xl border bg-popover p-2.5 text-sm text-popover-foreground",
            className
          )}
        >
          {children}
        </motion.div>
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { MorphPopover, MorphPopoverTrigger, MorphPopoverContent }`

const popoverUsageCode = `import {
  MorphPopover,
  MorphPopoverContent,
  MorphPopoverTrigger,
} from "@/components/ditherui/popover-morph"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <MorphPopover>
      <MorphPopoverTrigger asChild>
        <MotionButton variant="outline">Open popover</MotionButton>
      </MorphPopoverTrigger>
      <MorphPopoverContent align="end">
        <div className="grid gap-2">
          <Label htmlFor="width">Width</Label>
          <Input id="width" defaultValue="100%" className="h-8" />
        </div>
      </MorphPopoverContent>
    </MorphPopover>
  )
}`

const popoverProps = [
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "align", type: '"start" | "center" | "end"', default: '"center"' },
  { name: "sideOffset", type: "number", default: "8" },
]

export function PopoverPage() {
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
            <BreadcrumbPage>Popover</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Morph Popover"
        description="A composable popover whose panel is laid out full size but clipped to the corner nearest its trigger, then unclips as one piece — a single surface with a drop-shadow that hugs the shape. Side/align aware, controlled or uncontrolled."
        component="popover"
        code={popoverCode}
        filename="components/ditherui/popover-morph.tsx"
        usageCode={popoverUsageCode}
        props={popoverProps}
        renderPreview={() => (
          <MorphPopover>
            <MorphPopoverTrigger asChild>
              <MotionButton variant="outline">Open popover</MotionButton>
            </MorphPopoverTrigger>
            <MorphPopoverContent align="end">
              <PopoverHeader>
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
              </PopoverHeader>
              <div className="grid gap-2">
                <div className="grid grid-cols-3 items-center gap-2">
                  <Label htmlFor="width">Width</Label>
                  <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
                </div>
                <div className="grid grid-cols-3 items-center gap-2">
                  <Label htmlFor="max-width">Max width</Label>
                  <Input id="max-width" defaultValue="300px" className="col-span-2 h-8" />
                </div>
                <div className="grid grid-cols-3 items-center gap-2">
                  <Label htmlFor="height">Height</Label>
                  <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
                </div>
              </div>
            </MorphPopoverContent>
          </MorphPopover>
        )}
      />
    </div>
  )
}
