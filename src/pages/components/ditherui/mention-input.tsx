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
import { MentionInput, type MentionSource } from "@/components/ditherui/motion-mention-input"
import mentionInputCode from "@/components/ditherui/motion-mention-input.tsx?raw"

const mentionInputUsageCode = `import { MentionInput } from "@/components/ditherui/motion-mention-input"

const sources = [
  {
    trigger: "@",
    items: [
      { id: "sofia", label: "Sofia Ramirez", description: "Design lead" },
      { id: "marcus", label: "Marcus Chen", description: "Engineering" },
    ],
  },
  {
    trigger: "#",
    items: [
      { id: "launch", label: "launch", description: "Dates and checklist", meta: "32" },
      { id: "design-crit", label: "design-crit", description: "Thursday critique", meta: "14" },
    ],
  },
]

export function Example() {
  return (
    <MentionInput
      sources={sources}
      placeholder="Type @ to mention or # for a channel"
      onChange={(value, mentions) => saveDraft(value, mentions)}
    />
  )
}`

const mentionInputProps = [
  { name: "sources", type: "MentionSource[]", default: "—" },
  { name: "placeholder", type: "string", default: "—" },
  { name: "onChange", type: "(value: string, mentions: Mention[]) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const Sources: MentionSource[] = [
  {
    trigger: "@",
    items: [
      { id: "sofia", avatar: "https://i.pravatar.cc/64?img=47", label: "Sofia Ramirez", description: "Design lead" },
      { id: "marcus", avatar: "https://i.pravatar.cc/64?img=12", label: "Marcus Chen", description: "Engineering" },
      { id: "jasmine", avatar: "https://i.pravatar.cc/64?img=32", label: "Jasmine Brooks", description: "Product" },
    ],
  },
  {
    trigger: "#",
    items: [
      { id: "launch", label: "launch", description: "Dates, owners, and the checklist", meta: "32" },
      { id: "design-crit", label: "design-crit", description: "Thursday critique", meta: "14" },
      { id: "frontend", label: "frontend", description: "Web app and design system", meta: "21" },
      { id: "general", label: "general", description: "Company wide", meta: "118" },
    ],
  },
]

export function MentionInputPage() {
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
            <BreadcrumbPage>Mention Input</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Mention Input"
        description="A single-line input that turns @people and #channels into inline chips. The suggestion menu springs in, items stagger, and a shared highlight slides between options as you arrow through them."
        component="mention-input"
        code={mentionInputCode}
        filename="components/ditherui/motion-mention-input.tsx"
        usageCode={mentionInputUsageCode}
        props={mentionInputProps}
        renderPreview={() => (
          <div className="w-full max-w-md pb-72">
            <MentionInput sources={Sources} placeholder="Type @ to mention or # for a channel" />
          </div>
        )}
      />
      <ComponentGuide slug="mention-input" />
    </div>
  )
}
