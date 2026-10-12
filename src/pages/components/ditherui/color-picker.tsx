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
import { ColorPicker } from "@/components/ditherui/motion-color-picker"
import colorPickerCode from "@/components/ditherui/motion-color-picker.tsx?raw"

const colorPickerUsageCode = `import * as React from "react"
import { ColorPicker } from "@/components/ditherui/motion-color-picker"

export function Example() {
  const [color, setColor] = React.useState("#8b5cf6")

  return <ColorPicker label="Brand color" value={color} onValueChange={setColor} />
}`

const colorPickerProps = [
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "first swatch" },
  { name: "onValueChange", type: "(hex: string) => void", default: "—" },
  { name: "label", type: "string", default: "—" },
  { name: "swatches", type: "readonly string[]", default: "DefaultSwatches" },
  { name: "align", type: '"start" | "center" | "end"', default: '"end"' },
  { name: "disabled", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const CustomSwatches = ["#0ea5e9", "#6366f1", "#d946ef", "#f43f5e", "#84cc16", "#eab308"] as const

function ColorPickerPreview() {
  const [brand, setBrand] = React.useState("#8b5cf6")
  const [accent, setAccent] = React.useState("#22c55e")

  return (
    <div className="flex w-72 flex-col gap-4">
      <div className="space-y-1 rounded-xl border bg-card p-3">
        <ColorPicker label="Brand color" value={brand} onValueChange={setBrand} />
        <ColorPicker label="Custom swatches" value={accent} onValueChange={setAccent} swatches={CustomSwatches} />
        <ColorPicker label="Disabled" value="#a3a3a3" onValueChange={() => undefined} disabled />
      </div>
      <div
        className="flex h-20 items-center justify-center rounded-xl border text-sm font-medium text-white transition-colors"
        style={{ background: "linear-gradient(135deg, " + brand + ", " + accent + ")" }}
      >
        Live preview
      </div>
    </div>
  )
}

export function ColorPickerPage() {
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
            <BreadcrumbPage>Color Picker</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Color Picker"
        description="A swatch-and-hex row that unfolds into a picker: a draggable saturation and brightness field, a hue bar, a hex input and preset swatches. Thumbs spring up under your finger, the selected swatch ring slides between swatches, and everything works from the keyboard (arrow keys, Shift for bigger steps). Needs the Morph Popover."
        component="color-picker"
        code={colorPickerCode}
        filename="components/ditherui/motion-color-picker.tsx"
        usageCode={colorPickerUsageCode}
        props={colorPickerProps}
        renderPreview={() => <ColorPickerPreview />}
      />
    </div>
  )
}
