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
import { Separator } from "@/components/ui/separator"
import { AgentTaskList, type AgentTask } from "@/components/ditherui/agent-task-list"
import { TextShimmer } from "@/components/ditherui/text-shimmer"
import textShimmerCode from "@/components/ditherui/text-shimmer.tsx?raw"
import agentTaskListCode from "@/components/ditherui/agent-task-list.tsx?raw"

const agentTaskListUsageCode = `import { AgentTaskList, type AgentTask } from "@/components/ditherui/agent-task-list"

const tasks: AgentTask[] = [
  { id: "1", title: "Read project files" },
  { id: "2", title: "Plan implementation" },
  { id: "3", title: "Write component code" },
  { id: "4", title: "Run tests" },
]

export function Example() {
  // works through the tasks in order, then loops back to the first
  return <AgentTaskList tasks={tasks} />
}`

const agentTaskListProps = [
  { name: "tasks", type: "AgentTask[]", default: "—" },
  { name: "stepDuration", type: "number (ms)", default: "1800" },
  { name: "holdDuration", type: "number (ms)", default: "2200" },
]

const tasks: AgentTask[] = [
  { id: "1", title: "Read project files" },
  { id: "2", title: "Plan implementation" },
  { id: "3", title: "Write component code" },
  { id: "4", title: "Run tests" },
]

const textShimmerUsageCode = `import { TextShimmer } from "@/components/ditherui/text-shimmer"

export function Example() {
  return <TextShimmer>Generating response…</TextShimmer>
}`

const textShimmerProps = [
  { name: "duration", type: "number (ms)", default: "2000" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "asChild", type: "boolean", default: "false" },
  { name: "className / style / ...span props", type: "React.ComponentProps<\"span\">", default: "—" },
]

export function AgentTaskListPage() {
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
            <BreadcrumbPage>Agent Task List</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Agent Task List"
        description="Shows the steps an agent is working through: the active task shimmers (using the reusable TextShimmer component) while it's being worked on, tasks complete one at a time in order, and the progress dots and count turn green once every task is done, before looping back to the first task."
        component="agent-task-list"
        slug="task-list"
        code={agentTaskListCode}
        filename="components/ditherui/agent-task-list.tsx"
        usageCode={agentTaskListUsageCode}
        props={agentTaskListProps}
        renderPreview={() => (
          <div className="w-full max-w-md rounded-xl border bg-card p-4">
            <AgentTaskList tasks={tasks} />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Text Shimmer"
        description="A reusable shimmer-text effect for whatever's actively running — an in-progress task, a streaming response, a loading label. Built on the shimmer utility already shipped by this project's shadcn Tailwind layer."
        component="text-shimmer"
        code={textShimmerCode}
        filename="components/ditherui/text-shimmer.tsx"
        usageCode={textShimmerUsageCode}
        props={textShimmerProps}
        renderPreview={() => (
          <TextShimmer className="text-lg">Generating response…</TextShimmer>
        )}
      />
      <ComponentGuide slug="agent-task-list" />
    </div>
  )
}
