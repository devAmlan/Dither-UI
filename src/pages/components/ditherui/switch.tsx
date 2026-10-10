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
import { Switch } from "@/components/ditherui/motion-switch"
import { Label } from "@/components/ui/label"

const switchCode = `import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}

function Switch({
  className,
  size = "default",
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked ?? false)
  const resolvedChecked = checked ?? internalChecked

  function handleCheckedChange(next: boolean) {
    setInternalChecked(next)
    onCheckedChange?.(next)
  }

  const travel = size === "sm" ? 8 : 16

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      checked={resolvedChecked}
      onCheckedChange={handleCheckedChange}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/50 enabled:active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
        size === "sm" ? "h-3.5 w-6" : "h-5 w-9",
        resolvedChecked ? "bg-primary" : "bg-input",
        className
      )}
      {...props}
    >
      <motion.span
        data-slot="switch-thumb"
        animate={{ x: resolvedChecked ? travel : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-sm",
          size === "sm" ? "size-3" : "size-4"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }`

const switchUsageCode = `import { Switch } from "@/components/ditherui/motion-switch"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane-mode" defaultChecked />
      <Label htmlFor="airplane-mode">Airplane mode</Label>
    </div>
  )
}`

const switchProps = [
  { name: "checked", type: "boolean", default: "—" },
  { name: "defaultChecked", type: "boolean", default: "false" },
  { name: "onCheckedChange", type: "(checked: boolean) => void", default: "—" },
  { name: "size", type: '"sm" | "default"', default: '"default"' },
  { name: "disabled", type: "boolean", default: "false" },
]

export function SwitchPage() {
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
            <BreadcrumbPage>Switch</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Switch"
        description="The shadcn Switch with a spring-driven thumb instead of a CSS transition, for a snappier, slightly bouncy toggle — plus a press-down squish on tap and a smoother track color fade."
        component="switch"
        code={switchCode}
        filename="components/ditherui/motion-switch.tsx"
        usageCode={switchUsageCode}
        props={switchProps}
        renderPreview={() => (
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <Switch id="airplane-mode" defaultChecked />
              <Label htmlFor="airplane-mode">Airplane mode</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="wifi" />
              <Label htmlFor="wifi">Wi-Fi</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="small" size="sm" defaultChecked />
              <Label htmlFor="small">Small size</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="disabled" defaultChecked disabled />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
          </div>
        )}
      />
    </div>
  )
}
