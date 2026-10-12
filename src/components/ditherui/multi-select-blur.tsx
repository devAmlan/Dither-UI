import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDownIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ditherui/motion-command"

export type MultiSelectBlurOption = { value: string; label: string }

const Spring = { type: "spring", stiffness: 420, damping: 32 } as const

const panelVariants = {
  hidden: { opacity: 0, scale: 0.96, y: -8, filter: "blur(14px)" },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const, staggerChildren: 0.035, delayChildren: 0.06 },
  },
  exit: { opacity: 0, scale: 0.98, y: -4, filter: "blur(8px)", transition: { duration: 0.14 } },
}

const rowVariants = {
  hidden: { opacity: 0, y: 6, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.24 } },
}

// Width + fade + blur so a chip melts in and out while its neighbours slide over.
const chipSlot = {
  initial: { opacity: 0, width: 0, filter: "blur(6px)" },
  animate: { opacity: 1, width: "auto", filter: "blur(0px)" },
  exit: { opacity: 0, width: 0, filter: "blur(6px)" },
  transition: { type: "spring", stiffness: 420, damping: 36 },
  style: { overflow: "hidden", whiteSpace: "nowrap" },
} as const

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value]
}

function RollingNumber({ value }: { value: number }) {
  return (
    <span className="relative inline-flex h-4 overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={Spring}
          className="block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function CheckBox({ checked }: { checked: boolean }) {
  return (
    <motion.span
      initial={false}
      animate={{ scale: checked ? 1 : 0.92 }}
      transition={Spring}
      className={cn(
        "flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
        checked ? "border-primary bg-primary text-primary-foreground" : "border-input"
      )}
    >
      <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <motion.path
          d="M2.5 6.5 5 9l4.5-5.5"
          initial={false}
          animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </svg>
    </motion.span>
  )
}

type MultiSelectBlurOwnProps = {
  /** The choices to pick from. */
  options: MultiSelectBlurOption[]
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

export type MultiSelectBlurProps = MultiSelectBlurOwnProps & Omit<React.ComponentProps<typeof motion.button>, keyof MultiSelectBlurOwnProps>

/** Multi Select, second variety: the list blurs into focus on open, options melt in one by one, checkboxes draw their tick, and the footer keeps a rolling count with Clear and Done. */
function MultiSelectBlur({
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
}: MultiSelectBlurProps) {
  const [value, setValue] = useControllableState<string[]>({ value: valueProp, defaultValue: defaultValue ?? [], onChange: onValueChange })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const selected = value
    .map((v) => options.find((o) => o.value === v))
    .filter((o): o is MultiSelectBlurOption => o !== undefined)
  const visible = selected.slice(0, maxVisible)
  const hiddenCount = selected.length - visible.length

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <motion.button data-slot="multi-select-blur" {...props}
          type="button"
          role="combobox"
          aria-expanded={open}
          whileTap={{ scale: 0.99 }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !open && value.length > 0) setValue(value.slice(0, -1))
          }}
          className={cn(
            "flex min-h-10 w-full max-w-sm items-center justify-between gap-2 rounded-xl border bg-background px-2.5 py-1.5 text-left text-sm outline-none transition-[border-color,box-shadow] hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50",
            open && "border-ring ring-3 ring-ring/30",
            className
          )}
        >
          <span className="relative flex min-w-0 flex-1 flex-nowrap items-center self-stretch overflow-hidden">
            <AnimatePresence initial={false}>
              {selected.length === 0 && (
                <motion.span
                  key="placeholder"
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(4px)" }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-y-0 left-1 flex items-center truncate whitespace-nowrap text-muted-foreground"
                >
                  {placeholder}
                </motion.span>
              )}
            </AnimatePresence>
            <AnimatePresence initial={false}>
              {visible.map((o) => (
                <motion.span key={o.value} {...chipSlot} className="shrink-0 pr-1">
                  <span className="inline-flex max-w-32 items-center gap-1 rounded-full bg-muted py-0.5 pr-1 pl-2.5 text-xs font-medium">
                    <span className="truncate">{o.label}</span>
                    <motion.span
                      role="button"
                      aria-label={`Remove ${o.label}`}
                      whileHover={{ rotate: 90, scale: 1.15 }}
                      whileTap={{ scale: 0.96 }}
                      transition={Spring}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation()
                        setValue(value.filter((v) => v !== o.value))
                      }}
                      className="flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
                    >
                      <XIcon className="size-3" />
                    </motion.span>
                  </span>
                </motion.span>
              ))}
              {hiddenCount > 0 && (
                <motion.span key="more" {...chipSlot} className="shrink-0 pr-1">
                  <span className="inline-flex h-5 items-center rounded-full border px-2 text-xs font-medium text-muted-foreground">
                    +<RollingNumber value={hiddenCount} />
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={Spring}>
            <ChevronDownIcon className="size-4 shrink-0 opacity-50" />
          </motion.span>
        </motion.button>
      </PopoverPrimitive.Trigger>

      <AnimatePresence>
        {open && (
          <PopoverPrimitive.Portal forceMount>
            {/* Radix positions Content with its own transform, so the motion layer is a nested div. */}
            <PopoverPrimitive.Content
              forceMount
              align="start"
              sideOffset={8}
              className="z-50 w-(--radix-popover-trigger-width) min-w-64 outline-none"
            >
              <motion.div
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="origin-(--radix-popover-content-transform-origin) overflow-hidden rounded-2xl bg-popover/75 text-popover-foreground shadow-xl ring-1 ring-foreground/10 backdrop-blur-xl"
              >
                <Command className="bg-transparent">
                  <CommandInput placeholder={searchPlaceholder} />
                  <CommandList>
                    <CommandEmpty>{emptyText}</CommandEmpty>
                    <CommandGroup>
                      {options.map((o) => {
                        const checked = value.includes(o.value)
                        return (
                          <motion.div key={o.value} variants={rowVariants}>
                            <CommandItem value={o.label} onSelect={() => setValue(toggleValue(value, o.value))}>
                              <motion.span
                                whileTap={{ scale: 0.97 }}
                                transition={Spring}
                                className="flex w-full items-center gap-2.5"
                              >
                                <CheckBox checked={checked} />
                                <motion.span animate={{ x: checked ? 2 : 0 }} transition={Spring} className={cn(checked && "font-medium")}>
                                  {o.label}
                                </motion.span>
                              </motion.span>
                            </CommandItem>
                          </motion.div>
                        )
                      })}
                    </CommandGroup>
                  </CommandList>
                  <motion.div variants={rowVariants} className="flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <RollingNumber value={selected.length} /> of {options.length} selected
                    </span>
                    <span className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={selected.length === 0}
                        onClick={() => setValue([])}
                        className="cursor-pointer rounded-md px-2 py-1 font-medium outline-none transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
                      >
                        Clear
                      </button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setOpen(false)}
                        className="cursor-pointer rounded-md bg-primary px-2.5 py-1 font-medium text-primary-foreground outline-none"
                      >
                        Done
                      </motion.button>
                    </span>
                  </motion.div>
                </Command>
              </motion.div>
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        )}
      </AnimatePresence>
    </PopoverPrimitive.Root>
  )
}

export { MultiSelectBlur }
