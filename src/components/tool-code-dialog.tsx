import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/code-block"
import { Segmented } from "@/components/tool-shell"
import { CenterMorphDialogContent, Dialog, DialogDescription, DialogTitle } from "@/components/ditherui/motion-dialog"
import type { PropRow } from "@/lib/tool-code"

const Tab = { Usage: "usage", Component: "component", Props: "props" } as const
type Tab = (typeof Tab)[keyof typeof Tab]
const TabOrder = [Tab.Usage, Tab.Component, Tab.Props] as const
const TabLabels: Record<Tab, string> = { [Tab.Usage]: "How to use", [Tab.Component]: "Component", [Tab.Props]: "Props" }
const COPIED_MS = 1500

export type ToolCodeDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  steps: readonly string[]
  usageCode: string
  componentCode: string
  componentFilename: string
  props: readonly PropRow[]
}

function PropsTable({ rows }: { rows: readonly PropRow[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-xs">
        <thead className="border-b bg-muted/40 text-muted-foreground">
          <tr>
            <th className="px-3 py-2 font-medium">Name</th>
            <th className="px-3 py-2 font-medium">Type</th>
            <th className="px-3 py-2 font-medium">Default</th>
            <th className="px-3 py-2 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b align-top last:border-0">
              <td className="px-3 py-2 font-mono font-medium text-chart-1">{row.name}</td>
              <td className="px-3 py-2 font-mono text-muted-foreground">{row.type}</td>
              <td className="px-3 py-2 font-mono">{row.default}</td>
              <td className="px-3 py-2 text-muted-foreground">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Centered morph dialog that explains how to drop a tool's generated component into a project. */
export function ToolCodeDialog({
  open,
  onOpenChange,
  title,
  description,
  steps,
  usageCode,
  componentCode,
  componentFilename,
  props,
}: ToolCodeDialogProps) {
  const [tab, setTab] = React.useState<Tab>(Tab.Usage)
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(componentCode)
    setCopied(true)
    window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <CenterMorphDialogContent className="flex max-h-[85svh] flex-col gap-0 p-0 sm:max-w-3xl">
        <div className="space-y-3 border-b px-6 py-5 pr-14">
          <div className="space-y-1">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </div>
          <Segmented value={tab} options={TabOrder} labels={TabLabels} onChange={setTab} />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="space-y-4"
            >
              {tab === Tab.Usage && (
                <>
                  <ol className="space-y-3">
                    {steps.map((step, index) => (
                      <li key={step} className="flex gap-3 text-sm">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full border bg-muted/40 text-xs font-medium">{index + 1}</span>
                        <span className="pt-0.5 text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <CodeBlock code={usageCode} filename="app/page.tsx" />
                </>
              )}
              {tab === Tab.Component && <CodeBlock code={componentCode} filename={componentFilename} />}
              {tab === Tab.Props && <PropsTable rows={props} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t px-6 py-4">
          <Button className="w-full bg-chart-1 font-medium text-background hover:bg-chart-1/90 sm:w-auto" onClick={handleCopy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "done" : "idle"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.12 }}
                className="flex items-center gap-2"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                {copied ? "Copied" : "Copy component"}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>
      </CenterMorphDialogContent>
    </Dialog>
  )
}
