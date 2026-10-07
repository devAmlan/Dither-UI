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
import { EmptyState } from "@/components/empty-state"
import emptyStateCode from "@/components/empty-state.tsx?raw"

const emptyStateUsageCode = `import { EmptyState } from "@/components/empty-state"

export function Example() {
  return <EmptyState />
}`

const emptyStateProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function EmptyStateBlocksPage() {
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
            <BreadcrumbPage>Empty State Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Empty State Blocks</h1>
        <p className="text-muted-foreground">
          What users see when there is nothing to show yet — turn a dead end into a next step.
        </p>
      </div>

      <ComponentDocSection
        title="Empty State"
        description="A friendly placeholder for empty screens with three scenarios (no projects, no search results, inbox zero). A sliding-pill switcher picks the scenario; the content crossfades, then an isometric figure, title, copy, and call-to-action cascade in with a staggered spring. Each scenario has its own figure — an empty tile with a dashed cube waiting to land, a grid of empty slots under a magnifying glass, an empty inbox tray with a green check — that drops in piece by piece and then floats gently. The CTA is the shared MotionButton with hover and press feedback. Needs components/empty-state-figures.tsx alongside."
        component="empty-state"
        code={emptyStateCode}
        filename="components/empty-state.tsx"
        usageCode={emptyStateUsageCode}
        props={emptyStateProps}
        renderPreview={() => <EmptyState />}
      />
    </div>
  )
}
