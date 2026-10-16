import { useState } from "react"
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
import { DatePicker } from "@/components/ditherui/motion-date-picker"
import datePickerCode from "@/components/ditherui/motion-date-picker.tsx?raw"

const datePickerUsageCode = `import { useState } from "react"
import { DatePicker } from "@/components/ditherui/motion-date-picker"

export function Example() {
  const [today] = useState(() => new Date())
  const [value, setValue] = useState<Date | undefined>()

  return <DatePicker today={today} value={value} onValueChange={setValue} />
}`

const datePickerProps = [
  { name: "today", type: "Date", default: "—" },
  { name: "value", type: "Date", default: "undefined" },
  { name: "defaultValue", type: "Date", default: "undefined" },
  { name: "onValueChange", type: "(date: Date) => void", default: "—" },
  { name: "placeholder", type: "string", default: "Pick a date" },
  { name: "className", type: "string", default: "—" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
]

function DatePickerPreview() {
  const [today] = useState(() => new Date())
  const [value, setValue] = useState<Date | undefined>()
  return <DatePicker today={today} value={value} onValueChange={setValue} />
}

export function DatePickerPage() {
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
            <BreadcrumbPage>Date Picker</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Date Picker"
        description="A shadcn Popover and Button wrapping the animated calendar. Picking a day closes the popover."
        component="date-picker"
        code={datePickerCode}
        filename="components/ditherui/motion-date-picker.tsx"
        usageCode={datePickerUsageCode}
        props={datePickerProps}
        renderPreview={() => <DatePickerPreview />}
      />
      <ComponentGuide slug="date-picker" />
    </div>
  )
}
