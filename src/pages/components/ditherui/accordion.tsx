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
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ditherui/motion-accordion"
import { FaqAccordion } from "@/components/ditherui/faq-accordion"

const accordionCode = `import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "framer-motion"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type AccordionValue = string | string[] | undefined

const AccordionValueContext = React.createContext<AccordionValue>(undefined)
const AccordionItemOpenContext = React.createContext(false)

function Accordion({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  const [mirroredValue, setMirroredValue] = React.useState<AccordionValue>(
    (props.value ?? props.defaultValue) as AccordionValue
  )
  const activeValue = props.value ?? mirroredValue

  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("w-full overflow-hidden rounded-2xl border", className)}
      {...props}
      onValueChange={(next: AccordionValue) => {
        setMirroredValue(next)
        ;(props.onValueChange as ((value: AccordionValue) => void) | undefined)?.(next)
      }}
    >
      <AccordionValueContext.Provider value={activeValue}>{children}</AccordionValueContext.Provider>
    </AccordionPrimitive.Root>
  )
}

function AccordionItem({
  className,
  value,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  const activeValue = React.useContext(AccordionValueContext)
  const isOpen = Array.isArray(activeValue) ? activeValue.includes(value) : activeValue === value

  return (
    <AccordionItemOpenContext.Provider value={isOpen}>
      <AccordionPrimitive.Item
        data-slot="accordion-item"
        value={value}
        className={cn("border-b border-border last:border-b-0", className)}
        {...props}
      >
        {children}
      </AccordionPrimitive.Item>
    </AccordionItemOpenContext.Provider>
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const isOpen = React.useContext(AccordionItemOpenContext)
  const reduceMotion = useReducedMotion()

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex min-h-13 flex-1 items-center gap-3 px-5 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-muted/60",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 26 }}
          className="flex size-5 shrink-0 items-center justify-center text-muted-foreground"
        >
          <ChevronDownIcon className="size-4" />
        </motion.span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const isOpen = React.useContext(AccordionItemOpenContext)
  const reduceMotion = useReducedMotion()
  const innerRef = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState(0)

  React.useLayoutEffect(() => {
    const node = innerRef.current
    if (!node) return

    const measure = () => setHeight(node.offsetHeight)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <AccordionPrimitive.Content data-slot="accordion-content" forceMount {...props}>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? height : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 34 }}
        className="overflow-hidden"
      >
        <motion.div
          ref={innerRef}
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }}
          className={cn("px-5 pt-2 pb-5 text-sm text-muted-foreground", className)}
        >
          {children}
        </motion.div>
      </motion.div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }`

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

const faqAccordionCode = `import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "framer-motion"
import { BarChart3Icon, Code2Icon, GiftIcon, ShieldIcon, SquarePenIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const FAQS = [
  {
    id: "api",
    icon: Code2Icon,
    question: "How do I integrate your API?",
    answer: "Grab an API key from your dashboard and follow the quickstart — most teams are making their first call in under five minutes.",
  },
  {
    id: "customize",
    icon: SquarePenIcon,
    question: "Can I customize the AI models?",
    answer: "Yes. Fine-tune on your own data, or steer responses per-request with system prompts and temperature controls.",
  },
  {
    id: "security",
    icon: ShieldIcon,
    question: "Is my data secure?",
    answer: "All traffic is encrypted in transit and at rest, and your data is never used to train shared models.",
  },
  {
    id: "limits",
    icon: BarChart3Icon,
    question: "What if I exceed my usage limits?",
    answer: "You'll get a heads-up at 80% usage. Requests queue briefly past the limit instead of failing outright.",
  },
  {
    id: "trial",
    icon: GiftIcon,
    question: "Do you offer a free trial?",
    answer: "Yes, start with a 14-day free trial with full access to all features. No credit card required, and you can upgrade or cancel anytime.",
  },
]

function FaqAccordionContent({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()
  const innerRef = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState(0)

  React.useLayoutEffect(() => {
    const node = innerRef.current
    if (!node) return

    const measure = () => setHeight(node.offsetHeight)
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <AccordionPrimitive.Content forceMount>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? height : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 34 }}
        className="overflow-hidden"
      >
        <motion.div
          ref={innerRef}
          animate={{ opacity: isOpen ? 1 : 0, filter: isOpen ? "blur(0px)" : "blur(6px)" }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="pt-1 pr-5 pb-5 pl-12 text-sm text-muted-foreground"
        >
          {children}
        </motion.div>
      </motion.div>
    </AccordionPrimitive.Content>
  )
}

export type FaqAccordionProps = { className?: string }

function FaqAccordion({ className }: FaqAccordionProps) {
  const [value, setValue] = React.useState<string | undefined>(FAQS[FAQS.length - 1].id)
  const reduceMotion = useReducedMotion()

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      value={value}
      onValueChange={(v) => setValue(v || undefined)}
      data-slot="faq-accordion"
      className={cn("w-full divide-y divide-border overflow-hidden rounded-2xl border bg-popover", className)}
    >
      {FAQS.map((faq) => {
        const Icon = faq.icon
        const isOpen = value === faq.id

        return (
          <AccordionPrimitive.Item key={faq.id} value={faq.id}>
            <AccordionPrimitive.Header>
              <AccordionPrimitive.Trigger className="flex min-h-14 w-full items-center gap-3 px-5 text-left outline-none transition-colors hover:bg-muted/40">
                <motion.span
                  animate={{ scale: isOpen ? 1.15 : 1, rotate: isOpen ? -8 : 0 }}
                  whileHover={{ scale: 1.15 }}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 22 }}
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center transition-colors duration-200",
                    isOpen ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  <Icon className="size-4" />
                </motion.span>
                <span
                  className={cn(
                    "min-w-0 flex-1 text-sm transition-colors",
                    isOpen ? "font-semibold text-foreground" : "font-medium text-foreground/90"
                  )}
                >
                  {faq.question}
                </span>
                <span className="relative flex size-5 shrink-0 items-center justify-center text-muted-foreground">
                  <span className="absolute h-0.5 w-2.5 rounded-full bg-current" />
                  <motion.span
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 26 }}
                    className="absolute h-2.5 w-0.5 rounded-full bg-current"
                  />
                </span>
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <FaqAccordionContent isOpen={isOpen}>{faq.answer}</FaqAccordionContent>
          </AccordionPrimitive.Item>
        )
      })}
    </AccordionPrimitive.Root>
  )
}

export { FaqAccordion }`

const faqAccordionUsageCode = `import { FaqAccordion } from "@/components/ditherui/faq-accordion"

export function Example() {
  return <FaqAccordion />
}`

const faqAccordionProps = [
  { name: "Leading icon", type: "each question ships its own icon; it pops up, tilts, and shifts to full foreground color when its row opens, and nudges on hover", default: "—" },
  { name: "Indicator", type: "a plus that morphs into a minus (two bars, the vertical one scales away) instead of a rotating chevron", default: "—" },
  { name: "Active question", type: "bolds to full foreground color while its answer is open", default: "—" },
  { name: "Answer reveal", type: "content blurs in from 6px alongside the height/opacity spring, instead of just fading", default: "—" },
  { name: "Answer alignment", type: "indented to line up under the question text, not the icon", default: "—" },
  { name: "className", type: "string", default: "—" },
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
        description="One connected card with divider lines between rows instead of shadcn's underlined list — opening a row expands it in place rather than pushing a gap through the group. Content height animates to a measured pixel value rather than Framer Motion's built-in 'auto' interpolation, which is what makes the reveal feel exact instead of janky."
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
                A ResizeObserver measures the content's real pixel height, and Framer Motion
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
    </div>
  )
}
