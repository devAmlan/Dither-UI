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
import { AgentFlow } from "@/components/ditherui/agent-flow"
import { TicketFlowBuilder } from "@/components/ditherui/ticket-flow-builder"
import { Separator } from "@/components/ui/separator"
import ticketFlowBuilderCode from "@/components/ditherui/ticket-flow-builder.tsx?raw"
import agentFlowCode from "@/components/ditherui/agent-flow.tsx?raw"

const agentFlowUsageCode = `import { AgentFlow } from "@/components/ditherui/agent-flow"

export function Example() {
  return <AgentFlow />
}`

const ticketFlowBuilderUsageCode = `import { TicketFlowBuilder } from "@/components/ditherui/ticket-flow-builder"

export function Example() {
  return <TicketFlowBuilder />
}`

const agentFlowProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function AgentFlowPage() {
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
            <BreadcrumbPage>Agent Flow</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Agent Flow"
        description="A workflow canvas where an inbound ticket is classified by an agent, then branches to paging on-call (urgent) or drafting and sending a reply (routine). Nodes spring in, edges draw themselves as the run advances, status chips move idle → running → success, and a shared ring slides to whichever node you select. Run it twice to see both branches. Built on React Flow (@xyflow/react), so nodes drag and the canvas pans and zooms; sample copy is fictional. A floating toolbar adds select/pan modes, zoom, undo/redo and a canvas lock; it needs components/flow-controls.tsx and lib/flow-interaction.ts alongside this file."
        component="agent-flow"
        slug="support-flow"
        fullWidth
        code={agentFlowCode}
        filename="components/ditherui/agent-flow.tsx"
        usageCode={agentFlowUsageCode}
        props={agentFlowProps}
        renderPreview={() => <AgentFlow />}
      />

      <Separator />

      <ComponentDocSection
        title="Ticket Agent Builder"
        description="An editable agent flow for a support-ticket pipeline. Add step opens a dialog where you pick a step type, name it and choose what it connects after (needs components/add-step-dialog.tsx); the new step springs in wired to it; select a step for a toolbar to duplicate or delete it, drag handles to connect steps yourself, and press Run flow to watch edges draw through whatever graph you built. Built on React Flow; sample copy is fictional. A floating toolbar adds select/pan modes, zoom, undo/redo and a canvas lock; it needs components/flow-controls.tsx and lib/flow-interaction.ts alongside this file."
        component="ticket-flow-builder"
        fullWidth
        code={ticketFlowBuilderCode}
        filename="components/ditherui/ticket-flow-builder.tsx"
        usageCode={ticketFlowBuilderUsageCode}
        props={agentFlowProps}
        renderPreview={() => <TicketFlowBuilder />}
      />
      <ComponentGuide slug="agent-flow" />
    </div>
  )
}
