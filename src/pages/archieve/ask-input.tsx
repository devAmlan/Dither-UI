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
import { AskInput } from "@/components/ask-input"
import askInputCode from "@/components/ask-input.tsx?raw"

const askInputUsageCode = `import { PenLineIcon, SearchIcon } from "lucide-react"
import { AskInput } from "@/components/ask-input"

export function Example() {
  return (
    <AskInput
      placeholder="Ask anything from Sagehood"
      onSubmit={(value, file) => send(value, file)}
      agents={[{ name: "Researcher", icon: SearchIcon }, { name: "Writer", icon: PenLineIcon }]}
      onAgentChange={(agent) => setAgent(agent)}
    />
  )
}`

const askInputProps = [
  { name: "placeholder", type: "string", default: '"Ask anything from Sagehood"' },
  { name: "onSubmit", type: "(value: string, file: File | null) => void", default: "—" },
  { name: "agents", type: "{ name: string; icon: LucideIcon }[]", default: "Researcher, Writer, Analyst, Coder" },
  { name: "onAgentChange", type: "(agent: string) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function AskInputPage() {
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
            <BreadcrumbPage>Ask Input</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Ask Input"
        description="A chat prompt box that starts as a single compact row — placeholder, Agents, attach and Ask — and springs open as you type. The textarea grows with its content (Enter sends, Shift+Enter adds a line). The Agents button opens a blurred, springy dropdown to pick an agent (its name replaces the label), and the paperclip opens one to upload a file or an image. A picked file slides in as a chip above the input with a progress bar and a cancel button; when the upload finishes it settles into the file size with a remove button. Ask stays dimmed until there's text and no upload in flight."
        component="ask-input"
        code={askInputCode}
        filename="components/ask-input.tsx"
        usageCode={askInputUsageCode}
        props={askInputProps}
        renderPreview={() => <AskInput />}
      />
    </div>
  )
}
