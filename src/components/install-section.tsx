import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { Bezel } from "@/components/bezel"
import { PackageManagerCommand } from "@/components/package-manager-command"
import { CodeBlock } from "@/components/code-block"
import { RegistryNamespace } from "@/lib/site-links"

type Mode = "cli" | "manual"

const modes: { id: Mode; label: string }[] = [
  { id: "cli", label: "CLI" },
  { id: "manual", label: "Manual" },
]

const ShadcnAdd = "shadcn@latest add"

export function InstallSection({
  component,
  manualCode,
  manualFilename,
  manualLang,
}: {
  component: string
  manualCode: string
  manualFilename?: string
  manualLang?: string
}) {
  const [mode, setMode] = React.useState<Mode>("cli")

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Install</h2>

      <div className="bezel-frame-sm flex w-fit items-center">
        {modes.map(({ id, label }) => (
          <React.Fragment key={id}>
            <button
              onClick={() => setMode(id)}
              className="relative flex h-6 items-center justify-center rounded-lg px-3"
            >
              {mode === id && (
                <motion.span
                  layoutId="install-section-mode"
                  className="bezel-chip absolute inset-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={cn(
                  "relative z-10 text-sm font-medium transition-colors",
                  mode === id ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </button>
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === "cli" ? (
          <motion.div key="cli" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.15 }}>
            <PackageManagerCommand args={ShadcnAdd} target={`${RegistryNamespace}/${component}`} />
          </motion.div>
        ) : (
          <motion.div
            key="manual"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="space-y-3"
          >
            <p className="text-sm text-muted-foreground">
              Copy and paste the following code into your project.
            </p>
            <Bezel>
              <CodeBlock code={manualCode} filename={manualFilename} lang={manualLang} className="bezel-surface" />
            </Bezel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
