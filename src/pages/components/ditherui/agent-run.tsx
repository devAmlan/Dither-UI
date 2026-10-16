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
import { AgentRun, type AgentRunStep } from "@/components/ditherui/agent-run"
import { AgentRunApproval, type ApprovalDiffLine, type ApprovalStep } from "@/components/ditherui/agent-run-approval"
import { RunStepKind } from "@/lib/run-step-kind"
import { Separator } from "@/components/ui/separator"
import agentRunCode from "@/components/ditherui/agent-run.tsx?raw"
import agentRunApprovalCode from "@/components/ditherui/agent-run-approval.tsx?raw"

const approvalSteps: ApprovalStep[] = [
  {
    id: "plan",
    kind: RunStepKind.Plan,
    title: "Planned the investigation",
    durationMs: 2400,
    log: ["Charge happens in the payments retry path", "Checking how retries build the gateway request", "Plan: search → read → patch"],
  },
  {
    id: "search",
    kind: RunStepKind.Search,
    title: "Searched for idempotencyKey",
    durationMs: 2000,
    log: ["$ rg idempotencyKey src/", "3 matches in 2 files", "Only src/payments/retry.ts creates the key"],
  },
  {
    id: "read",
    kind: RunStepKind.Read,
    title: "Read src/payments/retry.ts",
    durationMs: 2200,
    log: ["Opened src/payments/retry.ts", "Reading chargeWithRetry (lines 36–47)"],
    snippet: {
      filename: "src/payments/retry.ts",
      startLine: 36,
      highlight: 4,
      lines: [
        "export async function chargeWithRetry(order: Order, attempts = 3) {",
        "  let lastError: unknown;",
        "  for (let attempt = 1; attempt <= attempts; attempt++) {",
        "    try {",
        "      const idempotencyKey = crypto.randomUUID();",
        "      return await gateway.charge(order, { idempotencyKey });",
        "    } catch (error) {",
        "      lastError = error;",
        "    }",
        "  }",
      ],
    },
  },
  {
    id: "cause",
    kind: RunStepKind.Cause,
    title: "Found the cause",
    durationMs: 2100,
    log: ["Comparing the key across attempts", "Every retry generates a different key"],
    summary:
      "Line 40 creates a new key inside the loop, so every attempt after a timeout looks like a brand-new charge. The key belongs to the order, not the attempt: create it once, before the loop, and reuse it.",
  },
]

const approvalPrompt =
  "Customers are being charged twice when the payment gateway times out. Find the cause in the retry logic and fix it."

const approvalDiff: ApprovalDiffLine[] = [
  { number: 36, type: "context", content: "export async function chargeWithRetry(order: Order, attempts = 3) {" },
  { number: 37, type: "add", content: "  // One key per order, so the gateway drops a repeated charge." },
  { number: 38, type: "add", content: "  const idempotencyKey = order.idempotencyKey ?? crypto.randomUUID();" },
  { number: 39, type: "context", content: "  let lastError: unknown;" },
  { number: 40, type: "context", content: "  for (let attempt = 1; attempt <= attempts; attempt++) {" },
  { number: 41, type: "context", content: "    try {" },
  { number: 41, type: "remove", content: "      const idempotencyKey = crypto.randomUUID();" },
  { number: 42, type: "context", content: "      return await gateway.charge(order, { idempotencyKey });" },
]

const approvalUsageCode = `import { AgentRunApproval } from "@/components/ditherui/agent-run-approval"
import { RunStepKind } from "@/lib/run-step-kind"

const steps = [
  {
    id: "read",
    kind: RunStepKind.Read,
    title: "Read src/payments/retry.ts",
    durationMs: 2200,
    log: ["Opened src/payments/retry.ts"],
  },
  {
    id: "cause",
    kind: RunStepKind.Cause,
    title: "Found the cause",
    durationMs: 2100,
    log: ["Every retry generates a different key"],
    summary: "Create the key once, before the loop.",
  },
]

const diff = [
  { number: 37, type: "add", content: "  const key = order.idempotencyKey;" },
  { number: 38, type: "remove", content: "  const key = crypto.randomUUID();" },
]

export function Example() {
  return <AgentRunApproval prompt={approvalPrompt} steps={steps} filename="src/payments/retry.ts" diff={diff} />
}`

const approvalProps = [
  { name: "prompt", type: "string", default: "—" },
  { name: "steps", type: "ApprovalStep[]", default: "—" },
  { name: "filename", type: "string", default: "—" },
  { name: "diff", type: "ApprovalDiffLine[]", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const steps: AgentRunStep[] = [
  { id: "read", tool: "Read", target: "src/routes.tsx", output: "Read 364 lines" },
  { id: "search", tool: "Search", target: "createRoute usages", output: "14 matches in 2 files" },
  { id: "edit", tool: "Edit", target: "src/pages/docs.tsx", output: "+12 −3 lines" },
  { id: "test", tool: "Run", target: "pnpm lint && pnpm build", output: "Lint passed\nBuild passed in 4.2s" },
]

const agentRunUsageCode = `import { AgentRun } from "@/components/ditherui/agent-run"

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
        slug="run-timeline"
        code={agentRunCode}
        filename="components/ditherui/agent-run.tsx"
        usageCode={agentRunUsageCode}
        props={agentRunProps}
        renderPreview={() => <AgentRun name="Refactor agent" steps={steps} />}
      />

      <Separator />

      <ComponentDocSection
        title="Agent Run with Approval"
        description="A chat-style agent run: a segmented progress rail, steps that open to show their live process while they run, then a final accordion that pauses on a diff for you to approve or reject."
        component="agent-run-approval"
        code={agentRunApprovalCode}
        filename="components/ditherui/agent-run-approval.tsx"
        usageCode={approvalUsageCode}
        props={approvalProps}
        renderPreview={() => (
          <AgentRunApproval prompt={approvalPrompt} steps={approvalSteps} filename="src/payments/retry.ts" diff={approvalDiff} />
        )}
      />
      <ComponentGuide slug="agent-run" />
    </div>
  )
}
