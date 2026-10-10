import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "framer-motion"
import { BarChart3Icon, Code2Icon, GiftIcon, ShieldIcon, SquarePenIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"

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

type FaqAccordionOwnProps = {
  /** Controlled id of the open item. An empty string closes every item. */
  value?: string
  /** Initial open item id when uncontrolled. Defaults to the last question. */
  defaultValue?: string
  /** Called with the next value when it changes. */
  onValueChange?: (value: string) => void
}

export type FaqAccordionProps = FaqAccordionOwnProps & Omit<React.ComponentProps<"div">, keyof FaqAccordionOwnProps | "dir">

function FaqAccordion({ className, value: valueProp, defaultValue, onValueChange, ...props }: FaqAccordionProps) {
  const [value, setValue] = useControllableState<string>({ value: valueProp, defaultValue: defaultValue ?? FAQS[FAQS.length - 1].id, onChange: onValueChange })
  const reduceMotion = useReducedMotion()

  return (
    <AccordionPrimitive.Root
      {...props}
      type="single"
      collapsible
      value={value}
      onValueChange={setValue}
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

export { FaqAccordion }
