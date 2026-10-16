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
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Combobox } from "@/components/ditherui/combobox"
import comboboxCode from "@/components/ditherui/combobox.tsx?raw"

const comboboxUsageCode = `import * as React from "react"
import { Combobox } from "@/components/ditherui/combobox"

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
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select..."' },
  { name: "searchPlaceholder", type: "string", default: '"Search..."' },
  { name: "emptyText", type: "string", default: '"No results found."' },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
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
        filename="components/ditherui/combobox.tsx"
        usageCode={comboboxUsageCode}
        props={comboboxProps}
        renderPreview={() => (
          <Combobox options={timezones} value={value} onValueChange={setValue} placeholder="Select timezone..." searchPlaceholder="Search timezone..." />
        )}
      />
      <ComponentGuide slug="combobox" />
    </div>
  )
}
