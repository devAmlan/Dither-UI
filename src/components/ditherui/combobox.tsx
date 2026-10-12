import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { MorphPopover, MorphPopoverTrigger, MorphPopoverContent } from "@/components/ditherui/popover-morph"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ditherui/motion-command"

export type ComboboxOption = { value: string; label: string }

type ComboboxOwnProps = {
  /** The choices to pick from. */
  options: ComboboxOption[]
  /** Controlled selected value. */
  value?: string
  /** Initial selected value when uncontrolled. */
  defaultValue?: string
  /** Called with the next value when it changes. */
  onValueChange?: (value: string) => void
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Placeholder for the search field. */
  searchPlaceholder?: string
  /** Text shown when the search matches nothing. */
  emptyText?: string
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
}

export type ComboboxProps = ComboboxOwnProps & Omit<React.ComponentProps<typeof motion.button>, keyof ComboboxOwnProps>

function Combobox({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Select...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: ComboboxProps) {
  const [value, setValue] = useControllableState<string | undefined>({ value: valueProp, defaultValue, onChange: (next) => { if (next !== undefined) onValueChange?.(next) } })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const selected = options.find((option) => option.value === value)

  return (
    <MorphPopover open={open} onOpenChange={setOpen}>
      <MorphPopoverTrigger asChild>
        <motion.button data-slot="combobox"
          {...props}
          type="button"
          whileTap={{ scale: 0.98 }}
          role="combobox"
          aria-expanded={open}
          className={cn(
            "flex h-9 w-64 items-center justify-between rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
            className
          )}
        >
          <span className="relative overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={selected?.value ?? "placeholder"}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className={cn("block", !selected && "text-muted-foreground")}
              >
                {selected?.label ?? placeholder}
              </motion.span>
            </AnimatePresence>
          </span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
            <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
          </motion.span>
        </motion.button>
      </MorphPopoverTrigger>
      <MorphPopoverContent className="w-64 p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option, i) => (
                <motion.div
                  key={option.value}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30, delay: i * 0.03 }}
                >
                  <CommandItem
                    value={option.label}
                    data-checked={option.value === value}
                    onSelect={() => {
                      setValue(option.value)
                      setOpen(false)
                    }}
                  >
                    {option.label}
                  </CommandItem>
                </motion.div>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </MorphPopoverContent>
    </MorphPopover>
  )
}

export { Combobox }
