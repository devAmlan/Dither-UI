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
import { AgentInlineDiff, type DiffLine } from "@/components/ditherui/agent-inline-diff"
import agentInlineDiffCode from "@/components/ditherui/agent-inline-diff.tsx?raw"

const agentInlineDiffUsageCode = `import { AgentInlineDiff, type DiffLine } from "@/components/ditherui/agent-inline-diff"

const lines: DiffLine[] = [
  { type: "context", content: "function total(items: Item[]) {" },
  { type: "remove", content: "  return items.reduce((sum, i) => sum + i.price, 0)" },
  { type: "add", content: "  return items.reduce((sum, i) => sum + i.price * i.qty, 0)" },
  { type: "context", content: "}" },
]

export function Example() {
  return <AgentInlineDiff lines={lines} lang="ts" filename="src/lib/total.ts" />
}`

const agentInlineDiffProps = [
  { name: "lines", type: "DiffLine[]", default: "—" },
  { name: "lang", type: "string", default: '"tsx"' },
  { name: "filename", type: "string", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const demoLines: DiffLine[] = [
  { type: "context", content: "export function formatPrice(cents: number) {" },
  { type: "remove", content: "  return `$${(cents / 100).toFixed(2)}`" },
  { type: "add", content: "  const value = (cents / 100).toFixed(2)" },
  { type: "add", content: "  return new Intl.NumberFormat(\"en-US\", {" },
  { type: "add", content: "    style: \"currency\"," },
  { type: "add", content: "    currency: \"USD\"," },
  { type: "add", content: "  }).format(Number(value))" },
  { type: "context", content: "}" },
]

export function AgentInlineDiffPage() {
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
            <BreadcrumbPage>Inline Diff</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Inline Diff"
        description="Shows an agent's proposed code change as a colored inline diff — added and removed lines stagger in on mount, syntax highlighting comes from the shared Shiki highlighter, and Accept/Reject controls resolve the diff with an animated state change."
        component="agent-inline-diff"
        code={agentInlineDiffCode}
        filename="components/ditherui/agent-inline-diff.tsx"
        usageCode={agentInlineDiffUsageCode}
        props={agentInlineDiffProps}
        renderPreview={() => (
          <div className="w-full max-w-lg">
            <AgentInlineDiff lines={demoLines} lang="ts" filename="src/lib/format-price.ts" />
          </div>
        )}
      />
      <ComponentGuide slug="agent-inline-diff" />
    </div>
  )
}
