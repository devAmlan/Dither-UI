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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ditherui/motion-tooltip"
import { MotionButton } from "@/components/ditherui/motion-button"

const tooltipCode = `import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"

export { TooltipProvider } from "@/components/ui/tooltip"

const TooltipOpenContext = React.createContext(false)

function Tooltip({
  open,
  defaultOpen,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <TooltipOpenContext.Provider value={isOpen}>
      <TooltipPrimitive.Root data-slot="tooltip" open={isOpen} onOpenChange={handleOpenChange} {...props} />
    </TooltipOpenContext.Provider>
  )
}

function TooltipTrigger(props: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  const isOpen = React.useContext(TooltipOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <TooltipPrimitive.Portal forceMount>
          <TooltipPrimitive.Content asChild sideOffset={sideOffset} forceMount {...props}>
            <motion.div
              data-slot="tooltip-content"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className={cn(
                "z-50 w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) rounded-md bg-foreground px-3 py-1.5 text-xs text-background",
                className
              )}
            >
              {children}
              <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" />
            </motion.div>
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent }`

const tooltipUsageCode = `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ditherui/motion-tooltip"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <MotionButton variant="outline">Hover me</MotionButton>
        </TooltipTrigger>
        <TooltipContent>Saved 2 minutes ago</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`

const tooltipProps = [
  { name: "delayDuration", type: "number", default: "0 (on TooltipProvider)" },
  { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"' },
  { name: "sideOffset", type: "number", default: "6" },
]

export function TooltipPage() {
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
            <BreadcrumbPage>Tooltip</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Tooltip"
        description="A fast spring pop instead of the default CSS fade — small enough and frequent enough that the motion has to be instant, not a production."
        component="tooltip"
        code={tooltipCode}
        filename="components/ditherui/motion-tooltip.tsx"
        usageCode={tooltipUsageCode}
        props={tooltipProps}
        renderPreview={() => (
          <TooltipProvider>
            <div className="flex items-center gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <MotionButton variant="outline">Hover me</MotionButton>
                </TooltipTrigger>
                <TooltipContent>Saved 2 minutes ago</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <MotionButton variant="outline">Top</MotionButton>
                </TooltipTrigger>
                <TooltipContent side="top">Runs on the edge</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        )}
      />
    </div>
  )
}
