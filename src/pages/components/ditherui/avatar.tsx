import { Link } from "@tanstack/react-router"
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
import { AvatarStack } from "@/components/ditherui/avatar-stack"
import avatarStackCode from "@/components/ditherui/avatar-stack.tsx?raw"

const avatarStackUsageCode = `import { AvatarStack } from "@/components/ditherui/avatar-stack"

export function Example() {
  return (
    <AvatarStack
      max={3}
      items={[
        { name: "Ava Chen" },
        { name: "Marcus Reid" },
        { name: "Priya Nair" },
        { name: "Jonas Weber" },
        { name: "Sofia Rossi" },
      ]}
    />
  )
}`

const avatarStackProps = [
  { name: "items", type: "AvatarStackItem[]", default: "—" },
  { name: "max", type: "number", default: "3" },
  { name: "className", type: "string", default: "—" },
]

export function AvatarPage() {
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
            <BreadcrumbPage>Avatar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Avatar"
        description="A stack of overlapping avatars with a staggered entrance animation and a fan-out hover effect. Falls back to initials on soft radial-gradient profile orbs when no image is set."
        component="avatar-stack"
        code={avatarStackCode}
        filename="components/ditherui/avatar-stack.tsx"
        usageCode={avatarStackUsageCode}
        props={avatarStackProps}
        renderPreview={() => (
          <AvatarStack
            max={3}
            items={[
              { name: "Ava Chen" },
              { name: "Marcus Reid" },
              { name: "Priya Nair" },
              { name: "Jonas Weber" },
              { name: "Sofia Rossi" },
            ]}
          />
        )}
      />
      <ComponentGuide slug="avatar" />
    </div>
  )
}
