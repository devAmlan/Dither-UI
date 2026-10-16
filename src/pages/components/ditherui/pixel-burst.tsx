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
import { PixelBurst } from "@/components/ditherui/pixel-burst"
import pixelBurstCode from "@/components/ditherui/pixel-burst.tsx?raw"

const pixelBurstUsageCode = `import { PixelBurst } from "@/components/ditherui/pixel-burst"

export function Example() {
  return (
    <PixelBurst className="h-48 rounded-xl border">
      Click anywhere
    </PixelBurst>
  )
}`

const pixelBurstProps = [
  { name: "children", type: "React.ReactNode", default: "—" },
  { name: "count", type: "number", default: "10" },
  { name: "distance", type: "number", default: "44" },
  { name: "duration", type: "number", default: "650" },
  { name: "animated", type: "boolean", default: "true" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function PixelBurstPage() {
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
            <BreadcrumbPage>Pixel Burst</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Pixel Burst"
        description="A click spark. Wrap any area and every click sprays a ring of square pixels from the pointer: they fly outward with a spring-like ease, shrink and fade, then unmount. Spread and distance are jittered per click, and nothing fires under reduced motion."
        component="pixel-burst"
        code={pixelBurstCode}
        filename="components/ditherui/pixel-burst.tsx"
        usageCode={pixelBurstUsageCode}
        props={pixelBurstProps}
        renderPreview={() => (
          <PixelBurst className="flex h-56 w-full cursor-pointer items-center justify-center rounded-xl border bg-card text-sm text-muted-foreground select-none">
            Click anywhere
          </PixelBurst>
        )}
      />
      <ComponentGuide slug="pixel-burst" />
    </div>
  )
}
