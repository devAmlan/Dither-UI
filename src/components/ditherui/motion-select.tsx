import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"

export type SelectOption = {
  label: string
  value: string
}

type SelectOwnProps = {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  className?: string
}

export type SelectProps = SelectOwnProps & Omit<React.ComponentProps<typeof Button>, keyof SelectOwnProps>

function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select...",
  className,
  ...props
}: SelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const resolvedValue = value ?? internalValue
  const selected = options.find((o) => o.value === resolvedValue)

  function handleSelect(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button data-slot="select" {...props}
          type="button"
          variant="outline"
          size="sm"
          className={cn(
            "w-48 justify-between font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          {selected?.label ?? placeholder}
          <ChevronDownIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {options.map((o) => (
          <DropdownMenuItem key={o.value} onSelect={() => handleSelect(o.value)}>
            <CheckIcon
              className={cn("size-3.5", o.value === resolvedValue ? "opacity-100" : "opacity-0")}
            />
            {o.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { Select }
