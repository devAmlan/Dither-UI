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
import { ImageGeneration } from "@/components/ditherui/image-generation"
import imageGenerationCode from "@/components/ditherui/image-generation.tsx?raw"

const imageGenerationUsageCode = `import { ImageGeneration } from "@/components/ditherui/image-generation"

export function Example() {
  return <ImageGeneration prompt="a misty mountain range under a full moon" size="1024 × 1024" />
}`

const imageGenerationProps = [
  { name: "prompt", type: "string", default: '"a misty mountain range under a full moon"' },
  { name: "size", type: "string", default: '"1024 × 1024"' },
  { name: "duration", type: "number", default: "6000" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function ImageGenerationPage() {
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
            <BreadcrumbPage>Image Generation</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Image Generation"
        description="A generation card laid out like a render job. A step bar (Compose, Render, Refine, Upscale) carries a sliding highlight with a shimmering active label and checkmarks on finished steps, next to a live percentage. Below, the scene is hidden under an ordered-dither cover: as progress climbs, pixels switch off against a Bayer threshold, left edge first, until the scene is fully revealed and settles into place. A hairline progress bar runs along the bottom edge; the footer holds the prompt, output size and a Replay button."
        component="image-generation"
        code={imageGenerationCode}
        filename="components/ditherui/image-generation.tsx"
        usageCode={imageGenerationUsageCode}
        props={imageGenerationProps}
        renderPreview={() => <ImageGeneration />}
      />
      <ComponentGuide slug="image-generation" />
    </div>
  )
}
