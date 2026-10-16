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
import { Select } from "@/components/ditherui/motion-select"
import { Separator } from "@/components/ui/separator"
import { MorphSelectSections } from "@/pages/components/ditherui/morph-select"
import selectCode from "@/components/ditherui/motion-select.tsx?raw"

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
      <ComponentGuide slug="select" />
    </div>
  )
}
