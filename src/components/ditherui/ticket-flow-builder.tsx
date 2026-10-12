import * as React from "react"
import { motion } from "framer-motion"
import {
  Background,
  BaseEdge,
  Handle,
  NodeToolbar,
  Position,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  getBezierPath,
  useEdgesState,
  useNodesState,
  useReactFlow,
  useStore,
  type Connection,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  ArchiveIcon,
  BellRingIcon,
  BrainCircuitIcon,
  CheckIcon,
  CircleDashedIcon,
  CopyIcon,
  FileTextIcon,
  Loader2Icon,
  MinusIcon,
  PenLineIcon,
  PlayIcon,
  PlusIcon,
  SendHorizontalIcon,
  TicketIcon,
  Trash2Icon,
  UserCheckIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { FlowControls } from "@/components/flow-controls"
import { FlowMode, getFlowInteraction, useFlowHistory } from "@/lib/flow-interaction"
import { AddStepDialog, type NewStep, type StepOption } from "@/components/add-step-dialog"

const NodeStatus = { Idle: "idle", Running: "running", Success: "success", Skipped: "skipped" } as const
type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus]

const NodeKind = { Trigger: "trigger", Agent: "agent", Alert: "alert", Action: "action" } as const
type NodeKind = (typeof NodeKind)[keyof typeof NodeKind]

const FlowType = { Node: "ticket-step", Edge: "ticket-edge" } as const

type TicketNodeData = {
  kind: NodeKind
  title: string
  subtitle: string
  icon: LucideIcon
  status: NodeStatus
}
type TicketNode = Node<TicketNodeData, typeof FlowType.Node>
type TicketEdge = Edge<{ live: boolean }, typeof FlowType.Edge>
type StepTemplate = Pick<TicketNodeData, "kind" | "title" | "subtitle" | "icon">

const FLOW_HEIGHT = 420
const STEP_MS = 800
const NO_PARENT = "none"
const COLUMN_GAP = 260
const ROW_GAP = 110

const kindTone: Record<NodeKind, { card: string; chip: string; label: string }> = {
  [NodeKind.Trigger]: { card: "from-chart-2/10", chip: "bg-chart-2/15 text-chart-2", label: "Trigger" },
  [NodeKind.Agent]: { card: "from-chart-4/10", chip: "bg-chart-4/15 text-chart-4", label: "Agent" },
  [NodeKind.Alert]: { card: "from-chart-5/10", chip: "bg-chart-5/15 text-chart-5", label: "Alert" },
  [NodeKind.Action]: { card: "from-chart-3/10", chip: "bg-chart-3/15 text-chart-3", label: "Action" },
}

const statusMeta: Record<NodeStatus, { label: string; icon: LucideIcon; className: string }> = {
  [NodeStatus.Idle]: { label: "Idle", icon: CircleDashedIcon, className: "text-muted-foreground" },
  [NodeStatus.Running]: { label: "Running", icon: Loader2Icon, className: "text-chart-2" },
  [NodeStatus.Success]: { label: "Success", icon: CheckIcon, className: "text-chart-1" },
  [NodeStatus.Skipped]: { label: "Skipped", icon: MinusIcon, className: "text-muted-foreground" },
}

const stepTemplates: StepTemplate[] = [
  { kind: NodeKind.Agent, title: "Summarize thread", subtitle: "Model: digest-v1", icon: FileTextIcon },
  { kind: NodeKind.Agent, title: "Draft reply", subtitle: "Model: writer-v1", icon: PenLineIcon },
  { kind: NodeKind.Alert, title: "Escalate to human", subtitle: "Queue: tier-2", icon: BellRingIcon },
  { kind: NodeKind.Action, title: "Assign owner", subtitle: "Round robin: support", icon: UserCheckIcon },
  { kind: NodeKind.Action, title: "Send reply", subtitle: "Email: requester", icon: SendHorizontalIcon },
  { kind: NodeKind.Action, title: "Close ticket", subtitle: "Status: resolved", icon: ArchiveIcon },
]

const stepOptions: StepOption[] = stepTemplates.map((t) => ({
  id: t.title,
  title: t.title,
  subtitle: t.subtitle,
  icon: t.icon,
  kindLabel: kindTone[t.kind].label,
  chipClassName: kindTone[t.kind].chip,
}))

const newId = (prefix: string): string => `${prefix}-${crypto.randomUUID().slice(0, 6)}`

const makeNode = (id: string, x: number, y: number, template: StepTemplate, extra?: Partial<TicketNode>): TicketNode => ({
  id,
  type: FlowType.Node,
  position: { x, y },
  data: { ...template, status: NodeStatus.Idle },
  ...extra,
})

const makeEdge = (source: string, target: string): TicketEdge => ({
  id: `${source}-${target}`,
  source,
  target,
  type: FlowType.Edge,
  data: { live: false },
})

const initialNodes: TicketNode[] = [
  makeNode("ticket", 20, 150, { kind: NodeKind.Trigger, title: "New ticket", subtitle: "Inbox: help@", icon: TicketIcon }, { deletable: false }),
  makeNode("classify", 270, 150, { kind: NodeKind.Agent, title: "Classify ticket", subtitle: "Model: router-v2", icon: BrainCircuitIcon }),
  makeNode("assign", 530, 40, stepTemplates[3]),
  makeNode("draft", 530, 260, stepTemplates[1]),
]
const initialEdges: TicketEdge[] = [makeEdge("ticket", "classify"), makeEdge("classify", "assign"), makeEdge("classify", "draft")]

// Breadth-first from every trigger, so a step always runs after the steps feeding it.
const buildRunOrder = (nodes: TicketNode[], edges: TicketEdge[]): string[] => {
  const order = nodes.filter((n) => n.data.kind === NodeKind.Trigger).map((n) => n.id)
  for (let i = 0; i < order.length; i++) {
    edges.forEach((e) => {
      if (e.source === order[i] && !order.includes(e.target)) order.push(e.target)
    })
  }
  return order
}

function TicketStepCard({ id, data, selected }: NodeProps<TicketNode>) {
  const { getNode, addNodes, deleteElements } = useReactFlow<TicketNode, TicketEdge>()
  const meta = statusMeta[data.status]
  const StatusIcon = meta.icon
  const StepIcon = data.icon
  const tone = kindTone[data.kind]
  const removable = data.kind !== NodeKind.Trigger
  const editable = useStore((s) => s.nodesDraggable)

  const handleDuplicate = () => {
    const self = getNode(id)
    if (!self) return
    addNodes(makeNode(newId("copy"), self.position.x + 30, self.position.y + ROW_GAP, { ...data }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: data.status === NodeStatus.Skipped ? 0.45 : 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      whileHover={{ y: -2 }}
      className={cn("relative w-50 rounded-xl border bg-linear-to-br to-background to-60% p-2.5 text-left shadow-sm", tone.card)}
    >
      <NodeToolbar isVisible={selected && editable} position={Position.Top} className="flex gap-0.5 rounded-lg border bg-background p-0.5 shadow-sm">
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Duplicate step" onClick={handleDuplicate}>
          <CopyIcon />
        </Button>
        {removable && (
          <Button type="button" size="icon-sm" variant="ghost" aria-label="Delete step" onClick={() => deleteElements({ nodes: [{ id }] })}>
            <Trash2Icon />
          </Button>
        )}
      </NodeToolbar>
      <Handle type="target" position={Position.Left} className="size-1.5! border-0! bg-muted-foreground!" />
      <Handle type="source" position={Position.Right} className="size-1.5! border-0! bg-muted-foreground!" />
      {selected && (
        <motion.span
          layoutId="ticket-step-ring"
          className="pointer-events-none absolute -inset-px rounded-xl ring-2 ring-primary"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
      )}
      <span className="flex items-center gap-2">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", tone.chip)}>
          <StepIcon className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xs font-medium">{data.title}</span>
          <span className="block truncate text-[10px] text-muted-foreground">{data.subtitle}</span>
        </span>
      </span>
      <span className="mt-2 flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{tone.label}</span>
        <span className={cn("flex items-center gap-1 rounded-full bg-current/10 px-1.5 py-0.5 text-[10px] font-medium", meta.className)}>
          <StatusIcon className={cn("size-3", data.status === NodeStatus.Running && "animate-spin")} />
          {meta.label}
        </span>
      </span>
    </motion.div>
  )
}

function TicketEdgeLine({ id, data, ...rest }: EdgeProps<TicketEdge>) {
  const [path] = getBezierPath(rest)
  return (
    <>
      <BaseEdge id={id} path={path} className="stroke-border!" style={{ strokeDasharray: "4 4" }} />
      {data?.live && (
        <motion.path
          d={path}
          fill="none"
          strokeWidth={2}
          className="stroke-primary"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      )}
    </>
  )
}

const nodeTypes = { [FlowType.Node]: TicketStepCard }
const edgeTypes = { [FlowType.Edge]: TicketEdgeLine }

export type TicketFlowCanvasProps = React.ComponentProps<"div">

function TicketFlowCanvas({ className, ...props }: TicketFlowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<TicketNode>(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState<TicketEdge>(initialEdges)
  const [running, setRunning] = React.useState(false)
  const [mode, setMode] = React.useState<FlowMode>(FlowMode.Select)
  const [locked, setLocked] = React.useState(false)
  const history = useFlowHistory(nodes, edges, setNodes, setEdges)
  const { fitView } = useReactFlow<TicketNode, TicketEdge>()
  const timers = React.useRef<number[]>([])

  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(window.clearTimeout)
  }, [])

  const handleConnect = (connection: Connection) =>
    setEdges((current) => addEdge({ ...connection, type: FlowType.Edge, data: { live: false } }, current))

  const parentOptions = [
    { label: "Don't connect", value: NO_PARENT },
    ...nodes.map((n) => ({ label: n.data.title, value: n.id })),
  ]
  const defaultParent = nodes.find((n) => n.selected) ?? nodes[nodes.length - 1]

  const handleAddStep = ({ optionId, title, subtitle, parentId }: NewStep) => {
    const template = stepTemplates.find((t) => t.title === optionId)
    if (!template) return
    const parent = nodes.find((n) => n.id === parentId)
    const siblings = parent ? edges.filter((e) => e.source === parent.id).length : 0
    const x = parent ? parent.position.x + COLUMN_GAP : 20
    const y = parent ? parent.position.y + siblings * ROW_GAP : 40
    const step = makeNode(newId("step"), x, y, { ...template, title, subtitle }, { selected: true })
    setNodes((current) => [...current.map((n) => ({ ...n, selected: false })), step])
    if (parent) setEdges((current) => [...current, makeEdge(parent.id, step.id)])
    requestAnimationFrame(() => fitView({ duration: 400, padding: 0.15 }))
  }

  const setStatus = (id: string, status: NodeStatus) =>
    setNodes((current) => current.map((n) => (n.id === id ? { ...n, data: { ...n.data, status } } : n)))

  const handleRun = () => {
    if (running) return
    const order = buildRunOrder(nodes, edges)
    setNodes((current) =>
      current.map((n) => ({ ...n, data: { ...n.data, status: order.includes(n.id) ? NodeStatus.Idle : NodeStatus.Skipped } })),
    )
    setEdges((current) => current.map((e) => ({ ...e, data: { live: false } })))
    setRunning(true)
    const schedule = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))
    order.forEach((id, i) => {
      schedule(() => {
        setStatus(id, NodeStatus.Running)
        setEdges((current) =>
          current.map((e) => (e.target === id && order.indexOf(e.source) < i ? { ...e, data: { live: true } } : e)),
        )
      }, i * STEP_MS + 200)
      schedule(() => setStatus(id, NodeStatus.Success), i * STEP_MS + 650)
    })
    schedule(() => setRunning(false), order.length * STEP_MS + 200)
  }

  return (
    <div className={cn("w-full overflow-hidden rounded-2xl border bg-card text-card-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-medium">
            Ticket agent{" "}
            <span className="text-muted-foreground">
              · {nodes.length} steps, {edges.length} connections
            </span>
          </p>
          <p className="text-xs text-muted-foreground">Select a step to branch from it · drag handles to connect · Backspace deletes</p>
        </div>
        <div className="flex items-center gap-2">
          <AddStepDialog
            options={stepOptions}
            parents={parentOptions}
            defaultParentId={defaultParent?.id ?? NO_PARENT}
            disabled={running || locked}
            onCreate={handleAddStep}
          >
            <Button type="button" variant="outline" size="sm" disabled={running || locked} className="enabled:active:scale-[0.96]">
              <PlusIcon /> Add step
            </Button>
          </AddStepDialog>
          <Button type="button" size="sm" onClick={handleRun} disabled={running} className="enabled:active:scale-[0.96]">
            {running ? <Loader2Icon className="animate-spin" /> : <PlayIcon />}
            {running ? "Running" : "Run flow"}
          </Button>
        </div>
      </div>

      <div style={{ height: FLOW_HEIGHT }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={handleConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          {...getFlowInteraction(mode, locked)}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={20} />
          <FlowControls
            mode={mode}
            onModeChange={setMode}
            locked={locked}
            onLockedChange={setLocked}
            onUndo={history.undo}
            onRedo={history.redo}
            canUndo={history.canUndo}
            canRedo={history.canRedo}
          />
        </ReactFlow>
      </div>
    </div>
  )
}

export type TicketFlowBuilderProps = React.ComponentProps<"div">

export function TicketFlowBuilder(props: TicketFlowBuilderProps) {
  return (
    <ReactFlowProvider>
      <TicketFlowCanvas data-slot="ticket-flow-builder" {...props} />
    </ReactFlowProvider>
  )
}
