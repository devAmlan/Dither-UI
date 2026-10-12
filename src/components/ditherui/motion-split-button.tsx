import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon, LoaderCircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"
import { MorphPopover, MorphPopoverContent, MorphPopoverTrigger } from "@/components/ditherui/popover-morph"

const SplitSpring = { type: "spring", stiffness: 500, damping: 30 } as const
const LabelFade = { duration: 0.15 } as const

// The main button keeps its current "default" look at md; the chevron button matches its height.
const ButtonSizes = {
  sm: { main: "sm", icon: "icon-sm" },
  md: { main: "default", icon: "icon" },
  lg: { main: "lg", icon: "icon-lg" },
} as const

export type SplitButtonOption = {
  value: string
  label: string
  description?: string
}

type SplitButtonOwnProps = {
  /** The actions in the menu. */
  options: readonly SplitButtonOption[]
  /** Controlled selected option value. The main button shows its label. */
  value?: string
  /** Initial selected value when uncontrolled. Defaults to the first option. */
  defaultValue?: string
  /** Called with the next value when it changes. */
  onValueChange?: (value: string) => void
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Runs when the main button is pressed, with the selected value. */
  onAction: (value: string) => void
  /** Button style. */
  variant?: "default" | "outline" | "secondary"
  /** Disable both halves. */
  disabled?: boolean
  /** Which edge of the main button the menu aligns to. */
  align?: "start" | "center" | "end"
  /** Control size. */
  size?: "sm" | "md" | "lg"
  /** Show a spinner on the main button and disable both halves. */
  loading?: boolean
  /** Extra classes for the root element. */
  className?: string
}

export type SplitButtonProps = SplitButtonOwnProps & Omit<React.ComponentProps<"div">, keyof SplitButtonOwnProps>

export function SplitButton({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onAction,
  variant = "default",
  disabled = false,
  align = "end",
  size = "md",
  loading = false,
  className,
  ...props
}: SplitButtonProps) {
  const [value, setValue] = useControllableState<string>({ value: valueProp, defaultValue: defaultValue ?? options[0]?.value ?? "", onChange: onValueChange })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const isDisabled = disabled || loading
  const buttonSize = ButtonSizes[size]
  const highlightId = React.useId()
  const selected = options.find((option) => option.value === value) ?? options[0]
  if (!selected) return null

  return (
    <div data-slot="split-button" data-state={open ? "open" : "closed"} data-disabled={isDisabled ? "" : undefined} {...props} className={cn("inline-flex items-stretch", className)}>
      <Button
        variant={variant}
        size={buttonSize.main}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        onClick={() => onAction(selected.value)}
        className="rounded-r-none border-r-0"
      >
        {loading && <LoaderCircleIcon aria-hidden className="animate-spin" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={selected.value}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={LabelFade}
          >
            {selected.label}
          </motion.span>
        </AnimatePresence>
      </Button>

      <span aria-hidden className="w-px self-stretch bg-background/30" />

      <MorphPopover open={open} onOpenChange={setOpen}>
        <MorphPopoverTrigger asChild>
          <Button variant={variant} size={buttonSize.icon} disabled={isDisabled} aria-label="More options" className="rounded-l-none">
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={SplitSpring} className="inline-flex">
              <ChevronDownIcon />
            </motion.span>
          </Button>
        </MorphPopoverTrigger>

        <MorphPopoverContent align={align} sideOffset={6} className="w-60 gap-0.5 p-1">
          <motion.div
            role="listbox"
            aria-label="Options"
            initial={false}
            animate={{ filter: open ? "blur(0px)" : "blur(8px)" }}
            transition={{ duration: 0.28 }}
            className="flex flex-col gap-0.5"
          >
            {options.map((option, index) => {
              const active = option.value === selected.value
              return (
                <motion.button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setValue(option.value)
                    setOpen(false)
                  }}
                  initial={false}
                  animate={open ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: -6, filter: "blur(6px)" }}
                  transition={{ ...SplitSpring, delay: open ? 0.05 + index * 0.04 : 0 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {active && (
                    <motion.span
                      layoutId={highlightId}
                      transition={SplitSpring}
                      className="absolute inset-0 rounded-lg bg-muted"
                    />
                  )}
                  <span className="relative flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-medium">{option.label}</span>
                    {option.description && <span className="text-xs text-muted-foreground">{option.description}</span>}
                  </span>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={SplitSpring}
                        className="relative mt-0.5 inline-flex"
                      >
                        <CheckIcon className="size-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              )
            })}
          </motion.div>
        </MorphPopoverContent>
      </MorphPopover>
    </div>
  )
}
