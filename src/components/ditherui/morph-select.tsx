import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

export type MorphSelectOption = {
  label: string
  value: string
  /** Options sharing a group are listed under one small heading. */
  group?: string
  description?: string
  icon?: React.ReactNode
}

type MorphSelectOwnProps = {
  /** The choices to pick from. */
  options: MorphSelectOption[]
  /** Controlled selected value. */
  value?: string
  /** Initial value when uncontrolled. */
  defaultValue?: string
  /** Called with the next value when it changes. */
  onValueChange?: (value: string) => void
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Width in px the surface grows to when open (never narrower than the trigger). */
  openWidth?: number
  /** Which edge of the trigger the surface stays pinned to while it widens. */
  align?: "start" | "end"
  /** Extra classes for the root element. */
  className?: string
}

export type MorphSelectProps = MorphSelectOwnProps & Omit<React.ComponentProps<"div">, keyof MorphSelectOwnProps>

const Spring = { type: "spring", stiffness: 240, damping: 30, mass: 0.9 } as const
const ClosedHeight = 28 // matches Select (Button size sm, h-7)
const DefaultOpenWidth = 240
const TypeAheadResetMs = 600

/** The trigger itself is the list: one surface grows from button to menu. Arrow keys, Enter, Escape and type-ahead work from the trigger. */
function MorphSelect({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Select...",
  openWidth = DefaultOpenWidth,
  align = "start",
  className,
  ...props
}: MorphSelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState<string | null>(null)
  const [slotWidth, setSlotWidth] = React.useState(0)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const id = React.useId()
  const resolvedValue = value ?? internalValue
  const selected = options.find((o) => o.value === resolvedValue)
  const optionId = (v: string) => `${id}-opt-${v}`

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setSlotWidth(el.offsetWidth))
    observer.observe(el)
    setSlotWidth(el.offsetWidth)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!open) return
    function handlePointerDown(e: PointerEvent) {
      if (e.target instanceof Node && !rootRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  React.useEffect(() => {
    if (open && active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open])

  function openList() {
    setActive(resolvedValue ?? options[0]?.value ?? null)
    setOpen(true)
  }

  function handleSelect(next: string) {
    setInternalValue(next)
    onValueChange?.(next)
    setOpen(false)
  }

  function moveActive(step: number) {
    const index = options.findIndex((o) => o.value === active)
    const next = options[Math.min(Math.max(index + step, 0), options.length - 1)]
    if (next) setActive(next.value)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false)
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!open) return openList()
      return moveActive(e.key === "ArrowDown" ? 1 : -1)
    }
    if (e.key === "Enter" && open && active) {
      e.preventDefault()
      return handleSelect(active)
    }
    if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey) {
      const t = typed.current
      t.text = e.timeStamp - t.at > TypeAheadResetMs ? e.key : t.text + e.key
      t.at = e.timeStamp
      const match = options.find((o) => o.label.toLowerCase().startsWith(t.text.toLowerCase()))
      if (!match) return
      if (!open) setOpen(true)
      setActive(match.value)
    }
  }

  return (
    // Fixed-height slot keeps page layout still while the surface overlays what's below.
    <div data-slot="morph-select" {...props} ref={rootRef} className={cn("relative w-48", open && "z-50", className)} style={{ height: ClosedHeight }}>
      <motion.div
        initial={false}
        animate={{
          width: slotWidth ? (open ? Math.max(openWidth, slotWidth) : slotWidth) : "100%",
          height: open ? "auto" : ClosedHeight,
          borderRadius: open ? 14 : 12,
          boxShadow: open ? "0 18px 36px -10px rgba(0,0,0,0.35)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={Spring}
        className={cn(
          "absolute top-0 overflow-hidden border border-border bg-popover text-popover-foreground",
          align === "end" ? "right-0" : "left-0"
        )}
      >
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && active ? optionId(active) : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          className={cn(
            "flex w-full items-center justify-between gap-1 px-2.5 text-left text-[0.8rem] outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60",
            !selected && "text-muted-foreground"
          )}
          style={{ height: ClosedHeight }}
        >
          <span className="flex min-w-0 items-center gap-2">
            {selected?.icon}
            <span className="truncate">{selected?.label ?? placeholder}</span>
          </span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={Spring}>
            <ChevronDownIcon className="size-3.5 text-muted-foreground" />
          </motion.span>
        </button>

        <div
          id={`${id}-list`}
          role="listbox"
          className="max-h-64 overflow-y-auto overscroll-contain border-t p-1 text-[0.8rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onMouseLeave={() => setActive(resolvedValue ?? null)}
        >
          {options.map((o, i) => (
            <React.Fragment key={o.value}>
              {o.group && o.group !== options[i - 1]?.group && (
                <p className="px-2 pt-1.5 pb-1 text-xs text-muted-foreground">{o.group}</p>
              )}
              <motion.div
                id={optionId(o.value)}
                role="option"
                aria-selected={o.value === resolvedValue}
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                transition={{ delay: open ? 0.12 + 0.03 * i : 0, duration: 0.25, ease: "easeOut" }}
                onMouseEnter={() => setActive(o.value)}
                onClick={() => handleSelect(o.value)}
                className="relative flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5"
              >
                {active === o.value && (
                  <motion.span
                    layoutId={`${id}-highlight`}
                    transition={Spring}
                    className="absolute inset-0 rounded-lg bg-muted"
                  />
                )}
                {o.icon && <span className="relative">{o.icon}</span>}
                <span className="relative flex min-w-0 flex-1 flex-col">
                  <span className="truncate">{o.label}</span>
                  {o.description && (
                    <span className="truncate text-xs text-muted-foreground">{o.description}</span>
                  )}
                </span>
                <motion.span
                  className="relative"
                  initial={false}
                  animate={{
                    scale: o.value === resolvedValue ? 1 : 0,
                    opacity: o.value === resolvedValue ? 1 : 0,
                  }}
                  transition={Spring}
                >
                  <CheckIcon className="size-3.5" />
                </motion.span>
              </motion.div>
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export { MorphSelect }
