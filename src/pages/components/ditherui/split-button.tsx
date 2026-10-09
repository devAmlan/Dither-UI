import * as React from "react"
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
import { SplitButton, type SplitButtonOption } from "@/components/ditherui/motion-split-button"

const splitButtonCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { MorphPopover, MorphPopoverContent, MorphPopoverTrigger } from "@/components/ditherui/popover-morph"

const SplitSpring = { type: "spring", stiffness: 500, damping: 30 } as const
const LabelFade = { duration: 0.15 } as const

export type SplitButtonOption = {
  value: string
  label: string
  description?: string
}

export type SplitButtonProps = {
  options: readonly SplitButtonOption[]
  /** Selected option value. The main button shows its label. */
  value: string
  onValueChange: (value: string) => void
  /** Runs when the main button is pressed, with the selected value. */
  onAction: (value: string) => void
  variant?: "default" | "outline" | "secondary"
  disabled?: boolean
  align?: "start" | "center" | "end"
  className?: string
}

export function SplitButton({
  options,
  value,
  onValueChange,
  onAction,
  variant = "default",
  disabled = false,
  align = "end",
  className,
}: SplitButtonProps) {
  const [open, setOpen] = React.useState(false)
  const highlightId = React.useId()
  const selected = options.find((option) => option.value === value) ?? options[0]
  if (!selected) return null

  return (
    <div className={cn("inline-flex items-stretch", className)}>
      <Button
        variant={variant}
        disabled={disabled}
        onClick={() => onAction(selected.value)}
        className="rounded-r-none border-r-0"
      >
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
          <Button variant={variant} size="icon" disabled={disabled} aria-label="More options" className="rounded-l-none">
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
                    onValueChange(option.value)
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
}`

const splitButtonUsageCode = `import * as React from "react"
import { SplitButton } from "@/components/ditherui/motion-split-button"

const options = [
  { value: "merge", label: "Merge", description: "Add all commits to the base branch" },
  { value: "squash", label: "Squash and merge", description: "Combine commits into one" },
  { value: "rebase", label: "Rebase and merge", description: "Replay commits onto the base" },
]

export function Example() {
  const [method, setMethod] = React.useState("merge")

  return <SplitButton options={options} value={method} onValueChange={setMethod} onAction={(value) => console.info(value)} />
}`

const splitButtonProps = [
  { name: "options", type: "readonly SplitButtonOption[]", default: "required" },
  { name: "value", type: "string", default: "required" },
  { name: "onValueChange", type: "(value: string) => void", default: "required" },
  { name: "onAction", type: "(value: string) => void", default: "required" },
  { name: "variant", type: '"default" | "outline" | "secondary"', default: '"default"' },
  { name: "align", type: '"start" | "center" | "end"', default: '"end"' },
  { name: "disabled", type: "boolean", default: "false" },
  { name: "className", type: "string", default: "—" },
]

const MergeOptions: readonly SplitButtonOption[] = [
  { value: "merge", label: "Merge", description: "Add all commits to the base branch" },
  { value: "squash", label: "Squash and merge", description: "Combine commits into one" },
  { value: "rebase", label: "Rebase and merge", description: "Replay commits onto the base" },
]

function SplitButtonPreview() {
  const [method, setMethod] = React.useState(MergeOptions[0].value)
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col items-center gap-3">
      <SplitButton options={MergeOptions} value={method} onValueChange={setMethod} onAction={setLast} />
      <p className="h-4 text-xs text-muted-foreground">{last ? "Ran: " + last : "Press the main button"}</p>
    </div>
  )
}

export function SplitButtonPage() {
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
            <BreadcrumbPage>Split Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Split Button"
        description="A primary action joined to a menu of alternatives. Pick an option and the main button relabels with a quick crossfade; the menu unfolds out of the chevron with a morph while the options blur into focus, the selection highlight slides between rows and the check springs in. Needs the Morph Popover."
        component="split-button"
        code={splitButtonCode}
        filename="components/ditherui/motion-split-button.tsx"
        usageCode={splitButtonUsageCode}
        props={splitButtonProps}
        renderPreview={() => <SplitButtonPreview />}
      />
    </div>
  )
}
