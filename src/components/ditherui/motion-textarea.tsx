import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

export type TextareaProps = Omit<HTMLMotionProps<"textarea">, "onInput"> & {
  /** Ref to the underlying textarea. */
  ref?: React.Ref<HTMLTextAreaElement>
  /** Grows with content instead of scrolling. On by default. */
  autoResize?: boolean
  /** Called on every input event, after the height is measured. */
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

export { Textarea }
