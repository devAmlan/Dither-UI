import * as React from "react"
import type { Edge, Node, ReactFlowProps } from "@xyflow/react"

export const FlowMode = { Select: "select", Hand: "hand" } as const
export type FlowMode = (typeof FlowMode)[keyof typeof FlowMode]

const PAN_BUTTONS = [1, 2]
const HISTORY_LIMIT = 50

// Spread onto <ReactFlow>: select mode box-selects and drags nodes, hand mode pans, lock freezes edits.
export const getFlowInteraction = (
  mode: FlowMode,
  locked: boolean,
): Pick<ReactFlowProps, "panOnDrag" | "selectionOnDrag" | "nodesDraggable" | "nodesConnectable" | "deleteKeyCode"> => ({
  panOnDrag: mode === FlowMode.Hand ? true : PAN_BUTTONS,
  selectionOnDrag: mode === FlowMode.Select,
  nodesDraggable: mode === FlowMode.Select && !locked,
  nodesConnectable: !locked,
  deleteKeyCode: locked ? null : "Backspace",
})

type Snapshot<N extends Node, E extends Edge> = { nodes: N[]; edges: E[] }

// Identity of the editable shape: ids and positions, not status or selection.
const getShapeKey = (nodes: Node[], edges: Edge[]): string =>
  nodes.map((n) => `${n.id}:${Math.round(n.position.x)},${Math.round(n.position.y)}`).join("|") +
  "#" +
  edges.map((e) => e.id).join("|")

// Records every structural change (add, delete, connect, drag end) and lets you step back and forward.
export function useFlowHistory<N extends Node, E extends Edge>(
  nodes: N[],
  edges: E[],
  setNodes: React.Dispatch<React.SetStateAction<N[]>>,
  setEdges: React.Dispatch<React.SetStateAction<E[]>>,
) {
  const past = React.useRef<Snapshot<N, E>[]>([])
  const future = React.useRef<Snapshot<N, E>[]>([])
  const last = React.useRef<Snapshot<N, E>>({ nodes, edges })
  const lastKey = React.useRef(getShapeKey(nodes, edges))
  const restoring = React.useRef(false)
  const [depth, setDepth] = React.useState({ past: 0, future: 0 })

  React.useEffect(() => {
    if (nodes.some((n) => n.dragging)) return
    const key = getShapeKey(nodes, edges)
    if (key !== lastKey.current) {
      if (restoring.current) {
        restoring.current = false
      } else {
        past.current = [...past.current, last.current].slice(-HISTORY_LIMIT)
        future.current = []
      }
      lastKey.current = key
      setDepth({ past: past.current.length, future: future.current.length })
    }
    last.current = { nodes, edges }
  }, [nodes, edges])

  const restore = (snapshot: Snapshot<N, E>) => {
    restoring.current = true
    setNodes(snapshot.nodes)
    setEdges(snapshot.edges)
  }

  const undo = () => {
    const previous = past.current[past.current.length - 1]
    if (!previous) return
    past.current = past.current.slice(0, -1)
    future.current = [...future.current, last.current]
    restore(previous)
  }

  const redo = () => {
    const next = future.current[future.current.length - 1]
    if (!next) return
    future.current = future.current.slice(0, -1)
    past.current = [...past.current, last.current]
    restore(next)
  }

  return { undo, redo, canUndo: depth.past > 0, canRedo: depth.future > 0 }
}
