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
import { Separator } from "@/components/ui/separator"
import { Citations } from "@/components/ditherui/citations"
import citationsCode from "@/components/ditherui/citations.tsx?raw"
import { CitationsNumbered } from "@/components/ditherui/citations-numbered"
import citationsNumberedCode from "@/components/ditherui/citations-numbered.tsx?raw"

const citationsUsageCode = `import { Citations } from "@/components/ditherui/citations"

export function Example() {
  return (
    <Citations
      segments={[
        { text: "Sleep helps memory stick", sources: [
          { title: "How sleep consolidates memory", url: "https://nature.com/sleep", description: "…" },
        ] },
        { text: "." },
      ]}
    />
  )
}`

const citationsNumberedUsageCode = `import { CitationsNumbered } from "@/components/ditherui/citations-numbered"

export function Example() {
  return (
    <CitationsNumbered
      segments={[
        { text: "Sleep helps memory stick" },
        { text: "", sources: [
          { title: "How sleep consolidates memory", url: "https://nature.com/sleep", description: "…" },
        ] },
        { text: "." },
      ]}
    />
  )
}`

const citationsProps = [
  { name: "segments", type: "{ text: string; sources?: { title: string; url: string; description: string; kind?: string }[] }[]", default: "sample text" },
  { name: "className", type: "string", default: "—" },
]

export function CitationsPage() {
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
            <BreadcrumbPage>Citations</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Citations"
        description="Inline citations for AI-written text. The cited phrase gets a subtle highlight and a pill after it with stacked, green, amber and red source logos, the first source's domain and how many more back it ('example.com +5'). Hover the pill and a card springs open beneath it: arrows and a 1/N counter, a progress line in the current source's color, then its logo, title, domain, description, a kind badge and a Visit source link. Paging slides the content in the direction you move."
        component="citations"
        code={citationsCode}
        filename="components/ditherui/citations.tsx"
        usageCode={citationsUsageCode}
        props={citationsProps}
        renderPreview={() => (
          <div className="min-h-72 w-full max-w-xl">
            <Citations />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Citations Numbered"
        description="A second variety of Citations, footnote style. The cited phrase gets a dotted underline and a small numbered chip after it. Hovering the chip fills it, darkens the underline and springs open the same paging sources card. Notes number themselves in reading order. Needs the Citations component, which supplies the card."
        component="citations-numbered"
        code={citationsNumberedCode}
        filename="components/ditherui/citations-numbered.tsx"
        usageCode={citationsNumberedUsageCode}
        props={citationsProps}
        renderPreview={() => (
          <div className="min-h-72 w-full max-w-xl">
            <CitationsNumbered />
          </div>
        )}
      />
      <ComponentGuide slug="citations" />
    </div>
  )
}
