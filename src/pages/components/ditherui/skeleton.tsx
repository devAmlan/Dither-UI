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
import { Skeleton } from "@/components/ditherui/motion-skeleton"
import { SkeletonReloadCard } from "@/components/ditherui/skeleton-reload-card"
import skeletonReloadCardCode from "@/components/ditherui/skeleton-reload-card.tsx?raw"
import { Separator } from "@/components/ui/separator"
import skeletonCode from "@/components/ditherui/motion-skeleton.tsx?raw"

const skeletonUsageCode = `import { Skeleton } from "@/components/ditherui/motion-skeleton"

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  )
}`

const skeletonProps = [
  { name: "animated", type: "boolean", default: "true" },
  { name: "className", type: "string", default: "—" },
]

export function SkeletonPage() {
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
            <BreadcrumbPage>Skeleton</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Skeleton"
        description="A shimmer sweep instead of a flat pulse — the loading affordance that reads as premium instead of merely 'not broken.' Pure CSS, no JS animation loop."
        component="skeleton"
        slug="motion-skeleton"
        code={skeletonCode}
        filename="components/ditherui/motion-skeleton.tsx"
        usageCode={skeletonUsageCode}
        props={skeletonProps}
        renderPreview={() => (
          <div className="flex w-full max-w-xs items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Skeleton on load"
        description="Shows the skeleton on first render and on every reload, then crossfades into the real content."
        component="skeleton-reload-card"
        code={skeletonReloadCardCode}
        filename="components/ditherui/skeleton-reload-card.tsx"
        usageCode={`import { SkeletonReloadCard } from "@/components/ditherui/skeleton-reload-card"\n\nexport function Example() {\n  return <SkeletonReloadCard />\n}`}
        props={[]}
        renderPreview={() => <SkeletonReloadCard />}
      />
      <ComponentGuide slug="skeleton" />
    </div>
  )
}
