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
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { CommandMenu } from "@/components/ditherui/motion-command"
import commandCode from "@/components/ditherui/motion-command.tsx?raw"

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
  { name: "open", type: "boolean", default: "—" },
  { name: "defaultOpen", type: "boolean", default: "false" },
  { name: "onOpenChange", type: "(open: boolean) => void", default: "—" },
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
      <ComponentGuide slug="command-menu" />
    </div>
  )
}
