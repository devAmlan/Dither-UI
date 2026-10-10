import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { motion, useReducedMotion } from "framer-motion"
import { ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type AccordionValue = string | string[] | undefined

const AccordionValueContext = React.createContext<AccordionValue>(undefined)
const AccordionItemOpenContext = React.createContext(false)

export type AccordionProps = React.ComponentProps<typeof AccordionPrimitive.Root>

function Accordion({
  className,
  children,
  ...props
}: AccordionProps) {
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

export type AccordionItemProps = React.ComponentProps<typeof AccordionPrimitive.Item>

function AccordionItem({
  className,
  value,
  children,
  ...props
}: AccordionItemProps) {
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

export type AccordionTriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger>

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTriggerProps) {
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

export type AccordionContentProps = React.ComponentProps<typeof AccordionPrimitive.Content>

function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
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

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
