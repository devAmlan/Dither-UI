import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Loader } from "@/components/ditherui/loader"
import loaderCode from "@/components/ditherui/loader.tsx?raw"

const loaderUsageCode = `import { Loader } from "@/components/ditherui/loader"

export function Example() {
  return <Loader variant="dither" size={24} />
}`

const loaderProps = [
  { name: "variant", type: '"dither"', default: '"dither"' },
  { name: "size", type: "number", default: "24" },
  { name: "duration", type: "number", default: "1.6" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

export function LoaderPage() {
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
            <BreadcrumbPage>Loader</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Loader"
        description="Loading indicators in a few variants. Dither: nine blocks in a 3x3 cube; a wave sweeps diagonally from the top-left block to the bottom-right, each block swelling from a dot to full size and dimming back."
        component="loading"
        code={loaderCode}
        filename="components/ditherui/loader.tsx"
        usageCode={loaderUsageCode}
        props={loaderProps}
        renderPreview={() => (
          <div className="flex items-center justify-center py-8">
            <Loader size={24} />
          </div>
        )}
      />
    </div>
  )
}
