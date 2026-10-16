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
import { SplitButton, type SplitButtonOption } from "@/components/ditherui/motion-split-button"
import splitButtonCode from "@/components/ditherui/motion-split-button.tsx?raw"

const splitButtonUsageCode = `import * as React from "react"
import { SplitButton } from "@/components/ditherui/motion-split-button"

const options = [
  { value: "merge", label: "Merge", description: "Add all commits to the base branch" },
  { value: "squash", label: "Squash and merge", description: "Combine commits into one" },
  { value: "rebase", label: "Rebase and merge", description: "Replay commits onto the base" },
]

export function Example() {
  const [method, setMethod] = React.useState("merge")

  return <SplitButton options={options} value={method} onValueChange={setMethod} onAction={(value) => console.info(value)} />
}`

const splitButtonProps = [
  { name: "options", type: "readonly SplitButtonOption[]", default: "required" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "first option" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "onAction", type: "(value: string) => void", default: "required" },
  { name: "variant", type: '"default" | "outline" | "secondary"', default: '"default"' },
  { name: "align", type: '"start" | "center" | "end"', default: '"end"' },
  { name: "disabled", type: "boolean", default: "false" },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
  { name: "loading", type: "boolean", default: "false" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const MergeOptions: readonly SplitButtonOption[] = [
  { value: "merge", label: "Merge", description: "Add all commits to the base branch" },
  { value: "squash", label: "Squash and merge", description: "Combine commits into one" },
  { value: "rebase", label: "Rebase and merge", description: "Replay commits onto the base" },
]

function SplitButtonPreview() {
  const [method, setMethod] = React.useState(MergeOptions[0].value)
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col items-center gap-3">
      <SplitButton options={MergeOptions} value={method} onValueChange={setMethod} onAction={setLast} />
      <p className="h-4 text-xs text-muted-foreground">{last ? "Ran: " + last : "Press the main button"}</p>
    </div>
  )
}

export function SplitButtonPage() {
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
            <BreadcrumbPage>Split Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Split Button"
        description="A primary action joined to a menu of alternatives. Pick an option and the main button relabels with a quick crossfade; the menu unfolds out of the chevron with a morph while the options blur into focus, the selection highlight slides between rows and the check springs in. Needs the Morph Popover."
        component="split-button"
        code={splitButtonCode}
        filename="components/ditherui/motion-split-button.tsx"
        usageCode={splitButtonUsageCode}
        props={splitButtonProps}
        renderPreview={() => <SplitButtonPreview />}
      />
      <ComponentGuide slug="split-button" />
    </div>
  )
}
