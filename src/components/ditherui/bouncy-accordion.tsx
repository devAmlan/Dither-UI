import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "motion/react"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type AccordionValue = string | string[] | undefined

const AccordionValueContext = React.createContext<AccordionValue>(undefined)
const AccordionItemOpenContext = React.createContext(false)

// Two springs: a soft one for layout (height) so text never jitters, and a livelier one for the small pops (chevron).
const HeightSpring = { type: "spring", stiffness: 260, damping: 26, mass: 1 } as const
const PopSpring = { type: "spring", stiffness: 300, damping: 18, mass: 1 } as const
const InstantTransition = { duration: 0 } as const

export type BouncyAccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root>

function BouncyAccordion({ className, children, ...props }: BouncyAccordionProps) {
  const [mirroredValue, setMirroredValue] = React.useState<AccordionValue>(
    (props.value ?? props.defaultValue) as AccordionValue
  )
  const activeValue = props.value ?? mirroredValue

  return (
    <AccordionPrimitive.Root
      data-slot="bouncy-accordion"
      className={cn("flex w-full flex-col gap-2", className)}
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

export type BouncyAccordionItemProps = React.ComponentProps<typeof AccordionPrimitive.Item>

function BouncyAccordionItem({ className, value, children, ...props }: BouncyAccordionItemProps) {
  const activeValue = React.useContext(AccordionValueContext)
  const isOpen = Array.isArray(activeValue) ? activeValue.includes(value) : activeValue === value

  return (
    <AccordionItemOpenContext.Provider value={isOpen}>
      <AccordionPrimitive.Item asChild value={value} {...props}>
        <div
          data-slot="bouncy-accordion-item"
          className={cn(
            "overflow-hidden rounded-2xl border bg-card transition-colors data-[state=open]:border-foreground/20",
            className
          )}
        >
          {children}
        </div>
      </AccordionPrimitive.Item>
    </AccordionItemOpenContext.Provider>
  )
}

export type BouncyAccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger>

function BouncyAccordionTrigger({ className, children, ...props }: BouncyAccordionTriggerProps) {
  const isOpen = React.useContext(AccordionItemOpenContext)
  const reduceMotion = useReducedMotion()

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="bouncy-accordion-trigger"
        className={cn(
          "group flex min-h-14 flex-1 items-center gap-3 px-5 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1">{children}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0, scale: isOpen ? 1.1 : 1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.8 }}
          transition={reduceMotion ? InstantTransition : PopSpring}
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors",
            isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          )}
        >
          <ChevronDownIcon className="size-4" />
        </motion.span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export type BouncyAccordionContentProps = React.ComponentProps<typeof AccordionPrimitive.Content>

function BouncyAccordionContent({ className, children, ...props }: BouncyAccordionContentProps) {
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
    <AccordionPrimitive.Content data-slot="bouncy-accordion-content" forceMount {...props}>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? height : 0 }}
        transition={reduceMotion ? InstantTransition : HeightSpring}
        className="overflow-hidden"
      >
        <motion.div
          ref={innerRef}
          animate={{ opacity: isOpen ? 1 : 0, y: isOpen || reduceMotion ? 0 : -8 }}
          transition={reduceMotion ? InstantTransition : { ...HeightSpring, delay: isOpen ? 0.04 : 0 }}
          className={cn("px-5 pt-1 pb-5 text-sm text-muted-foreground", className)}
        >
          {children}
        </motion.div>
      </motion.div>
    </AccordionPrimitive.Content>
  )
}

export { BouncyAccordion, BouncyAccordionItem, BouncyAccordionTrigger, BouncyAccordionContent }
