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
import { FaqMorph } from "@/components/faq-morph"
import faqMorphCode from "@/components/faq-morph.tsx?raw"

const faqMorphUsageCode = `import { FaqMorph } from "@/components/faq-morph"

const items = [
  { id: "cancel", question: "Can I cancel any time?", answer: "Yes. There is no contract." },
  { id: "regions", question: "Which regions do you check from?", answer: "Six, and you can pause any of them." },
]

export function Example() {
  return <FaqMorph items={items} defaultOpenId="cancel" />
}`

const faqMorphProps = [
  { name: "items", type: "{ id: string; question: string; answer: string }[]", default: "five sample questions" },
  { name: "defaultOpenId", type: "string", default: "—" },
  { name: "className", type: "string", default: "—" },
]

export function FaqBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>FAQ Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">FAQ Blocks</h1>
        <p className="text-muted-foreground">Answer the objections before they become support tickets.</p>
      </div>

      <ComponentDocSection
        title="FAQ Morph"
        description="A two-column FAQ with a heading and a support link beside the questions. The questions sit in a rounded tray as filled pills; the open one lifts onto a lighter card that morphs from question to question, with one surface sliding and resizing to whichever is open instead of each item growing its own box. The answer unblurs into view as its height opens, and the plus turns into a cross. Click the open one to close it. Sample copy is for Relay, a fictional API monitor."
        component="faq-morph"
        fullWidth
        code={faqMorphCode}
        filename="components/faq-morph.tsx"
        usageCode={faqMorphUsageCode}
        props={faqMorphProps}
        renderPreview={() => (
          <div className="mx-auto w-full max-w-5xl p-6">
            <FaqMorph defaultOpenId="frequency" />
          </div>
        )}
      />
    </div>
  )
}
