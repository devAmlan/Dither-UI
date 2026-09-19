import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const RadioGroupValueContext = React.createContext<string | undefined>(undefined)

function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const activeValue = value ?? internalValue

  function handleValueChange(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      value={activeValue}
      onValueChange={handleValueChange}
      className={cn("grid gap-2", className)}
      {...props}
    >
      <RadioGroupValueContext.Provider value={activeValue}>{children}</RadioGroupValueContext.Provider>
    </RadioGroupPrimitive.Root>
  )
}

function RadioGroupItem({
  className,
  value,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  const activeValue = React.useContext(RadioGroupValueContext)
  const isChecked = activeValue === value

  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      value={value}
      className={cn(
        "relative flex size-5 shrink-0 items-center justify-center rounded-full border outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
        isChecked ? "border-primary" : "border-input dark:bg-input/30",
        className
      )}
      {...props}
    >
      {isChecked && (
        <motion.span
          layoutId="radio-group-fill"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute inset-0 rounded-full bg-primary"
        />
      )}
      {isChecked && <span className="relative z-10 size-2.5 rounded-full bg-primary-foreground" />}
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
