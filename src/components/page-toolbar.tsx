import * as React from "react"
import { AnimatePresence, LayoutGroup, motion } from "framer-motion"
import {
  CheckIcon,
  ChevronsUpDownIcon,
  CopyIcon,
  LockIcon,
  MonitorIcon,
  SmartphoneIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type PageToolbarTab = "preview" | "usage" | "code"
export type PreviewDevice = "desktop" | "mobile"

const devices: { id: PreviewDevice; label: string; icon: React.ElementType }[] = [
  { id: "desktop", label: "Desktop preview", icon: MonitorIcon },
  { id: "mobile", label: "Mobile preview", icon: SmartphoneIcon },
]

const tabs: { id: PageToolbarTab; label: string }[] = [
  { id: "preview", label: "Preview" },
  { id: "usage", label: "Usage" },
  { id: "code", label: "Code" },
]

import { RegistryNamespace } from "@/lib/site-links"

type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

const packageManagers: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]

const installPrefix: Record<PackageManager, string> = {
  npm: "npx shadcn@latest add",
  pnpm: "pnpm dlx shadcn@latest add",
  yarn: "yarn dlx shadcn@latest add",
  bun: "bunx shadcn@latest add",
}

const boxTransition = { type: "spring", stiffness: 500, damping: 34, mass: 0.7 } as const
const contentFade = { duration: 0.16, delay: 0.05 }

function ToolbarIconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className="flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-background/60 hover:text-foreground"
    >
      {children}
    </button>
  )
}

export function PageToolbar({
  component,
  tab,
  onTabChange,
  device,
  onDeviceChange,
  codeLocked = false,
}: {
  component: string
  tab?: PageToolbarTab
  onTabChange?: (tab: PageToolbarTab) => void
  device?: PreviewDevice
  onDeviceChange?: (device: PreviewDevice) => void
  /** Shows a lock on the Code tab, for premium source the visitor doesn't own. */
  codeLocked?: boolean
}) {
  const [internalTab, setInternalTab] = React.useState<PageToolbarTab>("preview")
  const activeTab = tab ?? internalTab
  const [internalDevice, setInternalDevice] = React.useState<PreviewDevice>("desktop")
  const activeDevice = device ?? internalDevice
  const [installOpen, setInstallOpen] = React.useState(false)
  const [pm, setPm] = React.useState<PackageManager>("pnpm")
  const [copied, setCopied] = React.useState(false)

  function setTab(next: PageToolbarTab) {
    setInternalTab(next)
    onTabChange?.(next)
  }

  function setDevice(next: PreviewDevice) {
    setInternalDevice(next)
    onDeviceChange?.(next)
  }

  const command = `${installPrefix[pm]} ${RegistryNamespace}/${component}`

  return (
    <LayoutGroup id={component}>
      <div className="flex max-w-full flex-wrap items-center gap-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {installOpen ? (
            <motion.div
              key="expanded"
              layoutId="install-toolbar"
              transition={boxTransition}
              className="bezel-frame-sm flex max-w-full items-center overflow-x-auto [scrollbar-width:none]"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={contentFade}
                className="flex h-6 items-center gap-2 px-2"
              >
                <ToolbarIconButton label="Close" onClick={() => setInstallOpen(false)}>
                  <XIcon className="size-3.5" />
                </ToolbarIconButton>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex shrink-0 items-center gap-1 text-sm font-medium outline-none">
                    {pm}
                    <ChevronsUpDownIcon className="size-3 text-muted-foreground" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="min-w-24">
                    <DropdownMenuRadioGroup
                      value={pm}
                      onValueChange={(value) => setPm(value as PackageManager)}
                    >
                      {packageManagers.map((p) => (
                        <DropdownMenuRadioItem key={p} value={p} className="py-2 pl-2.5">
                          {p}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>

                <span className="h-4 w-px shrink-0 bg-border" />

                <code className="whitespace-nowrap text-sm text-muted-foreground">
                  {installPrefix[pm]} <span className="text-primary">{RegistryNamespace}/{component}</span>
                </code>

                <ToolbarIconButton
                  label="Copy install command"
                  onClick={async () => {
                    await navigator.clipboard.writeText(command)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1500)
                  }}
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copied ? "check" : "copy"}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex"
                    >
                      {copied ? (
                        <CheckIcon className="size-3.5 text-status-good" />
                      ) : (
                        <CopyIcon className="size-3.5" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </ToolbarIconButton>
              </motion.div>
            </motion.div>
          ) : (
            <motion.button
              key="collapsed"
              layoutId="install-toolbar"
              transition={boxTransition}
              onClick={() => setInstallOpen(true)}
              className="bezel-frame-sm flex items-center overflow-hidden text-sm font-medium"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={contentFade}
                className="bezel-chip flex h-6 items-center px-3"
              >
                Install
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="bezel-frame-sm flex items-center">
          {tabs.map(({ id, label }) => (
            <React.Fragment key={id}>
                            <button
                onClick={() => setTab(id)}
                className="relative flex h-6 items-center justify-center rounded-lg px-3"
              >
                {activeTab === id && (
                  <motion.span
                    layoutId="page-toolbar-active"
                    className="bezel-chip absolute inset-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex items-center gap-1 text-sm font-medium transition-colors",
                    activeTab === id ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {label}
                  {id === "code" && codeLocked && <LockIcon className="size-3" />}
                </span>
              </button>
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {activeTab === "preview" && (
            <motion.div
              key="device-toggle"
              initial={{ opacity: 0, scale: 0.9, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: "auto" }}
              exit={{ opacity: 0, scale: 0.9, width: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="bezel-frame-sm hidden items-center overflow-hidden sm:flex"
            >
              {devices.map(({ id, label, icon: Icon }) => (
                <React.Fragment key={id}>
                                    <button
                    aria-label={label}
                    onClick={() => setDevice(id)}
                    className="relative flex size-6 items-center justify-center rounded-lg"
                  >
                    {activeDevice === id && (
                      <motion.span
                        layoutId="page-toolbar-device-active"
                        className="bezel-chip absolute inset-0"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <Icon
                      className={cn(
                        "relative z-10 size-3.5 transition-colors",
                        activeDevice === id ? "text-foreground" : "text-muted-foreground"
                      )}
                    />
                  </button>
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  )
}
