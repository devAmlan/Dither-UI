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
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ditherui/motion-accordion"
import {
  BouncyAccordion,
  BouncyAccordionItem,
  BouncyAccordionTrigger,
  BouncyAccordionContent,
} from "@/components/ditherui/bouncy-accordion"
import { FaqAccordion } from "@/components/ditherui/faq-accordion"
import faqAccordionCode from "@/components/ditherui/faq-accordion.tsx?raw"
import bouncyAccordionCode from "@/components/ditherui/bouncy-accordion.tsx?raw"
import accordionCode from "@/components/ditherui/motion-accordion.tsx?raw"

const accordionUsageCode = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ditherui/motion-accordion"

export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It's built on Radix UI's accordion primitive.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Can I open more than one at a time?</AccordionTrigger>
        <AccordionContent>Pass type="multiple" instead of type="single".</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`

const accordionProps = [
  { name: "type", type: '"single" | "multiple"', default: "—" },
  { name: "collapsible", type: "boolean", default: "false" },
  { name: "value", type: "string | string[]", default: "—" },
  { name: "defaultValue", type: "string | string[]", default: "—" },
  { name: "onValueChange", type: "(value: string | string[]) => void", default: "—" },
]

const faqAccordionUsageCode = `import { FaqAccordion } from "@/components/ditherui/faq-accordion"

export function Example() {
  return <FaqAccordion />
}`

const faqAccordionProps = [
  { name: "Leading icon", type: "each question ships its own icon; it pops up, tilts, and shifts to full foreground color when its row opens, and nudges on hover", default: "—" },
  { name: "value", type: "string", default: "—" },
  { name: "defaultValue", type: "string", default: "last question" },
  { name: "onValueChange", type: "(value: string) => void", default: "—" },
  { name: "Indicator", type: "a plus that morphs into a minus (two bars, the vertical one scales away) instead of a rotating chevron", default: "—" },
  { name: "Active question", type: "bolds to full foreground color while its answer is open", default: "—" },
  { name: "Answer reveal", type: "content blurs in from 6px alongside the height/opacity spring, instead of just fading", default: "—" },
  { name: "Answer alignment", type: "indented to line up under the question text, not the icon", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const bouncyAccordionUsageCode = `import {
  BouncyAccordion,
  BouncyAccordionItem,
  BouncyAccordionTrigger,
  BouncyAccordionContent,
} from "@/components/ditherui/bouncy-accordion"

export function Example() {
  return (
    <BouncyAccordion type="single" collapsible defaultValue="item-1">
      <BouncyAccordionItem value="item-1">
        <BouncyAccordionTrigger>Why does it bounce?</BouncyAccordionTrigger>
        <BouncyAccordionContent>A low-damping spring overshoots, then settles.</BouncyAccordionContent>
      </BouncyAccordionItem>
      <BouncyAccordionItem value="item-2">
        <BouncyAccordionTrigger>Can I open several?</BouncyAccordionTrigger>
        <BouncyAccordionContent>Pass type="multiple".</BouncyAccordionContent>
      </BouncyAccordionItem>
    </BouncyAccordion>
  )
}`

const bouncyAccordionProps = [
  { name: "type", type: '"single" | "multiple"', default: "—" },
  { name: "collapsible", type: "boolean", default: "false" },
  { name: "value", type: "string | string[]", default: "—" },
  { name: "defaultValue", type: "string | string[]", default: "—" },
  { name: "onValueChange", type: "(value: string | string[]) => void", default: "—" },
  { name: "className", type: "string", default: "—" },
]

const bouncyAccordionItems = [
  { value: "item-1", question: "Why does it bounce?", answer: "Every move uses a low-damping spring, so height, scale and the chevron overshoot their target and settle." },
  { value: "item-2", question: "Does it respect reduced motion?", answer: "Yes. With prefers-reduced-motion the springs become instant and nothing scales or slides." },
  { value: "item-3", question: "Can I open several at once?", answer: "Pass type=\"multiple\" and each card opens independently." },
]

export function AccordionPage() {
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
            <BreadcrumbPage>Accordion</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Accordion"
        description="One connected card with divider lines between rows instead of shadcn's underlined list — opening a row expands it in place rather than pushing a gap through the group. Content height animates to a measured pixel value rather than Motion's built-in 'auto' interpolation, which is what makes the reveal feel exact instead of janky."
        component="accordion"
        slug="motion-accordion"
        code={accordionCode}
        filename="components/ditherui/motion-accordion.tsx"
        usageCode={accordionUsageCode}
        props={accordionProps}
        renderPreview={() => (
          <Accordion type="single" collapsible defaultValue="item-2" className="w-full max-w-md">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It's built on Radix UI's accordion primitive, which handles focus and
                keyboard navigation out of the box.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Can I open more than one at a time?</AccordionTrigger>
              <AccordionContent>
                Pass <code>type="multiple"</code> instead of <code>type="single"</code> and each
                item opens independently.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How is the height animated?</AccordionTrigger>
              <AccordionContent>
                A ResizeObserver measures the content's real pixel height, and Motion
                springs to that exact number instead of interpolating to "auto".
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Can an item be disabled?</AccordionTrigger>
              <AccordionContent>
                Yes — pass <code>disabled</code> to an <code>AccordionItem</code> and it becomes
                inert and dimmed.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="FAQ Accordion"
        description="A dark, icon-led variant for support/FAQ sections — each row's icon pops up, tilts, and shifts to full color when its row opens, the trailing indicator morphs from a plus into a minus instead of rotating a chevron, and the open row's question bolds up while its answer blurs into focus and indents to sit under the question text rather than the icon."
        component="faq-accordion"
        code={faqAccordionCode}
        filename="components/ditherui/faq-accordion.tsx"
        usageCode={faqAccordionUsageCode}
        props={faqAccordionProps}
        renderPreview={() => <FaqAccordion className="w-full max-w-md" />}
      />

      <Separator />

      <ComponentDocSection
        title="Bouncy Accordion"
        isNew
        description="Separate cards instead of one connected list, the round chevron flips with a bounce and squishes on press, while the height uses a softer spring so the answer glides open without jitter."
        component="bouncy-accordion"
        code={bouncyAccordionCode}
        filename="components/ditherui/bouncy-accordion.tsx"
        usageCode={bouncyAccordionUsageCode}
        props={bouncyAccordionProps}
        renderPreview={() => (
          <BouncyAccordion type="single" collapsible defaultValue="item-1" className="w-full max-w-md">
            {bouncyAccordionItems.map((item) => (
              <BouncyAccordionItem key={item.value} value={item.value}>
                <BouncyAccordionTrigger>{item.question}</BouncyAccordionTrigger>
                <BouncyAccordionContent>{item.answer}</BouncyAccordionContent>
              </BouncyAccordionItem>
            ))}
          </BouncyAccordion>
        )}
      />
      <ComponentGuide slug="accordion" />
    </div>
  )
}
