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
import { HearthDashboard } from "@/components/hearth-dashboard"
import hearthDashboardCode from "@/components/hearth-dashboard.tsx?raw"
import { AgentOpsDashboard } from "@/components/agent-ops-dashboard"
import agentOpsDashboardCode from "@/components/agent-ops-dashboard.tsx?raw"
import { Separator } from "@/components/ui/separator"

const hearthDashboardUsageCode = `import { HearthDashboard } from "@/components/hearth-dashboard"

export function Example() {
  return <HearthDashboard />
}`

const agentOpsDashboardUsageCode = `import { AgentOpsDashboard } from "@/components/agent-ops-dashboard"

export function Example() {
  return <AgentOpsDashboard />
}`

const hearthDashboardProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function DashboardBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard Blocks</h1>
        <p className="text-muted-foreground">Full-page app shells built from the existing components.</p>
      </div>

      <ComponentDocSection
        title="Hearth Life OS Dashboard"
        description="A minimal Life OS dashboard for goals and daily planning: clean monospace type throughout, and a soft hero where layered mountains rise in over a gently floating sun. Category tabs filter the Active Targets, whose line charts draw themselves and bar charts grow; Life Pillars, Quick Stats and the Vision Board cascade in. Sample copy is for Hearth, a fictional app — swap in your own."
        component="hearth-dashboard"
        fullWidth
        code={hearthDashboardCode}
        filename="components/hearth-dashboard.tsx"
        usageCode={hearthDashboardUsageCode}
        props={hearthDashboardProps}
        renderPreview={() => <HearthDashboard />}
      />

      <Separator />

      <ComponentDocSection
        title="Agent Ops Dashboard"
        description="An operations dashboard for a fleet of AI agents. A 24h / 7d / 30d switch re-counts the stat cards, redraws the token-usage area chart and regrows the bars. The grouped bar chart puts each agent's succeeded (solid blue) and escalated (hatched coral) runs side by side — hover a pair for exact counts, or click the legend to hide a series and watch its bars collapse. Needs lib/agent-ops-data.ts, components/agent-ops-charts.tsx and components/agent-ops-roster.tsx alongside; sample data is fictional."
        component="agent-ops-dashboard"
        fullWidth
        code={agentOpsDashboardCode}
        filename="components/agent-ops-dashboard.tsx"
        usageCode={agentOpsDashboardUsageCode}
        props={hearthDashboardProps}
        renderPreview={() => <AgentOpsDashboard />}
      />
    </div>
  )
}
