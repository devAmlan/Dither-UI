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
import { RadioGroup, RadioGroupItem } from "@/components/ditherui/motion-radio-group"
import { Label } from "@/components/ui/label"

const radioGroupCode = `import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const RadioGroupValueContext = React.createContext<string | undefined>(undefined)

function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const activeValue = value ?? internalValue

  function handleValueChange(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      value={activeValue}
      onValueChange={handleValueChange}
      className={cn("grid gap-2", className)}
      {...props}
    >
      <RadioGroupValueContext.Provider value={activeValue}>{children}</RadioGroupValueContext.Provider>
    </RadioGroupPrimitive.Root>
  )
}

function RadioGroupItem({
  className,
  value,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  const activeValue = React.useContext(RadioGroupValueContext)
  const isChecked = activeValue === value

  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      value={value}
      className={cn(
        "relative flex size-5 shrink-0 items-center justify-center rounded-full border outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
        isChecked ? "border-primary" : "border-input dark:bg-input/30",
        className
      )}
      {...props}
    >
      {isChecked && (
        <motion.span
          layoutId="radio-group-fill"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute inset-0 rounded-full bg-primary"
        />
      )}
      {isChecked && <span className="relative z-10 size-2.5 rounded-full bg-primary-foreground" />}
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }`

const radioGroupUsageCode = `import { RadioGroup, RadioGroupItem } from "@/components/ditherui/motion-radio-group"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <RadioGroup defaultValue="monthly">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="monthly" id="monthly" />
        <Label htmlFor="monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="yearly" id="yearly" />
        <Label htmlFor="yearly">Yearly</Label>
      </div>
    </RadioGroup>
  )
}`

const radioGroupProps = [
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "disabled", type: "boolean", default: "false" },
]

export function RadioGroupPage() {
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
            <BreadcrumbPage>Radio Group</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Radio Group"
        description="The shadcn Radio Group with a filled dot that shares a layout id across items, so it glides from one option to the next instead of popping in place."
        component="radio-group"
        code={radioGroupCode}
        filename="components/ditherui/motion-radio-group.tsx"
        usageCode={radioGroupUsageCode}
        props={radioGroupProps}
        renderPreview={() => (
          <RadioGroup defaultValue="monthly" className="w-56">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="monthly" id="monthly" />
              <Label htmlFor="monthly">Monthly</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="yearly" id="yearly" />
              <Label htmlFor="yearly">Yearly ($, save 20%)</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="lifetime" id="lifetime" />
              <Label htmlFor="lifetime">Lifetime</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="disabled" id="disabled" disabled />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
          </RadioGroup>
        )}
      />
    </div>
  )
}
