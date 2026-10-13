import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { SiBun, SiNpm, SiPnpm, SiYarn } from "@icons-pack/react-simple-icons"

import { cn } from "@/lib/utils"
import { buildRunCommand, PackageManager, PackageManagers, usePackageManager } from "@/lib/package-manager"
import { CopyButton } from "@/components/copy-button"

const pmIcons: Record<PackageManager, React.ElementType> = { npm: SiNpm, pnpm: SiPnpm, yarn: SiYarn, bun: SiBun }

/** A shell command with npm / pnpm / yarn / bun tabs. The choice is shared by every command on the site and remembered. `target` is the last argument, shown highlighted. */
export function PackageManagerCommand({ args, target }: { args: string; target?: string }) {
  const [pm, setPm] = usePackageManager()
  const pillId = React.useId()
  const runCommand = buildRunCommand(pm, args)
  const command = target ? `${runCommand} ${target}` : runCommand

  return (
    <div className="bezel-frame">
      <div className="bezel-surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-3 py-2">
          <div className="bezel-frame-sm flex items-center rounded-full!" role="tablist" aria-label="Package manager">
            {PackageManagers.map((option) => {
              const PmIcon = pmIcons[option]
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={pm === option}
                  onClick={() => setPm(option)}
                  className="relative flex h-6 cursor-pointer items-center justify-center rounded-full px-3 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {pm === option && (
                    <motion.span
                      layoutId={pillId}
                      className="bezel-chip absolute inset-0 rounded-full!"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className={cn("relative z-10 flex items-center gap-1.5 transition-colors", pm === option ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                    <PmIcon className="size-3.5" color="currentColor" />
                    {option}
                  </span>
                </button>
              )
            })}
          </div>
          <CopyButton text={command} />
        </div>
        <div className="overflow-x-auto px-4 py-4 font-mono text-sm whitespace-nowrap">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={pm} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.12 }}>
              <span className="text-muted-foreground select-none">$ </span>
              {runCommand}
              {target && <span className="text-primary"> {target}</span>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
