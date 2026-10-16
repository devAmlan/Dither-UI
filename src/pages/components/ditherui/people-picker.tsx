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
import { MorphPeoplePicker } from "@/components/ditherui/morph-people-picker"
import morphPeoplePickerCode from "@/components/ditherui/morph-people-picker.tsx?raw"

const morphPeoplePickerUsageCode = `import { MorphPeoplePicker } from "@/components/ditherui/morph-people-picker"

const people = [
  { id: "ava", name: "Ava Chen", role: "Design lead" },
  { id: "marco", name: "Marco Rossi", role: "Backend" },
]

export function Example() {
  return <MorphPeoplePicker people={people} onConfirm={(ids) => requestReview(ids)} />
}`

const morphPeoplePickerProps = [
  { name: "people", type: "{ id: string; name: string; role: string }[]", default: "five sample people" },
  { name: "triggerLabel", type: "string", default: '"Request review"' },
  { name: "panelTitle", type: "string", default: '"Pick reviewers"' },
  { name: "confirmLabel", type: "string", default: '"Send request"' },
  { name: "doneLabel", type: "string", default: '"Request sent"' },
  { name: "onConfirm", type: "(ids: string[]) => void", default: "—" },
  { name: "value", type: "string[]", default: "—" },
  { name: "defaultValue", type: "string[]", default: "[]" },
  { name: "onValueChange", type: "(ids: string[]) => void", default: "—" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function PeoplePickerPage() {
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
            <BreadcrumbPage>People Picker</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="People Picker"
        description="A Request review pill that morphs into a Pick reviewers panel: one surface grows from the button into the card and folds back. Picking someone sends a copy of their avatar flying from the list up into the header pill while their profile stays in its row; the header shows the first three and folds the rest into a +N chip, and un-picking sends the copy back, while a count badge on Send request rolls to each new number. Confirming shows Request sent and the panel folds back into the pill. Every label is a prop, so the same picker can assign, share or invite. Escape or the X closes it."
        component="morph-people-picker"
        code={morphPeoplePickerCode}
        filename="components/ditherui/morph-people-picker.tsx"
        usageCode={morphPeoplePickerUsageCode}
        props={morphPeoplePickerProps}
        renderPreview={() => <MorphPeoplePicker />}
      />
      <ComponentGuide slug="people-picker" />
    </div>
  )
}
