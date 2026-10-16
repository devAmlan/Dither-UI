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
import { MorphSelect } from "@/components/ditherui/morph-select"
import morphSelectCode from "@/components/ditherui/morph-select.tsx?raw"

const morphSelectUsageCode = `import { MorphSelect } from "@/components/ditherui/morph-select"

const regions = [
  { label: "Frankfurt", value: "fra", group: "Europe" },
  { label: "Virginia", value: "iad", group: "Americas" },
  { label: "Singapore", value: "sin", group: "Asia" },
]

export function Example() {
  return <MorphSelect options={regions} placeholder="Pick a region" />
}`

const morphSelectProps = [
  { name: "options", type: "{ label: string; value: string; group?: string; description?: string; icon?: ReactNode }[]", default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Select..."' },
  { name: "openWidth", type: "number", default: "300" },
  { name: "align", type: '"start" | "end"', default: '"start"' },
  { name: "className", type: "string", default: "—" },
]

const regions = [
  { label: "Frankfurt", value: "fra", group: "Europe" },
  { label: "Virginia", value: "iad", group: "Americas" },
  { label: "Singapore", value: "sin", group: "Asia" },
]

/** Shared by the Select page and the standalone Morph Select page. */
export function MorphSelectSections() {
  return (
    <>
      <ComponentDocSection
        title="Morph Select"
        description="A select where the trigger itself morphs into the option list: one surface grows from button to a grouped, scrollable menu. Arrow keys, Enter, Escape and type-ahead work from the trigger. Options stagger in, a single highlight slides between them, and the chevron and checkmark spring."
        component="morph-select"
        code={morphSelectCode}
        filename="components/ditherui/morph-select.tsx"
        usageCode={morphSelectUsageCode}
        props={morphSelectProps}
        renderPreview={() => (
          <div className="flex w-full max-w-xl items-start gap-4">
            <MorphSelect options={regions} placeholder="Pick a region" />
            <MorphSelect options={regions} defaultValue="iad" />
          </div>
        )}
      />
    </>
  )
}

export function MorphSelectPage() {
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
            <BreadcrumbPage>Morph Select</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <MorphSelectSections />
      <ComponentGuide slug="morph-select" />
    </div>
  )
}
