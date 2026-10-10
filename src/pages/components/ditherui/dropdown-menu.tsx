import * as React from "react"
import { Link } from "@tanstack/react-router"
import {
  CreditCardIcon,
  KeyboardIcon,
  LifeBuoyIcon,
  LogOutIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"
import { MotionButton } from "@/components/ditherui/motion-button"
import { Separator } from "@/components/ui/separator"
import { MorphDropdownMenu, type MorphMenuItem } from "@/components/ditherui/morph-dropdown-menu"
import morphDropdownMenuCode from "@/components/ditherui/morph-dropdown-menu.tsx?raw"

const dropdownMenuCode = `import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"

export {
  DropdownMenuPortal,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"

const DropdownMenuOpenContext = React.createContext(false)

const contentVariants = {
  hidden: { opacity: 0, scale: 0.9, y: -6, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 420,
      damping: 32,
      mass: 0.7,
      staggerChildren: 0.03,
      delayChildren: 0.02,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -4,
    filter: "blur(4px)",
    transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: -6, filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 500, damping: 30 },
  },
}

function DropdownMenu({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false)
  const isOpen = open ?? internalOpen

  function handleOpenChange(next: boolean) {
    setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <DropdownMenuPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} {...props}>
      <DropdownMenuOpenContext.Provider value={isOpen}>{children}</DropdownMenuOpenContext.Provider>
    </DropdownMenuPrimitive.Root>
  )
}

function DropdownMenuTrigger(props: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 4,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  const isOpen = React.useContext(DropdownMenuOpenContext)

  return (
    <AnimatePresence>
      {isOpen && (
        <DropdownMenuPrimitive.Portal forceMount>
          {/* Radix positions this element via its own transform — keep framer-motion off it
              and animate a nested div instead, or the two fight over \`transform\`. */}
          <DropdownMenuPrimitive.Content
            forceMount
            sideOffset={sideOffset}
            align={align}
            className="z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 overflow-hidden rounded-lg"
            {...props}
          >
            <motion.div
              data-slot="dropdown-menu-content"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                "origin-(--radix-dropdown-menu-content-transform-origin) max-h-(--radix-dropdown-menu-content-available-height) overflow-x-hidden overflow-y-auto rounded-lg bg-popover/80 p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 supports-backdrop-filter:backdrop-blur-md",
                className
              )}
            >
              {children}
            </motion.div>
          </DropdownMenuPrimitive.Content>
        </DropdownMenuPrimitive.Portal>
      )}
    </AnimatePresence>
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <DropdownMenuPrimitive.Item asChild data-slot="dropdown-menu-item" data-inset={inset} data-variant={variant} {...props}>
      <motion.div
        variants={itemVariants}
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",
          className
        )}
      >
        {children}
      </motion.div>
    </DropdownMenuPrimitive.Item>
  )
}

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }`

const dropdownMenuUsageCode = `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"
import { MotionButton } from "@/components/ditherui/motion-button"

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <MotionButton variant="outline">Open menu</MotionButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`

const dropdownMenuProps = [
  { name: "open", type: "boolean", default: "—" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "align", type: '"start" | "center" | "end"', default: '"start"' },
  { name: "sideOffset", type: "number", default: "4" },
]

const morphDropdownMenuUsageCode = `import { SettingsIcon, LogOutIcon } from "lucide-react"
import { MorphDropdownMenu } from "@/components/ditherui/morph-dropdown-menu"

export function Example() {
  return (
    <MorphDropdownMenu
      trigger="Account"
      items={[
        { value: "settings", label: "Settings", icon: <SettingsIcon className="size-4" />, shortcut: "⌘,", onSelect: () => {} },
        { value: "logout", label: "Log out", icon: <LogOutIcon className="size-4" />, destructive: true, separatorBefore: true },
      ]}
    />
  )
}`

const morphDropdownMenuProps = [
  {
    name: "items",
    type: "{ value: string; label: string; icon?: ReactNode; shortcut?: string; destructive?: boolean; separatorBefore?: boolean; onSelect?: () => void }[]",
    default: "—",
  },
  { name: "trigger", type: "ReactNode", default: "—" },
  { name: "header", type: "ReactNode", default: "—" },
  { name: "openWidth", type: "number", default: "264" },
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
  { name: "align", type: '"start" | "end"', default: '"start"' },
  { name: "className", type: "string", default: "—" },
]

const iconClass = "size-4 text-muted-foreground"

function AccountMenuPreview() {
  const [lastAction, setLastAction] = React.useState<string | null>(null)
  const items: MorphMenuItem[] = [
    { value: "profile", label: "Profile", icon: <UserIcon className={iconClass} /> },
    { value: "billing", label: "Billing", icon: <CreditCardIcon className={iconClass} /> },
    { value: "team", label: "Team", icon: <UsersIcon className={iconClass} /> },
    { value: "settings", label: "Settings", icon: <SettingsIcon className={iconClass} />, shortcut: "⌘,", separatorBefore: true },
    { value: "shortcuts", label: "Keyboard shortcuts", icon: <KeyboardIcon className={iconClass} />, shortcut: "⌘K" },
    { value: "support", label: "Support", icon: <LifeBuoyIcon className={iconClass} /> },
    { value: "logout", label: "Log out", icon: <LogOutIcon className="size-4" />, destructive: true, separatorBefore: true },
  ].map((item) => ({ ...item, onSelect: () => setLastAction(item.label) }))

  return (
    <div className="flex min-h-[26rem] flex-col items-start gap-4">
      <MorphDropdownMenu
        items={items}
        header={
          <div>
            <p className="font-medium">Ava Chen</p>
            <p className="text-xs text-muted-foreground">ava@acme.co · Pro plan</p>
          </div>
        }
        trigger={
          <span className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-muted text-[10px] font-medium">AC</span>
            Ava Chen
          </span>
        }
      />
      <p className="text-sm text-muted-foreground">{lastAction ? `Selected: ${lastAction}` : "Open the menu and pick something."}</p>
    </div>
  )
}

export function DropdownMenuPage() {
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
            <BreadcrumbPage>Dropdown Menu</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Dropdown Menu"
        description="Content blurs and springs into place with items staggering in right behind it, instead of a flat fade — the pattern behind the sidebar's account menu and every 'model' picker in the AI components."
        component="dropdown-menu"
        code={dropdownMenuCode}
        filename="components/ditherui/motion-dropdown-menu.tsx"
        usageCode={dropdownMenuUsageCode}
        props={dropdownMenuProps}
        renderPreview={() => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <MotionButton variant="outline">Open menu</MotionButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserIcon />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <SettingsIcon />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCardIcon />
                Billing
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Morph Dropdown Menu"
        description="A dropdown menu where the trigger itself morphs into the menu. A single surface grows from the button's own size to the full menu in width and height, with the trigger row staying put on top. Items stagger in, a highlight glides between them, and arrow keys, Enter and Escape work from the trigger. The demo is an account menu with a profile header and a destructive Log out."
        component="morph-dropdown-menu"
        code={morphDropdownMenuCode}
        filename="components/ditherui/morph-dropdown-menu.tsx"
        usageCode={morphDropdownMenuUsageCode}
        props={morphDropdownMenuProps}
        renderPreview={() => <AccountMenuPreview />}
      />
    </div>
  )
}
