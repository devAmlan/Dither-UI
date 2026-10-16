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
import { AgentCodeBlock } from "@/components/ditherui/agent-code-block"
import agentCodeBlockCode from "@/components/ditherui/agent-code-block.tsx?raw"

const agentCodeBlockUsageCode = `import * as React from "react"
import { AgentCodeBlock } from "@/components/ditherui/agent-code-block"

export function Example() {
  const [code, setCode] = React.useState("")

  // e.g. inside a useChat/useCompletion onToken handler:
  // setCode((prev) => prev + delta)

  return (
    <AgentCodeBlock
      code={code}
      lang="tsx"
      filename="agent/output.tsx"
      streaming
      focusedLines={[3, 4]}
    />
  )
}`

const agentCodeBlockProps = [
  { name: "code", type: "string", default: "—" },
  { name: "lang", type: "string", default: '"tsx"' },
  { name: "filename", type: "string", default: "—" },
  { name: "focusedLines", type: "number[]", default: "—" },
  { name: "streaming", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const DEMO_SNIPPET = `export function greet(name: string) {
  const trimmed = name.trim()
  if (!trimmed) {
    return "Hello, stranger!"
  }
  return \`Hello, \${trimmed}!\`
}`

const REVEAL_INTERVAL = 55
const REVEAL_CHUNK = 1
const HOLD_DURATION = 2600

function CodeBlockDemo() {
  const [length, setLength] = React.useState(0)
  const streaming = length < DEMO_SNIPPET.length

  React.useEffect(() => {
    const timer = setTimeout(
      () => {
        setLength((n) => (n >= DEMO_SNIPPET.length ? 0 : Math.min(n + REVEAL_CHUNK, DEMO_SNIPPET.length)))
      },
      streaming ? REVEAL_INTERVAL : HOLD_DURATION
    )
    return () => clearTimeout(timer)
  }, [length, streaming])

  return (
    <div className="w-full max-w-md">
      <AgentCodeBlock
        code={DEMO_SNIPPET.slice(0, length)}
        lang="tsx"
        filename="agent/greet.ts"
        streaming={streaming}
        focusedLines={[2, 3, 4]}
      />
    </div>
  )
}

export function CodeBlockPage() {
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
            <BreadcrumbPage>Code Block</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Code Block"
        description="A syntax-highlighted code surface with stable streaming updates, line numbers, focused lines, smooth following, and copy feedback."
        component="agent-code-block"
        code={agentCodeBlockCode}
        filename="components/ditherui/agent-code-block.tsx"
        usageCode={agentCodeBlockUsageCode}
        props={agentCodeBlockProps}
        renderPreview={() => <CodeBlockDemo />}
      />
      <ComponentGuide slug="code-block" />
    </div>
  )
}
