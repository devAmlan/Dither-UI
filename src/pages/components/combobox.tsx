import * as React from "react"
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
import { Combobox } from "@/components/combobox"

const comboboxCode = `import * as React from "react"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MorphPopover, MorphPopoverTrigger, MorphPopoverContent } from "@/components/popover-morph"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/motion-command"

export type ComboboxOption = { value: string; label: string }

function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  className,
}: {
  options: ComboboxOption[]
  value?: string
  onValueChange: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const selected = options.find((option) => option.value === value)

  return (
    <MorphPopover open={open} onOpenChange={setOpen}>
      <MorphPopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "flex h-9 w-64 items-center justify-between rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
            className
          )}
        >
          <span className={cn(!selected && "text-muted-foreground")}>{selected?.label ?? placeholder}</span>
          <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
        </button>
      </MorphPopoverTrigger>
      <MorphPopoverContent className="w-64 p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  data-checked={option.value === value}
                  onSelect={() => {
                    onValueChange(option.value)
                    setOpen(false)
                  }}
                >
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </MorphPopoverContent>
    </MorphPopover>
  )
}

export { Combobox }`

const comboboxUsageCode = `import * as React from "react"
import { Combobox } from "@/components/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "remix", label: "Remix" },
]

export function Example() {
  const [value, setValue] = React.useState("")
  return <Combobox options={frameworks} value={value} onValueChange={setValue} placeholder="Select framework..." />
}`

const comboboxProps = [
  { name: "options", type: "{ value: string; label: string }[]", default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select..."' },
  { name: "searchPlaceholder", type: "string", default: '"Search..."' },
  { name: "emptyText", type: "string", default: '"No results found."' },
]

const timezones = [
  { value: "utc", label: "UTC" },
  { value: "et", label: "Eastern Time (ET)" },
  { value: "ct", label: "Central Time (CT)" },
  { value: "mt", label: "Mountain Time (MT)" },
  { value: "pt", label: "Pacific Time (PT)" },
  { value: "cet", label: "Central European Time (CET)" },
  { value: "ist", label: "India Standard Time (IST)" },
  { value: "jst", label: "Japan Standard Time (JST)" },
]

export function ComboboxPage() {
  const [value, setValue] = React.useState("pt")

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
            <BreadcrumbPage>Combobox</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Combobox"
        description="A searchable select for lists too long to scan by eye — timezones, countries, models — built on the same morphing popover shell as Popover, with the selected row checked automatically."
        component="combobox"
        code={comboboxCode}
        filename="components/combobox.tsx"
        usageCode={comboboxUsageCode}
        props={comboboxProps}
        renderPreview={() => (
          <Combobox options={timezones} value={value} onValueChange={setValue} placeholder="Select timezone..." searchPlaceholder="Search timezone..." />
        )}
      />
    </div>
  )
}
