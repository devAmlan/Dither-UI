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
import { DitherAvatar } from "@/components/ditherui/dither-avatar"
import ditherAvatarCode from "@/components/ditherui/dither-avatar.tsx?raw"

const names = ["Ava Chen", "Marcus Reid", "Priya Nair", "Jonas Weber", "Sofia Rossi", "Liam Cole", "Maya Patel", "Noah Reyes", "Zoe Kim", "Omar Haddad", "Ines Duarte", "Kai Tanaka"]

const ditherAvatarUsageCode = `import { DitherAvatar } from "@/components/ditherui/dither-avatar"

export function Example() {
  return <DitherAvatar name="Ava Chen" size={48} />
}`

const ditherAvatarProps = [
  { name: "name", type: "string", default: "—" },
  { name: "size", type: "number", default: "48" },
  { name: "animated", type: "boolean", default: "true" },
  { name: "className", type: "string", default: "—" },
]

export function DitherAvatarPage() {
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
            <BreadcrumbPage>Dither Avatar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Dither Avatar"
        description="A pixel-art avatar generated from a name: a left-right mirrored grid of solid and checker-dithered cells in one of nine colors, the same every time for the same name. Avatars pop in with a spring; hover one and it tilts up while its dithered cells flip their checker phase. Reduced motion skips the pop and the tilt."
        component="dither-avatar"
        code={ditherAvatarCode}
        filename="components/ditherui/dither-avatar.tsx"
        usageCode={ditherAvatarUsageCode}
        props={ditherAvatarProps}
        renderPreview={() => (
          <div className="flex max-w-md flex-wrap items-center justify-center gap-6">
            {names.map((name) => (
              <DitherAvatar key={name} name={name} size={56} />
            ))}
          </div>
        )}
      />
      <ComponentGuide slug="dither-avatar" />
    </div>
  )
}
