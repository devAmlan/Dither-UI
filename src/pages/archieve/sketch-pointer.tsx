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
import { SketchPointer } from "@/components/sketch-pointer"
import sketchPointerCode from "@/components/sketch-pointer.tsx?raw"

const sketchPointerUsageCode = `import { SketchPointer } from "@/components/sketch-pointer"

export function Example() {
  return <SketchPointer label="Start here" side="right" />
}`

const sketchPointerProps = [
  { name: "label", type: "string", default: '"Look here"' },
  { name: "side", type: '"left" | "right"', default: '"right"' },
  { name: "duration", type: "number", default: "4" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function SketchPointerPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/archieve">Archive</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Sketch Pointer</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Sketch Pointer"
        description="A handwritten note with a sketched arrow pointing the way. The label writes on from left to right while it sharpens out of a soft blur, the wobbly arrow draws itself and comes into focus, the head flicks in last, then it all holds for a beat and blurs away before looping. Set side to left to mirror it. With reduced motion it shows the finished sketch."
        component="sketch-pointer"
        code={sketchPointerCode}
        filename="components/sketch-pointer.tsx"
        usageCode={sketchPointerUsageCode}
        props={sketchPointerProps}
        renderPreview={() => (
          <div className="flex flex-col items-center gap-10 py-6">
            <SketchPointer label="Start here" />
            <SketchPointer label="Try this" side="left" />
          </div>
        )}
      />
    </div>
  )
}
