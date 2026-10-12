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
import { AgentThinking } from "@/components/ditherui/agent-thinking"
import agentThinkingCode from "@/components/ditherui/agent-thinking.tsx?raw"
import { demoSources, demoSteps } from "@/lib/agent-thinking-demo"

const agentThinkingUsageCode = `import { AgentThinking } from "@/components/ditherui/agent-thinking"

const sources = [
  { id: "notion", label: "Notion – Offsite plan" },
  { id: "wiki", label: "Wikipedia – Lisbon" },
  { id: "x", label: "X – @lisbonguide" },
]

const steps = [
  { id: "read", label: "Reading 3 sources about the trip" },
  { id: "draft", label: "Drafting the offsite agenda" },
]

export function Example() {
  return <AgentThinking sources={sources} steps={steps} />
}`

const agentThinkingProps = [
  { name: "sources", type: "{ id: string; label: string; icon?: ReactNode }[]", default: "—" },
  { name: "steps", type: "{ id: string; label: string }[]", default: "—" },
  { name: "visibleSources", type: "number", default: "4" },
  { name: "stepDuration", type: "number (ms)", default: "1200" },
  { name: "holdDuration", type: "number (ms)", default: "3000" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function AgentThinkingPage() {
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
            <BreadcrumbPage>Agent Thinking</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Agent Thinking"
        description="An agent's reasoning, shown the way chat apps do: a collapsible 'Thinking 3s' header with a live timer, a search row whose source chips spring in one by one with a '+N more' overflow, then the steps it takes, each shimmering while active and settling once done. It ends on a 'Worked for 8s' header and a 'Finished thinking' check, then loops."
        component="agent-thinking"
        code={agentThinkingCode}
        filename="components/ditherui/agent-thinking.tsx"
        usageCode={agentThinkingUsageCode}
        props={agentThinkingProps}
        renderPreview={() => (
          <div className="w-full max-w-md">
            <AgentThinking sources={demoSources} steps={demoSteps} />
          </div>
        )}
      />
    </div>
  )
}
