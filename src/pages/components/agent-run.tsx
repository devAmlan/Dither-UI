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
import { AgentRun, type AgentRunStep } from "@/components/agent-run"
import agentRunCode from "@/components/agent-run.tsx?raw"

const steps: AgentRunStep[] = [
  { id: "read", tool: "Read", target: "src/routes.tsx", output: "Read 364 lines" },
  { id: "search", tool: "Search", target: "createRoute usages", output: "14 matches in 2 files" },
  { id: "edit", tool: "Edit", target: "src/pages/docs.tsx", output: "+12 −3 lines" },
  { id: "test", tool: "Run", target: "pnpm lint && pnpm build", output: "Lint passed\nBuild passed in 4.2s" },
]

const agentRunUsageCode = `import { AgentRun } from "@/components/agent-run"

const steps = [
  { id: "read", tool: "Read", target: "src/routes.tsx", output: "Read 364 lines" },
  { id: "edit", tool: "Edit", target: "src/pages/docs.tsx", output: "+12 −3 lines" },
]

export function Example() {
  return <AgentRun name="Refactor agent" steps={steps} />
}`

const agentRunProps = [
  { name: "name", type: "string", default: "—" },
  { name: "steps", type: "AgentRunStep[]", default: "—" },
  { name: "stepMs", type: "number", default: "1400" },
  { name: "className", type: "string", default: "—" },
]

export function AgentRunPage() {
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
            <BreadcrumbPage>Agent Run</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Agent Run"
        description="A single agent run as a card: a pulsing avatar, a live status and timer, a progress line, and tool-call steps that spin, tick off and expand to show their output."
        component="agent-run"
        code={agentRunCode}
        filename="components/agent-run.tsx"
        usageCode={agentRunUsageCode}
        props={agentRunProps}
        renderPreview={() => <AgentRun name="Refactor agent" steps={steps} />}
      />
    </div>
  )
}
