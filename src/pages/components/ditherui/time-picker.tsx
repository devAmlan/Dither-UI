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
import { TimePicker, type TimeValue } from "@/components/ditherui/motion-time-picker"
import timePickerCode from "@/components/ditherui/motion-time-picker.tsx?raw"

const timePickerUsageCode = `import { useState } from "react"
import { TimePicker, type TimeValue } from "@/components/ditherui/motion-time-picker"

export function Example() {
  const [now] = useState(() => new Date())
  const [value, setValue] = useState<TimeValue | undefined>()

  return <TimePicker now={now} value={value} onValueChange={setValue} />
}`

const timePickerProps = [
  { name: "now", type: "Date", default: "—" },
  { name: "value", type: "{ hour: number; minute: number }", default: "undefined" },
  { name: "defaultValue", type: "{ hour: number; minute: number }", default: "undefined" },
  { name: "onValueChange", type: "(time: TimeValue) => void", default: "—" },
  { name: "placeholder", type: "string", default: '"Pick a time"' },
  { name: "className", type: "string", default: "—" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
]

function TimePickerPreview() {
  const [now] = useState(() => new Date())
  const [value, setValue] = useState<TimeValue | undefined>()
  return <TimePicker now={now} value={value} onValueChange={setValue} />
}

export function TimePickerPage() {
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
            <BreadcrumbPage>Time Picker</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Time Picker"
        description="The Date Picker's sibling: the same Popover and Button, with the hour, minute and AM/PM in the trigger rolling independently when they change. The panel reuses the calendar's pop-and-ripple selection on every cell, has a Now shortcut, and closes shortly after the minute is picked."
        component="time-picker"
        code={timePickerCode}
        filename="components/ditherui/motion-time-picker.tsx"
        usageCode={timePickerUsageCode}
        props={timePickerProps}
        renderPreview={() => <TimePickerPreview />}
      />
      <ComponentGuide slug="time-picker" />
    </div>
  )
}
