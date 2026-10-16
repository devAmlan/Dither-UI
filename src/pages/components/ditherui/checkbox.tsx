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
import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { Label } from "@/components/ui/label"

const checkboxCode = `import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root>

function Checkbox({
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = React.useState<boolean | "indeterminate">(
    defaultChecked ?? false
  )
  const resolvedChecked = checked ?? internalChecked

  function handleCheckedChange(next: boolean | "indeterminate") {
    setInternalChecked(next)
    onCheckedChange?.(next)
  }

  return (
    <CheckboxPrimitive.Root asChild checked={resolvedChecked} onCheckedChange={handleCheckedChange} {...props}>
      <motion.button
        data-slot="checkbox"
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "peer flex size-5 shrink-0 items-center justify-center rounded-md border border-input bg-transparent text-current outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
          className
        )}
      >
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          forceMount
          className="flex items-center justify-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            {resolvedChecked !== false && (
              <motion.span
                key={resolvedChecked === "indeterminate" ? "indeterminate" : "checked"}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 600, damping: 20 }}
                className="flex items-center justify-center"
              >
                {resolvedChecked === "indeterminate" ? (
                  <MinusIcon className="size-3.5" />
                ) : (
                  <CheckIcon className="size-3.5" />
                )}
              </motion.span>
            )}
          </AnimatePresence>
        </CheckboxPrimitive.Indicator>
      </motion.button>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }`

const checkboxUsageCode = `import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" defaultChecked />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  )
}`

const checkboxProps = [
  { name: "checked", type: 'boolean | "indeterminate"', default: "—" },
  { name: "defaultChecked", type: 'boolean | "indeterminate"', default: "false" },
  { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void', default: "—" },
  { name: "disabled", type: "boolean", default: "false" },
]

export function CheckboxPage() {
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
            <BreadcrumbPage>Checkbox</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Checkbox"
        description="The shadcn Checkbox with a spring pop between checked, unchecked, and indeterminate states via Motion."
        component="checkbox"
        code={checkboxCode}
        filename="components/ditherui/motion-checkbox.tsx"
        usageCode={checkboxUsageCode}
        props={checkboxProps}
        renderPreview={() => (
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <Checkbox id="terms" defaultChecked />
              <Label htmlFor="terms">Accept terms and conditions</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="updates" />
              <Label htmlFor="updates">Email me product updates</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="select-all" defaultChecked="indeterminate" />
              <Label htmlFor="select-all">Select all (partial)</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="disabled" defaultChecked disabled />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
          </div>
        )}
      />
      <ComponentGuide slug="checkbox" />
    </div>
  )
}
