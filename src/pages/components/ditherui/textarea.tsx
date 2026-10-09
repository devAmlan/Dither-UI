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
import { Textarea } from "@/components/ditherui/motion-textarea"
import { Label } from "@/components/ui/label"

const textareaCode = `import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

export type TextareaProps = Omit<HTMLMotionProps<"textarea">, "onInput"> & {
  ref?: React.Ref<HTMLTextAreaElement>
  /** Grows with content instead of scrolling. On by default. */
  autoResize?: boolean
  onInput?: React.FormEventHandler<HTMLTextAreaElement>
}

function Textarea({ ref, className, autoResize = true, onInput, style, ...props }: TextareaProps) {
  const innerRef = React.useRef<HTMLTextAreaElement>(null)
  const [height, setHeight] = React.useState<number>()

  const measure = React.useCallback(
    (el: HTMLTextAreaElement) => {
      if (!autoResize) return
      el.style.height = "auto"
      setHeight(el.scrollHeight)
    },
    [autoResize]
  )

  React.useEffect(() => {
    if (innerRef.current) measure(innerRef.current)
  }, [measure])

  function handleInput(event: React.FormEvent<HTMLTextAreaElement>) {
    measure(event.currentTarget)
    onInput?.(event)
  }

  return (
    <motion.textarea
      ref={(node) => {
        innerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      data-slot="textarea"
      onInput={handleInput}
      animate={autoResize && height ? { height } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 32 }}
      style={autoResize ? { ...style, overflow: "hidden", resize: "none" } : style}
      className={cn(
        "flex min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 md:text-sm dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }`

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
    </div>
  )
}
