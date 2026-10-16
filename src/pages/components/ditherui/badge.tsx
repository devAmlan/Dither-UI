import * as React from "react"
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
import { Badge } from "@/components/ditherui/motion-badge"
import badgeCode from "@/components/ditherui/motion-badge.tsx?raw"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const badgeUsageCode = `import { Badge } from "@/components/ditherui/motion-badge"

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <Badge>New</Badge>
      <Badge variant="outline">Beta</Badge>
      <Badge variant="destructive">Past due</Badge>
      <Badge
        variant="tag"
        tag={
          <>
            <Avatar><AvatarFallback>M</AvatarFallback></Avatar>
            Maya
          </>
        }
      >
        Your free trial ends in 3 days
      </Badge>
    </div>
  )
}`

const badgeProps = [
  { name: "variant", type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link" | "tag"', default: '"default"' },
  { name: "tag", type: "ReactNode", default: '— (variant "tag": the solid left pill, e.g. avatar + name)' },
  { name: "onDismiss", type: "() => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function BadgePage() {
  const [tags, setTags] = React.useState(["React", "Tailwind", "Motion"])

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
            <BreadcrumbPage>Badge</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Badge"
        description="A status pill that pops in with a spring instead of appearing instantly, with an optional dismiss button for removable tags — plan tiers, feature flags, filter chips. The tag variant pairs a solid pill (an avatar and a name) with a tinted message, for notices such as a name next to a trial reminder. The solid pill slides in first, then the message fades in behind it."
        component="badge"
        code={badgeCode}
        filename="components/ditherui/motion-badge.tsx"
        usageCode={badgeUsageCode}
        props={badgeProps}
        renderPreview={() => (
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Past due</Badge>
              <Badge variant="outline">Beta</Badge>
              <Badge variant="ghost">Draft</Badge>
            </div>
            <Badge
              variant="tag"
              tag={
                <>
                  <Avatar>
                    <AvatarFallback>M</AvatarFallback>
                  </Avatar>
                  Maya
                </>
              }
            >
              Your free trial ends in 3 days
            </Badge>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" onDismiss={() => setTags((prev) => prev.filter((t) => t !== tag))}>
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      />
      <ComponentGuide slug="badge" />
    </div>
  )
}
