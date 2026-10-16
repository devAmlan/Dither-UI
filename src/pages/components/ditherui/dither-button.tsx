import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, DownloadIcon } from "lucide-react"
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
import { DitherButton } from "@/components/ditherui/dither-button"
import ditherButtonCode from "@/components/ditherui/dither-button.tsx?raw"

const ditherButtonUsageCode = `import { ArrowRightIcon } from "lucide-react"
import { DitherButton } from "@/components/ditherui/dither-button"

export function Example() {
  return <DitherButton icon={<ArrowRightIcon />}>Get started</DitherButton>
}`

const ditherButtonProps = [
  { name: "children", type: "React.ReactNode", default: "—" },
  { name: "size", type: '"sm" | "md" | "lg"', default: '"md"' },
  { name: "icon", type: "React.ReactNode", default: "—" },
  { name: "loading", type: "boolean", default: "false" },
  { name: "...button props", type: "React.ComponentProps<\"button\">", default: "—" },
]

export function DitherButtonPage() {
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
            <BreadcrumbPage>Dither Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Dither Button"
        description="A square-cornered, hard-edged button. Hovering grows a dithered fill from the exact spot the pointer entered and follows it around, then shrinks away when you leave; the label stays crisp on top of it. Pressing sinks the button into its offset shadow. Needs lib/use-dither-spot.ts and lib/dither.ts, which the other dither components already share."
        component="dither-button"
        code={ditherButtonCode}
        filename="components/ditherui/dither-button.tsx"
        usageCode={ditherButtonUsageCode}
        props={ditherButtonProps}
        renderPreview={() => (
          <div className="flex flex-wrap items-center justify-center gap-5">
            <DitherButton size="sm">Small</DitherButton>
            <DitherButton icon={<ArrowRightIcon />}>Get started</DitherButton>
            <DitherButton size="lg" icon={<DownloadIcon />}>Download</DitherButton>
            <DitherButton disabled>Disabled</DitherButton>
          </div>
        )}
      />
      <ComponentGuide slug="dither-button" />
    </div>
  )
}
