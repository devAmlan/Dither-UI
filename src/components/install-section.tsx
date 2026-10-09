import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { CodeBlock } from "@/components/code-block"
import { RegistryNamespace } from "@/lib/site-links"

type Mode = "cli" | "manual"
type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

const modes: { id: Mode; label: string }[] = [
  { id: "cli", label: "CLI" },
  { id: "manual", label: "Manual" },
]

const packageManagers: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]

const installPrefix: Record<PackageManager, string> = {
  npm: "npx shadcn@latest add",
  pnpm: "pnpm dlx shadcn@latest add",
  yarn: "yarn dlx shadcn@latest add",
  bun: "bunx shadcn@latest add",
}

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
  const [pm, setPm] = React.useState<PackageManager>("pnpm")

  const command = `${installPrefix[pm]} ${RegistryNamespace}/${component}`

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Install</h2>

      <div className="flex h-9 w-fit items-center rounded-lg bg-muted p-1.5">
        {modes.map(({ id, label }, i) => (
          <React.Fragment key={id}>
            {i > 0 && <span className="mx-0.5 h-4 w-px bg-border" />}
            <button
              onClick={() => setMode(id)}
              className="relative flex h-6 items-center justify-center rounded-md px-3"
            >
              {mode === id && (
                <motion.span
                  layoutId="install-section-mode"
                  className="absolute inset-0 rounded-md bg-background shadow-sm"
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
          <motion.div
            key="cli"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden rounded-xl border"
          >
            <div className="flex items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
              <div className="flex h-7 items-center rounded-md bg-muted p-1">
                {packageManagers.map((p, i) => (
                  <React.Fragment key={p}>
                    {i > 0 && <span className="mx-0.5 h-3.5 w-px bg-border" />}
                    <button
                      onClick={() => setPm(p)}
                      className="relative flex h-5 items-center justify-center rounded-sm px-2"
                    >
                      {pm === p && (
                        <motion.span
                          layoutId="install-section-pm"
                          className="absolute inset-0 rounded-sm bg-background shadow-sm"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span
                        className={cn(
                          "relative z-10 text-xs font-medium transition-colors",
                          pm === p ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {p}
                      </span>
                    </button>
                  </React.Fragment>
                ))}
              </div>
              <CopyButton text={command} />
            </div>
            <div className="px-4 py-3 font-mono text-sm">
              <span className="text-muted-foreground">$ </span>
              {installPrefix[pm]} <span className="text-primary">{RegistryNamespace}/{component}</span>
            </div>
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
            <CodeBlock code={manualCode} filename={manualFilename} lang={manualLang} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
