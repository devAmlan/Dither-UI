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
import { Select } from "@/components/ditherui/motion-select"
import { Separator } from "@/components/ui/separator"
import { MorphSelectSections } from "@/pages/components/ditherui/morph-select"

const selectCode = `import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"

export type SelectOption = {
  label: string
  value: string
}

export type SelectProps = {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  className?: string
}

function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select...",
  className,
}: SelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const resolvedValue = value ?? internalValue
  const selected = options.find((o) => o.value === resolvedValue)

  function handleSelect(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={cn(
            "w-48 justify-between font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          {selected?.label ?? placeholder}
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {options.map((o) => (
          <DropdownMenuItem key={o.value} onSelect={() => handleSelect(o.value)}>
            <CheckIcon
              className={cn("size-3.5", o.value === resolvedValue ? "opacity-100" : "opacity-0")}
            />
            {o.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { Select }`

const selectUsageCode = `import { Select } from "@/components/ditherui/motion-select"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Remix", value: "remix" },
]

export function Example() {
  return <Select options={frameworks} placeholder="Select framework" />
}`

const selectProps = [
  { name: "options", type: "{ label: string; value: string }[]", default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select..."' },
  { name: "className", type: "string", default: "—" },
]

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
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
        description="A dropdown select built on the same animated dropdown menu as the prompt input's model picker, with a spring-driven open/close and a checkmark for the active option."
        component="select"
        code={selectCode}
        filename="components/ditherui/motion-select.tsx"
        usageCode={selectUsageCode}
        props={selectProps}
        renderPreview={() => (
          <div className="flex flex-col items-start gap-4">
            <Select options={frameworks} placeholder="Select framework" />
            <Select options={frameworks} defaultValue="vite" />
          </div>
        )}
      />

      <Separator />
      <MorphSelectSections />
    </div>
  )
}
