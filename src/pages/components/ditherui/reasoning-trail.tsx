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
import { ReasoningTrail } from "@/components/ditherui/reasoning-trail"
import reasoningTrailCode from "@/components/ditherui/reasoning-trail.tsx?raw"

const reasoningTrailUsageCode = `import { ReasoningTrail } from "@/components/ditherui/reasoning-trail"

export function Example() {
  return (
    <ReasoningTrail
      stepMs={1800}
      steps={[
        { id: "understand", label: "Understanding the question", detail: "…" },
        { id: "search", label: "Searching the web", results: [{ domain: "nature.com", title: "…" }] },
        { id: "visuals", label: "Reviewing references", images: ["from-sky-400/40 to-violet-400/40"] },
      ]}
    />
  )
}`

const reasoningTrailProps = [
  { name: "steps", type: "{ id: string; label: string; detail?: string; results?: { domain: string; title: string }[]; images?: string[] }[]", default: "sample steps" },
  { name: "stepMs", type: "number", default: "1800" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "true" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function ReasoningTrailPage() {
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
            <BreadcrumbPage>Reasoning Trail</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Reasoning Trail"
        description="A collapsible view of an AI's reasoning. While it works, the header shows the dithered thinking orb beside a shimmering 'Thinking…'; steps then appear one at a time on a vertical rail — each node pulses while active and turns into a check as its connecting line fills in. A step can carry a short note, search-result chips that pop in with a stagger, or image tiles. When the last step lands, the orb gives way to a check and 'Reasoned in N steps', the trail auto-collapses to keep the chat tidy, and a replay button appears. Collapse and expand the whole trail with the header."
        component="reasoning-trail"
        code={reasoningTrailCode}
        filename="components/ditherui/reasoning-trail.tsx"
        usageCode={reasoningTrailUsageCode}
        props={reasoningTrailProps}
        renderPreview={() => <ReasoningTrail />}
      />
      <ComponentGuide slug="reasoning-trail" />
    </div>
  )
}
