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
import { MultiSelect, type MultiSelectOption } from "@/components/multi-select"
import multiSelectCode from "@/components/multi-select.tsx?raw"

const SKILLS: MultiSelectOption[] = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
  { value: "motion", label: "Framer Motion" },
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "node", label: "Node.js" },
  { value: "postgres", label: "PostgreSQL" },
]

const multiSelectUsageCode = `import * as React from "react"
import { MultiSelect } from "@/components/multi-select"

const skills = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
]

export function Example() {
  const [value, setValue] = React.useState<string[]>(["react"])
  return <MultiSelect options={skills} value={value} onValueChange={setValue} placeholder="Pick your stack..." />
}`

const multiSelectProps = [
  { name: "options", type: "{ value: string; label: string }[]", default: "—" },
  { name: "value", type: "string[]", default: "—" },
  { name: "onValueChange", type: "(value: string[]) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select options..."' },
  { name: "searchPlaceholder", type: "string", default: '"Search..."' },
  { name: "emptyText", type: "string", default: '"No results found."' },
  { name: "maxVisible", type: "number", default: "2" },
  { name: "className", type: "string", default: "—" },
]

function MultiSelectDemo() {
  const [value, setValue] = React.useState<string[]>(["react", "typescript"])
  return (
    <div className="w-full max-w-sm">
      <MultiSelect options={SKILLS} value={value} onValueChange={setValue} placeholder="Pick your stack..." />
    </div>
  )
}

export function MultiSelectPage() {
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
            <BreadcrumbPage>Multi Select</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Multi Select"
        description="A searchable dropdown that keeps several choices. Picked options become chips in the trigger that slide in and out on one line and can be removed with their own X (or Backspace on the closed field); extras beyond maxVisible fold into a +N chip. The list stays open while you pick, shows a live selected count that rolls to each new number, and has a Select all / Clear all shortcut."
        component="multi-select"
        code={multiSelectCode}
        filename="components/multi-select.tsx"
        usageCode={multiSelectUsageCode}
        props={multiSelectProps}
        renderPreview={() => <MultiSelectDemo />}
      />
    </div>
  )
}
