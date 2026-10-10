import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { SiBun, SiNpm, SiPnpm, SiYarn } from "@icons-pack/react-simple-icons"

import { cn } from "@/lib/utils"
import { Bezel } from "@/components/bezel"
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

const pmIcons: Record<PackageManager, React.ElementType> = { npm: SiNpm, pnpm: SiPnpm, yarn: SiYarn, bun: SiBun }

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
          <motion.div
            key="cli"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="bezel-frame"
          >
            <div className="bezel-surface overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
                <div className="bezel-frame-sm flex items-center rounded-full!">
                  {packageManagers.map((p) => {
                    const PmIcon = pmIcons[p]
                    return (
                    <button
                      key={p}
                      onClick={() => setPm(p)}
                      className="relative flex h-6 items-center justify-center rounded-full px-3 text-xs font-medium"
                    >
                      {pm === p && (
                        <motion.span
                          layoutId="install-section-pm"
                          className="bezel-chip absolute inset-0 rounded-full!"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span
                        className={cn(
                          "relative z-10 flex items-center gap-1.5 transition-colors",
                          pm === p ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <PmIcon className="size-3.5" color="currentColor" />
                        {p}
                      </span>
                    </button>
                    )
                  })}
                </div>
                <CopyButton text={command} />
              </div>
              <div className="overflow-x-auto px-4 py-4 font-mono text-sm whitespace-nowrap">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={pm}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.12 }}
                  >
                    <span className="text-muted-foreground select-none">$ </span>
                    {installPrefix[pm]} <span className="text-primary">{RegistryNamespace}/{component}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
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
            <Bezel>
              <CodeBlock code={manualCode} filename={manualFilename} lang={manualLang} className="bezel-surface" />
            </Bezel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
