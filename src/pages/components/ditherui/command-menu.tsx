import { Link } from "@tanstack/react-router"
import {
  FileIcon,
  HomeIcon,
  SettingsIcon,
  UserIcon,
  CreditCardIcon,
  LogOutIcon,
} from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { CommandMenu } from "@/components/ditherui/motion-command"

const commandCode = `import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ditherui/motion-dialog"
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group"
import {
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
} from "@/components/ui/command"

export { CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut }
export { CommandSeparator } from "@/components/ui/command"

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  ...props
}: React.ComponentProps<typeof Dialog> & { title?: string; description?: string; className?: string }) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        showCloseButton={false}
        className={cn("top-1/3 max-w-lg translate-y-0 overflow-hidden rounded-xl! p-0", className)}
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  large = false,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input> & { large?: boolean }) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className={cn("h-9! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!", large && "h-12! rounded-xl!")}>
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn("w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", large && "text-base", className)}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className={cn("size-4 shrink-0 opacity-50", large && "size-5")} />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export type CommandMenuItem = {
  value: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  onSelect: () => void
}

export type CommandMenuGroup = {
  heading: string
  items: CommandMenuItem[]
}

/**
 * A ready-to-drop-in ⌘K palette: owns its own open state, listens for
 * Cmd/Ctrl+K globally, and renders a search trigger. Pass \`groups\` for the
 * actual command list.
 */
function CommandMenu({
  groups,
  placeholder = "Search...",
  triggerClassName,
}: {
  groups: CommandMenuGroup[]
  placeholder?: string
  triggerClassName?: string
}) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex h-9 w-64 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm text-muted-foreground shadow-xs outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
          triggerClassName
        )}
      >
        <SearchIcon className="size-4 shrink-0" />
        <span className="flex-1 text-left">{placeholder}</span>
        <kbd className="pointer-events-none inline-flex h-5 items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
          <span>⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput large placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group.heading} heading={group.heading}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.value}
                    value={item.value}
                    onSelect={() => {
                      item.onSelect()
                      setOpen(false)
                    }}
                  >
                    {item.icon}
                    {item.label}
                    {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export { Command, CommandDialog, CommandInput, CommandMenu }`

const commandUsageCode = `import { HomeIcon, SettingsIcon } from "lucide-react"
import { CommandMenu } from "@/components/ditherui/motion-command"

export function Example() {
  return (
    <CommandMenu
      placeholder="Search pages, actions..."
      groups={[
        {
          heading: "Navigation",
          items: [
            { value: "home", label: "Home", icon: <HomeIcon />, onSelect: () => {} },
            { value: "settings", label: "Settings", icon: <SettingsIcon />, onSelect: () => {} },
          ],
        },
      ]}
    />
  )
}`

const commandProps = [
  { name: "groups", type: "CommandMenuGroup[]", default: "—" },
  { name: "placeholder", type: "string", default: '"Search..."' },
  { name: "triggerClassName", type: "string", default: "—" },
]

export function CommandMenuPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Command Menu</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Command Menu"
        description="A ⌘K palette that owns its own open state and keyboard shortcut — click the trigger or press Cmd/Ctrl+K. The single highest-perceived-craft feature a solo dev can ship in an afternoon."
        component="command"
        code={commandCode}
        filename="components/ditherui/motion-command.tsx"
        usageCode={commandUsageCode}
        props={commandProps}
        renderPreview={() => (
          <CommandMenu
            placeholder="Search pages, actions..."
            groups={[
              {
                heading: "Navigation",
                items: [
                  { value: "home", label: "Home", icon: <HomeIcon />, shortcut: "H", onSelect: () => {} },
                  { value: "docs", label: "Documents", icon: <FileIcon />, onSelect: () => {} },
                  { value: "settings", label: "Settings", icon: <SettingsIcon />, shortcut: "S", onSelect: () => {} },
                ],
              },
              {
                heading: "Account",
                items: [
                  { value: "profile", label: "Profile", icon: <UserIcon />, onSelect: () => {} },
                  { value: "billing", label: "Billing", icon: <CreditCardIcon />, onSelect: () => {} },
                  { value: "logout", label: "Log out", icon: <LogOutIcon />, onSelect: () => {} },
                ],
              },
            ]}
          />
        )}
      />
    </div>
  )
}
