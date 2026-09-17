import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { PageToolbar, type PageToolbarTab, type PreviewDevice } from "@/components/page-toolbar"
import { CodeBlock } from "@/components/code-block"
import { InstallSection } from "@/components/install-section"
import { cn } from "@/lib/utils"

export type ComponentDocProp = { name: string; type: string; default: string }

export function ComponentDocSection({
  title,
  description,
  component,
  code,
  filename,
  usageCode,
  props,
  renderPreview,
  previewClassName,
}: {
  title: string
  description: string
  component: string
  code: string
  filename: string
  usageCode: string
  props: ComponentDocProp[]
  renderPreview: (device: PreviewDevice) => React.ReactNode
  previewClassName?: string
}) {
  const [tab, setTab] = React.useState<PageToolbarTab>("preview")
  const [device, setDevice] = React.useState<PreviewDevice>("desktop")

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
        <PageToolbar
          component={component}
          tab={tab}
          onTabChange={setTab}
          device={device}
          onDeviceChange={setDevice}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {tab === "code" ? (
          <CodeBlock key="code" code={code} filename={filename} />
        ) : tab === "preview" ? (
          <div
            key="preview"
            className={cn(
              "relative flex min-h-64 items-center justify-center rounded-xl border p-8",
              previewClassName ?? "bg-muted/30"
            )}
          >
            <motion.div
              animate={{ width: device === "mobile" ? 320 : "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={cn(
                "flex min-h-40 flex-wrap items-center justify-center gap-3",
                device === "mobile" && "rounded-2xl border bg-background p-6 shadow-sm"
              )}
            >
              {renderPreview(device)}
            </motion.div>
          </div>
        ) : (
          <div key="usage" className="space-y-3">
            <h3 className="text-lg font-semibold">Usage</h3>
            <CodeBlock code={usageCode} filename="app/page.tsx" />
          </div>
        )}
      </AnimatePresence>

      <InstallSection component={component} manualCode={code} manualFilename={filename} />

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Props</h3>
        <div className="overflow-hidden rounded-xl border">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-4 border-b bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground uppercase">
            <span>Prop</span>
            <span>Type</span>
            <span>Default</span>
          </div>
          {props.map((prop) => (
            <div
              key={prop.name}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-4 border-b px-4 py-3 text-sm last:border-b-0"
            >
              <code className="font-mono text-foreground">{prop.name}</code>
              <code className="font-mono text-xs break-words text-muted-foreground">{prop.type}</code>
              <code className="font-mono text-xs text-muted-foreground">{prop.default}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
