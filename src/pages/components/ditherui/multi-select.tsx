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
import { MultiSelect, type MultiSelectOption } from "@/components/ditherui/multi-select"
import multiSelectCode from "@/components/ditherui/multi-select.tsx?raw"
import { MultiSelectBlur } from "@/components/ditherui/multi-select-blur"
import multiSelectBlurCode from "@/components/ditherui/multi-select-blur.tsx?raw"
import { Separator } from "@/components/ui/separator"

const SKILLS: MultiSelectOption[] = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
  { value: "motion", label: "Motion" },
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "node", label: "Node.js" },
  { value: "postgres", label: "PostgreSQL" },
]

const multiSelectUsageCode = `import * as React from "react"
import { MultiSelect } from "@/components/ditherui/multi-select"

const skills = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
]

export function Example() {
  const [value, setValue] = React.useState<string[]>(["react"])
  return <MultiSelect options={skills} value={value} onValueChange={setValue} placeholder="Pick your stack..." />
}`

const multiSelectBlurUsageCode = `import * as React from "react"
import { MultiSelectBlur } from "@/components/ditherui/multi-select-blur"

const skills = [
  { value: "react", label: "React" },
  { value: "typescript", label: "TypeScript" },
  { value: "tailwind", label: "Tailwind CSS" },
]

export function Example() {
  const [value, setValue] = React.useState<string[]>(["react"])
  return <MultiSelectBlur options={skills} value={value} onValueChange={setValue} placeholder="Pick your stack..." />
}`

const multiSelectProps = [
  { name: "options", type: "{ value: string; label: string }[]", default: "—" },
  { name: "value", type: "string[]", default: "—" },
  { name: "defaultValue", type: "string[]", default: "[]" },
  { name: "onValueChange", type: "(value: string[]) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select options..."' },
  { name: "searchPlaceholder", type: "string", default: '"Search..."' },
  { name: "emptyText", type: "string", default: '"No results found."' },
  { name: "maxVisible", type: "number", default: "2" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

function MultiSelectBlurDemo() {
  const [value, setValue] = React.useState<string[]>(["react"])
  return (
    <div className="w-full max-w-sm">
      <MultiSelectBlur options={SKILLS} value={value} onValueChange={setValue} placeholder="Pick your stack..." />
    </div>
  )
}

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
        filename="components/ditherui/multi-select.tsx"
        usageCode={multiSelectUsageCode}
        props={multiSelectProps}
        renderPreview={() => <MultiSelectDemo />}
      />

      <Separator />

      <ComponentDocSection
        title="Multi Select Blur"
        description="A second variety of Multi Select. The list blurs into focus as it opens over a frosted-glass panel, and the options melt in one by one. Checkboxes draw their tick, labels nudge when picked, and chips blur in and out of the trigger with a spinning remove button. The trigger glows while open, and the footer has a rolling count, Clear, and a Done button that closes the list."
        component="multi-select-blur"
        code={multiSelectBlurCode}
        filename="components/ditherui/multi-select-blur.tsx"
        usageCode={multiSelectBlurUsageCode}
        props={multiSelectProps}
        renderPreview={() => <MultiSelectBlurDemo />}
      />
      <ComponentGuide slug="multi-select" />
    </div>
  )
}
