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
import { AiChartCard } from "@/components/ditherui/ai-chart-card"
import aiChartCardCode from "@/components/ditherui/ai-chart-card.tsx?raw"

const aiChartCardUsageCode = `import { AiChartCard } from "@/components/ditherui/ai-chart-card"

export function Example() {
  return <AiChartCard prompt="Show me signups over time" />
}`

const aiChartCardProps = [
  { name: "prompt", type: "string", default: '"Show me signups over time"' },
  { name: "ranges", type: "{ key: string; label: string; data: { label: string; value: number }[]; insight: string }[]", default: "Week / Month / Quarter sample data" },
  { name: "range", type: "string", default: "—" },
  { name: "defaultRange", type: "string", default: "first range key" },
  { name: "onRangeChange", type: "(key: string) => void", default: "—" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function AiChartCardPage() {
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
            <BreadcrumbPage>AI Chart Card</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="AI Chart Card"
        description="A chart an agent drew in answer to a prompt. The prompt sits in a pill on top next to a sliding Week / Month / Quarter switch. Each change (or Regenerate) shows a dithered loader cycling status lines, then crossfades to a dither bar chart that grows in, with a one-line takeaway fading in beneath it."
        component="ai-chart-card"
        code={aiChartCardCode}
        filename="components/ditherui/ai-chart-card.tsx"
        usageCode={aiChartCardUsageCode}
        props={aiChartCardProps}
        renderPreview={() => <AiChartCard />}
      />
      <ComponentGuide slug="ai-chart-card" />
    </div>
  )
}
