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
import { RadioGroup, RadioGroupItem } from "@/components/ditherui/motion-radio-group"
import { Label } from "@/components/ui/label"
import radioGroupCode from "@/components/ditherui/motion-radio-group.tsx?raw"

const radioGroupUsageCode = `import { RadioGroup, RadioGroupItem } from "@/components/ditherui/motion-radio-group"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <RadioGroup defaultValue="monthly">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="monthly" id="monthly" />
        <Label htmlFor="monthly">Monthly</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="yearly" id="yearly" />
        <Label htmlFor="yearly">Yearly</Label>
      </div>
    </RadioGroup>
  )
}`

const radioGroupProps = [
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "disabled", type: "boolean", default: "false" },
]

export function RadioGroupPage() {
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
            <BreadcrumbPage>Radio Group</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Radio Group"
        description="The shadcn Radio Group with a filled dot that shares a layout id across items, so it glides from one option to the next instead of popping in place."
        component="radio-group"
        code={radioGroupCode}
        filename="components/ditherui/motion-radio-group.tsx"
        usageCode={radioGroupUsageCode}
        props={radioGroupProps}
        renderPreview={() => (
          <RadioGroup defaultValue="monthly" className="w-56">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="monthly" id="monthly" />
              <Label htmlFor="monthly">Monthly</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="yearly" id="yearly" />
              <Label htmlFor="yearly">Yearly ($, save 20%)</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="lifetime" id="lifetime" />
              <Label htmlFor="lifetime">Lifetime</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="disabled" id="disabled" disabled />
              <Label htmlFor="disabled">Disabled</Label>
            </div>
          </RadioGroup>
        )}
      />
      <ComponentGuide slug="radio-group" />
    </div>
  )
}
