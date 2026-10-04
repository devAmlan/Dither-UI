import { Link } from "@tanstack/react-router"
import { InboxIcon, BellIcon, SettingsIcon, UserIcon } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/motion-tabs"

const tabsCode = `import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"

export type TabsVariant = "default" | "underline" | "morph" | "icon"

const TabsValueContext = React.createContext<string | undefined>(undefined)
// Scopes the shared-layout pill/underline ids to one Tabs instance, so two
// Tabs on the same page never steal each other's highlight.
const TabsIdContext = React.createContext("")
const TabsVariantContext = React.createContext<TabsVariant>("default")

function Tabs({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const activeValue = value ?? internalValue
  const instanceId = React.useId()

  function handleValueChange(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      value={activeValue}
      onValueChange={handleValueChange}
      className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)}
      {...props}
    >
      <TabsIdContext.Provider value={instanceId}>
        <TabsValueContext.Provider value={activeValue}>{children}</TabsValueContext.Provider>
      </TabsIdContext.Provider>
    </TabsPrimitive.Root>
  )
}

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & { variant?: TabsVariant }) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-variant={variant}
        className={cn(
          "inline-flex w-fit items-center justify-center text-muted-foreground group-data-horizontal/tabs:h-10 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
          variant === "underline"
            ? "gap-4 border-b group-data-vertical/tabs:border-r group-data-vertical/tabs:border-b-0"
            : variant === "icon"
              ? "gap-1"
              : "rounded-lg bg-muted p-[3px]",
          className
        )}
        {...props}
      />
    </TabsVariantContext.Provider>
  )
}

function TabsTrigger({
  className,
  value,
  children,
  icon,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> & { icon?: React.ReactNode }) {
  const activeValue = React.useContext(TabsValueContext)
  const variant = React.useContext(TabsVariantContext)
  const instanceId = React.useContext(TabsIdContext)
  const isActive = activeValue === value

  if (variant === "icon") {
    return (
      <TabsPrimitive.Trigger value={value} asChild {...props}>
        <motion.button
          data-slot="tabs-trigger"
          layout
          transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
          className={cn(
            "relative z-10 inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
            isActive
              ? "bg-accent px-3.5 py-2 text-accent-foreground"
              : "size-9 text-muted-foreground hover:bg-muted hover:text-foreground",
            className
          )}
        >
          {icon}
          <AnimatePresence initial={false}>
            {isActive && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.25, delay: 0.12, ease: "easeOut" } }}
                exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeIn" } }}
                className="whitespace-nowrap"
              >
                {children}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </TabsPrimitive.Trigger>
    )
  }

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "relative z-10 inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        variant === "underline"
          ? "h-10 px-1 pb-3 group-data-vertical/tabs:h-auto group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:px-3 group-data-vertical/tabs:py-1.5"
          : "h-[calc(100%-1px)] flex-1 rounded-md px-4 py-1.5 group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start",
        isActive ? "text-foreground" : "text-foreground/60 hover:text-foreground",
        className
      )}
      {...props}
    >
      {isActive && variant === "default" && (
        <motion.span
          layoutId={"tabs-active-pill-" + instanceId}
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className="absolute inset-0 -z-10 rounded-md bg-background shadow-sm dark:border dark:border-input dark:bg-input/30"
        />
      )}
      {isActive && variant === "morph" && (
        <motion.span
          layoutId={"tabs-active-pill-morph-" + instanceId}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="absolute inset-0 -z-10 rounded-md bg-background shadow-sm dark:border dark:border-input dark:bg-input/30"
        />
      )}
      {variant === "morph" ? (
        <span className="relative inline-flex overflow-hidden py-0.5">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={isActive ? "active" : "inactive"}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="inline-flex"
            >
              {children}
            </motion.span>
          </AnimatePresence>
        </span>
      ) : (
        children
      )}
      {isActive && variant === "underline" && (
        <motion.span
          layoutId={"tabs-active-underline-" + instanceId}
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground"
        />
      )}
    </TabsPrimitive.Trigger>
  )
}

function TabsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content data-slot="tabs-content" asChild {...props}>
      <motion.div
        initial={{ opacity: 0, filter: "blur(6px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className={cn("flex-1 text-sm outline-none", className)}
      >
        {children}
      </motion.div>
    </TabsPrimitive.Content>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }`

const tabsUsageCode = `import { InboxIcon, BellIcon } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/motion-tabs"

export function Example() {
  return (
    <Tabs defaultValue="inbox" className="w-72">
      <TabsList variant="icon">
        <TabsTrigger value="inbox" icon={<InboxIcon />}>
          Inbox
        </TabsTrigger>
        <TabsTrigger value="alerts" icon={<BellIcon />}>
          Alerts
        </TabsTrigger>
      </TabsList>
      <TabsContent value="inbox">Catch up on unread conversations.</TabsContent>
      <TabsContent value="alerts">Stay on top of new alerts.</TabsContent>
    </Tabs>
  )
}`

const tabsProps = [
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "—" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
  { name: "variant", type: '"default" | "underline" | "morph" | "icon"', default: '"default"' },
  { name: "icon", type: "React.ReactNode", default: "—" },
]

export function TabsPage() {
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
            <BreadcrumbPage>Tabs</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Tabs"
        description="Tabs with an active-tab indicator that shares a layout id across triggers, so it glides to the newly selected tab instead of popping in place. Switch the indicator style with the variant prop."
        component="tabs"
        code={tabsCode}
        filename="components/motion-tabs.tsx"
        usageCode={tabsUsageCode}
        props={tabsProps}
        renderPreview={() => (
          <div className="flex flex-col gap-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Default</p>
              <Tabs defaultValue="inbox" className="w-72">
                <TabsList>
                  <TabsTrigger value="inbox">Inbox</TabsTrigger>
                  <TabsTrigger value="messages">Messages</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="inbox" className="p-2 text-muted-foreground">
                  Catch up on unread conversations.
                </TabsContent>
                <TabsContent value="messages" className="p-2 text-muted-foreground">
                  See recent messages from your team.
                </TabsContent>
                <TabsContent value="notifications" className="p-2 text-muted-foreground">
                  Control which alerts you receive.
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Underline</p>
              <Tabs defaultValue="inbox" className="w-72">
                <TabsList variant="underline">
                  <TabsTrigger value="inbox">Inbox</TabsTrigger>
                  <TabsTrigger value="messages">Messages</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="inbox" className="p-2 text-muted-foreground">
                  Catch up on unread conversations.
                </TabsContent>
                <TabsContent value="messages" className="p-2 text-muted-foreground">
                  See recent messages from your team.
                </TabsContent>
                <TabsContent value="notifications" className="p-2 text-muted-foreground">
                  Control which alerts you receive.
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Morph Tabs</p>
              <Tabs defaultValue="inbox" className="w-72">
                <TabsList variant="morph">
                  <TabsTrigger value="inbox">Inbox</TabsTrigger>
                  <TabsTrigger value="messages">Messages</TabsTrigger>
                  <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="inbox" className="p-2 text-muted-foreground">
                  Catch up on unread conversations.
                </TabsContent>
                <TabsContent value="messages" className="p-2 text-muted-foreground">
                  See recent messages from your team.
                </TabsContent>
                <TabsContent value="notifications" className="p-2 text-muted-foreground">
                  Control which alerts you receive.
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Icon — label reveals on select</p>
              <Tabs defaultValue="inbox" className="w-72">
                <TabsList variant="icon">
                  <TabsTrigger value="inbox" icon={<InboxIcon />}>
                    Inbox
                  </TabsTrigger>
                  <TabsTrigger value="alerts" icon={<BellIcon />}>
                    Alerts
                  </TabsTrigger>
                  <TabsTrigger value="account" icon={<UserIcon />}>
                    Account
                  </TabsTrigger>
                  <TabsTrigger value="settings" icon={<SettingsIcon />}>
                    Settings
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="inbox" className="p-2 text-muted-foreground">
                  Catch up on unread conversations.
                </TabsContent>
                <TabsContent value="alerts" className="p-2 text-muted-foreground">
                  Stay on top of new alerts.
                </TabsContent>
                <TabsContent value="account" className="p-2 text-muted-foreground">
                  Manage your profile details.
                </TabsContent>
                <TabsContent value="settings" className="p-2 text-muted-foreground">
                  Configure preferences for this workspace.
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      />
    </div>
  )
}
