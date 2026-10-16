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
import { MotionCalendar } from "@/components/ditherui/motion-calendar"
import calendarCode from "@/components/ditherui/motion-calendar.tsx?raw"

const calendarUsageCode = `import { useState } from "react"
import { MotionCalendar } from "@/components/ditherui/motion-calendar"

export function Example() {
  const [today] = useState(() => new Date())
  const [value, setValue] = useState<Date | undefined>(today)

  return <MotionCalendar today={today} value={value} onValueChange={setValue} />
}`

const calendarProps = [
  { name: "today", type: "Date", default: "—" },
  { name: "value", type: "Date", default: "undefined" },
  { name: "defaultValue", type: "Date", default: "undefined" },
  { name: "onValueChange", type: "(date: Date) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

function CalendarPreview() {
  const [today] = useState(() => new Date())
  const [value, setValue] = useState<Date | undefined>(today)
  return <MotionCalendar today={today} value={value} onValueChange={setValue} />
}

export function CalendarPage() {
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
            <BreadcrumbPage>Calendar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Calendar"
        description="A month grid with a sliding selection highlight, directional month transitions and a today marker."
        component="calendar"
        code={calendarCode}
        filename="components/ditherui/motion-calendar.tsx"
        usageCode={calendarUsageCode}
        props={calendarProps}
        renderPreview={() => <CalendarPreview />}
      />
      <ComponentGuide slug="calendar" />
    </div>
  )
}
