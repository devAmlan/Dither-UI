import { motion } from "framer-motion"
import { Panel, useReactFlow, useStore } from "@xyflow/react"
import {
  HandIcon,
  LockIcon,
  LockOpenIcon,
  MinusIcon,
  MousePointer2Icon,
  PlusIcon,
  Redo2Icon,
  Undo2Icon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { FlowMode } from "@/lib/flow-interaction"

type FlowControlsProps = {
  mode: FlowMode
  onModeChange: (mode: FlowMode) => void
  locked: boolean
  onLockedChange: (locked: boolean) => void
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
}

const ZOOM_MS = 200

const MODE_BUTTONS = [
  { mode: FlowMode.Select, label: "Select", icon: MousePointer2Icon },
  { mode: FlowMode.Hand, label: "Pan", icon: HandIcon },
]

// Render as a child of <ReactFlow>.
export function FlowControls({ mode, onModeChange, locked, onLockedChange, onUndo, onRedo, canUndo, canRedo }: FlowControlsProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow()
  const zoom = useStore((s) => Math.round(s.transform[2] * 100))
  const LockToggleIcon = locked ? LockIcon : LockOpenIcon

  return (
    <Panel position="bottom-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="flex items-center gap-1 rounded-xl border bg-background p-1 shadow-md"
      >
        <div className="flex items-center">
          {MODE_BUTTONS.map(({ mode: value, label, icon: Icon }) => (
            <Button
              key={value}
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label={label}
              aria-pressed={mode === value}
              onClick={() => onModeChange(value)}
              className={cn("relative active:scale-[0.96]", mode !== value && "text-muted-foreground")}
            >
              {mode === value && (
                <motion.span
                  layoutId="flow-controls-mode"
                  className="absolute inset-0 rounded-md bg-muted"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon className="relative" />
            </Button>
          ))}
        </div>
        <span className="h-5 w-px bg-border" />
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Zoom out" onClick={() => zoomOut({ duration: ZOOM_MS })} className="active:scale-[0.96]">
          <MinusIcon />
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-label="Fit view"
          onClick={() => fitView({ duration: ZOOM_MS, padding: 0.15 })}
          className="w-14 font-mono text-xs tabular-nums"
        >
          {zoom}%
        </Button>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Zoom in" onClick={() => zoomIn({ duration: ZOOM_MS })} className="active:scale-[0.96]">
          <PlusIcon />
        </Button>
        <span className="h-5 w-px bg-border" />
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Undo" disabled={!canUndo} onClick={onUndo} className="enabled:active:scale-[0.96]">
          <Undo2Icon />
        </Button>
        <Button type="button" size="icon-sm" variant="ghost" aria-label="Redo" disabled={!canRedo} onClick={onRedo} className="enabled:active:scale-[0.96]">
          <Redo2Icon />
        </Button>
        <span className="h-5 w-px bg-border" />
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          aria-label={locked ? "Unlock canvas" : "Lock canvas"}
          aria-pressed={locked}
          onClick={() => onLockedChange(!locked)}
          className={cn("active:scale-[0.96]", locked && "bg-muted")}
        >
          <motion.span key={String(locked)} initial={{ scale: 0.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
            <LockToggleIcon />
          </motion.span>
        </Button>
      </motion.div>
    </Panel>
  )
}
