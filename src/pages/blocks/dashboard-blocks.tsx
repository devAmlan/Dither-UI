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

const hearthDashboardUsageCode = `import { HearthDashboard } from "@/components/hearth-dashboard"

export function Example() {
  return <HearthDashboard />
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
    </div>
  )
}
