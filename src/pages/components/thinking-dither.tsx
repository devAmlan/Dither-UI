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
import { ThinkingDither } from "@/components/thinking-dither"
import thinkingDitherCode from "@/components/thinking-dither.tsx?raw"

const thinkingDitherUsageCode = `import { ThinkingDither } from "@/components/thinking-dither"

export function Example() {
  return <ThinkingDither phrases={["Searching", "Reasoning", "Writing"]} />
}`

const thinkingDitherProps = [
  { name: "phrases", type: "string[]", default: '["Reading your question", "Weighing the options", "Drafting an answer"]' },
  { name: "className", type: "string", default: "—" },
]

export function ThinkingDitherPage() {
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
            <BreadcrumbPage>Thinking Dither</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Thinking Dither"
        description="A 'thinking' indicator for AI replies: a breathing orb rendered in ordered dither — pixels switch on and off against a Bayer threshold as the shape pulses and swirls — beside a status line that rolls through phrases with pulsing dots."
        component="thinking-dither"
        code={thinkingDitherCode}
        filename="components/thinking-dither.tsx"
        usageCode={thinkingDitherUsageCode}
        props={thinkingDitherProps}
        renderPreview={() => <ThinkingDither />}
      />
    </div>
  )
}
