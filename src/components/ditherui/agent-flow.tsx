import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  Background,
  BaseEdge,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  getBezierPath,
  useEdgesState,
  useNodesState,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import {
  BellRingIcon,
  BrainCircuitIcon,
  CheckIcon,
  CircleDashedIcon,
  MailCheckIcon,
  Loader2Icon,
  MinusIcon,
  PlayIcon,
  PenLineIcon,
  SendHorizontalIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { FlowControls } from "@/components/flow-controls"
import { FlowMode, getFlowInteraction, useFlowHistory } from "@/lib/flow-interaction"

const NodeStatus = {
  Idle: "idle",
  Running: "running",
  Success: "success",
  Skipped: "skipped",
} as const
type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus]

const NodeId = {
  Trigger: "trigger",
  Classify: "classify",
  Page: "page",
  Draft: "draft",
  Send: "send",
} as const
type NodeId = (typeof NodeId)[keyof typeof NodeId]

const NodeKind = { Trigger: "trigger", Agent: "agent", Alert: "alert", Action: "action" } as const
type NodeKind = (typeof NodeKind)[keyof typeof NodeKind]

const kindTone: Record<NodeKind, { card: string; chip: string; label: string }> = {
  [NodeKind.Trigger]: { card: "from-chart-2/10", chip: "bg-chart-2/15 text-chart-2", label: "Trigger" },
  [NodeKind.Agent]: { card: "from-chart-4/10", chip: "bg-chart-4/15 text-chart-4", label: "Agent" },
  [NodeKind.Alert]: { card: "from-chart-5/10", chip: "bg-chart-5/15 text-chart-5", label: "Alert" },
  [NodeKind.Action]: { card: "from-chart-3/10", chip: "bg-chart-3/15 text-chart-3", label: "Action" },
}

type AgentNodeData = {
  kind: NodeKind
  title: string
  subtitle: string
  icon: LucideIcon
  status: NodeStatus
  index: number
}
type AgentNode = Node<AgentNodeData, typeof FlowType.Node>

type AgentEdgeData = { label?: string; live: boolean }
type AgentEdge = Edge<AgentEdgeData, typeof FlowType.Edge>

type FlowNode = Pick<AgentNodeData, "title" | "subtitle" | "icon" | "kind"> & { id: NodeId; x: number; y: number }
type FlowEdge = { from: NodeId; to: NodeId; label?: string }

const FlowType = { Node: "agent", Edge: "agent-edge" } as const
const FLOW_HEIGHT = 420
const STEP_MS = 900
const STEP_START_MS = 200
const STEP_DONE_MS = 750

const seedNodes: FlowNode[] = [
  { id: NodeId.Trigger, title: "Ticket received", subtitle: "Inbox: support@", kind: NodeKind.Trigger, icon: MailCheckIcon, x: 20, y: 158 },
  { id: NodeId.Classify, title: "Classify intent", subtitle: "Model: router-v2", kind: NodeKind.Agent, icon: BrainCircuitIcon, x: 270, y: 158 },
  { id: NodeId.Page, title: "Page on-call", subtitle: "Pager: #sev-1", kind: NodeKind.Alert, icon: BellRingIcon, x: 520, y: 40 },
  { id: NodeId.Draft, title: "Draft reply", subtitle: "Model: writer-v1", kind: NodeKind.Agent, icon: PenLineIcon, x: 520, y: 276 },
  { id: NodeId.Send, title: "Send reply", subtitle: "Email: customer", kind: NodeKind.Action, icon: SendHorizontalIcon, x: 740, y: 276 },
]

const seedEdges: FlowEdge[] = [
  { from: NodeId.Trigger, to: NodeId.Classify },
  { from: NodeId.Classify, to: NodeId.Page, label: "Urgent" },
  { from: NodeId.Classify, to: NodeId.Draft, label: "Routine" },
  { from: NodeId.Draft, to: NodeId.Send },
]

const urgentPath: NodeId[] = [NodeId.Trigger, NodeId.Classify, NodeId.Page]
const routinePath: NodeId[] = [NodeId.Trigger, NodeId.Classify, NodeId.Draft, NodeId.Send]

const statusMeta: Record<NodeStatus, { label: string; icon: LucideIcon; className: string }> = {
  [NodeStatus.Idle]: { label: "Idle", icon: CircleDashedIcon, className: "text-muted-foreground" },
  [NodeStatus.Running]: { label: "Running", icon: Loader2Icon, className: "text-chart-2" },
  [NodeStatus.Success]: { label: "Success", icon: CheckIcon, className: "text-chart-1" },
  [NodeStatus.Skipped]: { label: "Skipped", icon: MinusIcon, className: "text-muted-foreground" },
}

const initialNodes: AgentNode[] = seedNodes.map((n, index) => ({
  id: n.id,
  type: FlowType.Node,
  position: { x: n.x, y: n.y },
  data: { kind: n.kind, title: n.title, subtitle: n.subtitle, icon: n.icon, status: NodeStatus.Idle, index },
}))

const initialEdges: AgentEdge[] = seedEdges.map((e) => ({
  id: `${e.from}-${e.to}`,
  source: e.from,
  target: e.to,
  type: FlowType.Edge,
  data: { label: e.label, live: false },
}))

function AgentNodeCard({ data, selected }: NodeProps<AgentNode>) {
  const meta = statusMeta[data.status]
  const StatusIcon = meta.icon
  const NodeIcon = data.icon
  const tone = kindTone[data.kind]
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: data.status === NodeStatus.Skipped ? 0.45 : 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 26, delay: data.index * 0.07 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn("relative w-50 rounded-xl border bg-linear-to-br to-background to-60% p-2.5 text-left shadow-sm", tone.card)}
    >
      <Handle type="target" position={Position.Left} className="size-1.5! border-0! bg-muted-foreground!" />
      <Handle type="source" position={Position.Right} className="size-1.5! border-0! bg-muted-foreground!" />
      {selected && (
        <motion.span
          layoutId="agent-node-ring"
          className="pointer-events-none absolute -inset-px rounded-xl ring-2 ring-primary"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
      )}
      <span className="flex items-center gap-2">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", tone.chip)}>
          <NodeIcon className="size-4" />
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

function AgentEdgeLine({ id, data, ...rest }: EdgeProps<AgentEdge>) {
  const [path, labelX, labelY] = getBezierPath(rest)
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
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
      )}
      {data?.label && (
        <EdgeLabelRenderer>
          <span
            className="absolute rounded-md border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
          >
            {data.label}
          </span>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

const nodeTypes = { [FlowType.Node]: AgentNodeCard }
const edgeTypes = { [FlowType.Edge]: AgentEdgeLine }

export type AgentFlowProps = React.ComponentProps<"div">

export function AgentFlow({ className, ...props }: AgentFlowProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<AgentNode>(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState<AgentEdge>(initialEdges)
  const [mode, setMode] = React.useState<FlowMode>(FlowMode.Select)
  const [locked, setLocked] = React.useState(false)
  const [running, setRunning] = React.useState(false)
  const [urgent, setUrgent] = React.useState(false)
  const timers = React.useRef<number[]>([])
  const history = useFlowHistory(nodes, edges, setNodes, setEdges)

  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(window.clearTimeout)
  }, [])

  const setStatus = (id: string, status: NodeStatus) =>
    setNodes((current) => current.map((n) => (n.id === id ? { ...n, data: { ...n.data, status } } : n)))

  const handleRun = () => {
    if (running) return
    const path = urgent ? urgentPath : routinePath
    setNodes((current) =>
      current.map((n) => ({ ...n, data: { ...n.data, status: path.some((id) => id === n.id) ? NodeStatus.Idle : NodeStatus.Skipped } })),
    )
    setEdges((current) => current.map((e) => ({ ...e, data: { ...e.data, live: false } })))
    setRunning(true)
    const schedule = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))
    path.forEach((id, i) => {
      schedule(() => {
        setStatus(id, NodeStatus.Running)
        setEdges((current) =>
          current.map((e) => (e.target === id && path.indexOf(e.source as NodeId) !== -1 ? { ...e, data: { ...e.data, live: true } } : e)),
        )
      }, i * STEP_MS + STEP_START_MS)
      schedule(() => setStatus(id, NodeStatus.Success), i * STEP_MS + STEP_DONE_MS)
    })
    schedule(() => {
      setRunning(false)
      setUrgent((u) => !u)
    }, path.length * STEP_MS + STEP_START_MS)
  }

  const current = nodes.find((n) => n.selected)

  return (
    <div data-slot="agent-flow" className={cn("w-full overflow-hidden rounded-2xl border bg-card text-card-foreground", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-medium">
            Support agent <span className="text-muted-foreground">· 5 steps, 4 connections</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Next run: {urgent ? "urgent ticket" : "routine ticket"}
          </p>
        </div>
        <Button size="sm" onClick={handleRun} disabled={running} className="enabled:active:scale-[0.96]">
          {running ? <Loader2Icon className="animate-spin" /> : <PlayIcon />}
          {running ? "Running" : "Run flow"}
        </Button>
      </div>

      <div style={{ height: FLOW_HEIGHT }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          {...getFlowInteraction(mode, locked)}
          nodesConnectable={false}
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

      <div className="border-t px-4 py-3 text-xs">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current?.id ?? "none"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="text-muted-foreground"
          >
            {current ? (
              <>
                <span className="font-medium text-foreground">{current.data.title}</span> · {current.data.subtitle} ·{" "}
                {statusMeta[current.data.status].label}
              </>
            ) : (
              "Select a step to see its details"
            )}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
