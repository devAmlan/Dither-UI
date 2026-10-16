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
import { Textarea } from "@/components/ditherui/motion-textarea"
import { Label } from "@/components/ui/label"
import textareaCode from "@/components/ditherui/motion-textarea.tsx?raw"

const textareaUsageCode = `import { Textarea } from "@/components/ditherui/motion-textarea"
import { Label } from "@/components/ui/label"

export function Example() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Type your message..." />
    </div>
  )
}`

const textareaProps = [
  { name: "autoResize", type: "boolean", default: "true" },
  { name: "placeholder", type: "string", default: "—" },
  { name: "disabled", type: "boolean", default: "false" },
]

export function TextareaPage() {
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
            <BreadcrumbPage>Textarea</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Textarea"
        description="Grows with its content instead of scrolling, and the growth itself is a spring, not a snap — the auto-expanding field indie hackers reach for on feedback forms and prompt boxes."
        component="textarea"
        code={textareaCode}
        filename="components/ditherui/motion-textarea.tsx"
        usageCode={textareaUsageCode}
        props={textareaProps}
        renderPreview={() => (
          <div className="grid w-full max-w-sm gap-2">
            <Label htmlFor="feedback">Feedback</Label>
            <Textarea id="feedback" placeholder="Type a few lines — the box grows as you go..." />
          </div>
        )}
      />
      <ComponentGuide slug="textarea" />
    </div>
  )
}
