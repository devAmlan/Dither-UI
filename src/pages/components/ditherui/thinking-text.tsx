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
import { ThinkingText } from "@/components/ditherui/thinking-text"
import thinkingTextCode from "@/components/ditherui/thinking-text.tsx?raw"

const thinkingTextUsageCode = `import { ThinkingText } from "@/components/ditherui/thinking-text"

export function Example() {
  return <ThinkingText phrases={["Thinking", "Searching the web"]} />
}`

const thinkingTextProps = [
  { name: "phrases", type: "string[]", default: '["Thinking", "Reading the context", …]' },
  { name: "showElapsed", type: "boolean", default: "true" },
  { name: "interval", type: "number", default: "2400" },
  { name: "paused", type: "boolean", default: "false" },
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function ThinkingTextPage() {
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
            <BreadcrumbPage>Thinking Text</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Thinking Text"
        description="The shining 'agent is thinking' label. A light sweeps across the text on a loop while the status phrase changes every couple of seconds, crossfading into the next one. A pulsing dot trail and a live seconds counter sit beside it. Built on TextShimmer; the dot pulse stops under reduced motion."
        component="thinking-text"
        code={thinkingTextCode}
        filename="components/ditherui/thinking-text.tsx"
        usageCode={thinkingTextUsageCode}
        props={thinkingTextProps}
        renderPreview={() => <ThinkingText className="text-base" />}
      />
      <ComponentGuide slug="thinking-text" />
    </div>
  )
}
