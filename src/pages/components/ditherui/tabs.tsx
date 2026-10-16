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
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ditherui/motion-tabs"
import tabsCode from "@/components/ditherui/motion-tabs.tsx?raw"

const tabsUsageCode = `import { InboxIcon, BellIcon } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ditherui/motion-tabs"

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
        filename="components/ditherui/motion-tabs.tsx"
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
      <ComponentGuide slug="tabs" />
    </div>
  )
}
