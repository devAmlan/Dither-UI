import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronsUpDownIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { MorphPopover, MorphPopoverTrigger, MorphPopoverContent } from "@/components/ditherui/popover-morph"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ditherui/motion-command"

export type MultiSelectOption = { value: string; label: string }

const chipSpring = { type: "spring", stiffness: 500, damping: 30 } as const

// Width + fade, not scale, so a leaving chip hands its space back gradually.
const slot = {
  initial: { opacity: 0, width: 0 },
  animate: { opacity: 1, width: "auto" },
  exit: { opacity: 0, width: 0 },
  transition: { type: "spring", stiffness: 420, damping: 36 },
  style: { overflow: "hidden", whiteSpace: "nowrap" },
} as const

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((current) => current !== value) : [...values, value]
}

type MultiSelectOwnProps = {
  /** The choices to pick from. */
  options: MultiSelectOption[]
  /** Controlled selected values. */
  value?: string[]
  /** Initial selected values when uncontrolled. */
  defaultValue?: string[]
  /** Called with the next value when it changes. */
  onValueChange?: (value: string[]) => void
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Placeholder for the search field. */
  searchPlaceholder?: string
  /** Text shown when the search matches nothing. */
  emptyText?: string
  /** Chips shown in the trigger before the rest collapse into a "+N" chip. */
  maxVisible?: number
  /** Extra classes for the root element. */
  className?: string
}

export type MultiSelectProps = MultiSelectOwnProps & Omit<React.ComponentProps<typeof motion.button>, keyof MultiSelectOwnProps>

function MultiSelect({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  maxVisible = 2,
  className,
  ...props
}: MultiSelectProps) {
  const [value, setValue] = useControllableState<string[]>({ value: valueProp, defaultValue: defaultValue ?? [], onChange: onValueChange })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const selected = value
    .map((current) => options.find((option) => option.value === current))
    .filter((option): option is MultiSelectOption => option !== undefined)
  const visible = selected.slice(0, maxVisible)
  const hiddenCount = selected.length - visible.length
  const allSelected = selected.length === options.length

  return (
    <MorphPopover open={open} onOpenChange={setOpen}>
      <MorphPopoverTrigger asChild>
        <motion.button data-slot="multi-select" {...props}
          type="button"
          role="combobox"
          aria-expanded={open}
          whileTap={{ scale: 0.99 }}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !open && value.length > 0) setValue(value.slice(0, -1))
          }}
          className={cn(
            "flex h-9 w-full max-w-sm items-center justify-between gap-2 rounded-lg border border-input bg-background px-2 py-1 text-left text-sm shadow-xs outline-none transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50",
            className
          )}
        >
          <span className="relative flex min-w-0 flex-1 flex-nowrap items-center self-stretch overflow-hidden">
            {/* The placeholder sits outside the chip row: it only fades, so it never takes (or wraps in) a width that is still animating. */}
            <AnimatePresence initial={false}>
              {selected.length === 0 && (
                <motion.span
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-y-0 left-1 flex max-w-full items-center truncate whitespace-nowrap text-muted-foreground"
                >
                  {placeholder}
                </motion.span>
              )}
            </AnimatePresence>
            {/* Each item animates its own width to 0 on exit, so siblings slide over smoothly instead of jumping. */}
            <AnimatePresence initial={false}>
              {visible.map((option) => (
                <motion.span key={option.value} {...slot} className="shrink-0 pr-1">
                  <span className="inline-flex max-w-32 items-center gap-1 rounded-md bg-muted py-0.5 pr-1 pl-2 text-xs font-medium">
                    <span className="truncate">{option.label}</span>
                    <span
                      role="button"
                      aria-label={`Remove ${option.label}`}
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => {
                        event.stopPropagation()
                        setValue(value.filter((current) => current !== option.value))
                      }}
                      className="flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                    >
                      <XIcon className="size-3" />
                    </span>
                  </span>
                </motion.span>
              ))}
              {hiddenCount > 0 && (
                <motion.span key="more" {...slot} className="shrink-0 pr-1">
                  <span className="relative inline-flex h-5 items-center overflow-hidden rounded-md border px-2 text-xs font-medium text-muted-foreground">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={hiddenCount}
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0 }}
                        transition={chipSpring}
                        className="block"
                      >
                        +{hiddenCount}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
            <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
          </motion.span>
        </motion.button>
      </MorphPopoverTrigger>

      <MorphPopoverContent className="w-(--radix-popover-trigger-width) min-w-56 p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <motion.div
            initial={false}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 400, damping: 30, delay: open ? 0.04 : 0 }}
            className="flex items-center justify-between border-b px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative inline-flex h-4 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={selected.length}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="block"
                >
                  {selected.length} selected
                </motion.span>
              </AnimatePresence>
            </span>
            <button
              type="button"
              onClick={() => setValue(allSelected ? [] : options.map((option) => option.value))}
              className="cursor-pointer rounded px-1 font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {allSelected ? "Clear all" : "Select all"}
            </button>
          </motion.div>
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option, index) => (
                <motion.div
                  key={option.value}
                  initial={false}
                  animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30, delay: open ? 0.06 + index * 0.03 : 0 }}
                >
                  <CommandItem
                    value={option.label}
                    data-checked={value.includes(option.value)}
                    onSelect={() => setValue(toggleValue(value, option.value))}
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

export { MultiSelect }
