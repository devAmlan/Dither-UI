import * as React from "react"
import { SiBun, SiNpm, SiPnpm, SiYarn } from "@icons-pack/react-simple-icons"

export const PackageManager = { Npm: "npm", Pnpm: "pnpm", Yarn: "yarn", Bun: "bun" } as const
export type PackageManager = (typeof PackageManager)[keyof typeof PackageManager]

export const PackageManagers: readonly PackageManager[] = [PackageManager.Npm, PackageManager.Pnpm, PackageManager.Yarn, PackageManager.Bun]

export const pmIcons: Record<PackageManager, React.ElementType> = { npm: SiNpm, pnpm: SiPnpm, yarn: SiYarn, bun: SiBun }

const DefaultPackageManager = PackageManager.Pnpm
const StorageKey = "ditherui-package-manager"
const ChangeEvent = "ditherui-package-manager-change"

/** How each package manager runs a package without installing it, e.g. `pnpm dlx shadcn@latest init`. */
const runners: Record<PackageManager, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
}

/** Pure: the full shell command for running `args` (a package plus its arguments) with `pm`. */
export const buildRunCommand = (pm: PackageManager, args: string) => `${runners[pm]} ${args}`

const isPackageManager = (value: unknown): value is PackageManager => PackageManagers.some((pm) => pm === value)

function readStored(): PackageManager {
  try {
    const stored = localStorage.getItem(StorageKey)
    return isPackageManager(stored) ? stored : DefaultPackageManager
  } catch {
    return DefaultPackageManager
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(ChangeEvent, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(ChangeEvent, onChange)
    window.removeEventListener("storage", onChange)
  }
}

/** The visitor's package manager, shared by every install command on the site and remembered between visits. Server renders and first paint use pnpm. */
export function usePackageManager() {
  const pm = React.useSyncExternalStore(subscribe, readStored, () => DefaultPackageManager)
  const setPm = React.useCallback((next: PackageManager) => {
    try {
      localStorage.setItem(StorageKey, next)
    } catch {
      // Storage is blocked: the choice still applies until the next page load.
    }
    window.dispatchEvent(new Event(ChangeEvent))
  }, [])
  return [pm, setPm] as const
}
