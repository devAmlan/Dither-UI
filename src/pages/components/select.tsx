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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/motion-select"

const selectCode = `import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { motion } from "framer-motion"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export {
  SelectGroup,
  SelectValue,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from "@/components/ui/select"

const SelectOpenContext = React.createContext(false)

function Select({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <SelectPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <SelectOpenContext.Provider value={isOpen}>{children}</SelectOpenContext.Provider>
    </SelectPrimitive.Root>
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  const open = React.useContext(SelectOpenContext)

  return (
    <SelectPrimitive.Trigger asChild {...props}>
      <motion.button
        data-slot="select-trigger"
        data-size={size}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "flex w-fit items-center justify-between gap-1.5 rounded-lg border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-muted-foreground data-[size=default]:h-8 data-[size=sm]:h-7 dark:bg-input/30 dark:hover:bg-input/50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
          className
        )}
      >
        {children}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="flex items-center justify-center"
        >
          <ChevronDownIcon className="size-4 text-muted-foreground" />
        </motion.span>
      </motion.button>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  const open = React.useContext(SelectOpenContext)

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        forceMount
        position={position}
        align={align}
        sideOffset={sideOffset}
        className="z-50 outline-none"
        {...props}
      >
        <motion.div
          data-slot="select-content"
          initial={false}
          animate={open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transformOrigin: "var(--radix-select-content-transform-origin)",
            pointerEvents: open ? "auto" : "none",
          }}
          className={cn(
            "relative max-h-(--radix-select-content-available-height) min-w-36 overflow-x-hidden overflow-y-auto rounded-lg border bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10",
            className
          )}
        >
          <SelectPrimitive.Viewport
            className={cn(
              "p-1",
              position === "popper" &&
                "h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width)"
            )}
          >
            {children}
          </SelectPrimitive.Viewport>
        </motion.div>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

export { Select, SelectTrigger, SelectContent }
`

const selectUsageCode = `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/motion-select"

export function Example() {
  return (
    <Select defaultValue="mango">
      <SelectTrigger className="w-44">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="mango">Mango</SelectItem>
          <SelectItem value="peach">Peach</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}`

const selectProps = [
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "value / defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
]

export function SelectPage() {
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
            <BreadcrumbPage>Select</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Select"
        description="A dropdown select built on Radix's Select primitive, with a spring-driven chevron and a Framer Motion open/close animation on the menu."
        component="select"
        code={selectCode}
        filename="components/motion-select.tsx"
        usageCode={selectUsageCode}
        props={selectProps}
        renderPreview={() => (
          <Select defaultValue="mango">
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="mango">Mango</SelectItem>
                <SelectItem value="peach">Peach</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
    </div>
  )
}
