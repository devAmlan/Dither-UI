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
import { Switch } from "@/components/ditherui/motion-switch"
import { Label } from "@/components/ui/label"
import switchCode from "@/components/ditherui/motion-switch.tsx?raw"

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
      <ComponentGuide slug="switch" />
    </div>
  )
}
