import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"

export type MorphMenuItem = {
  value: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  /** Draws a divider above this item. */
  separatorBefore?: boolean
  onSelect?: () => void
}

type MorphDropdownMenuOwnProps = {
  /** What the closed button shows. The chevron is added for you. */
  trigger: React.ReactNode
  /** Menu entries; each is a selectable item. */
  items: MorphMenuItem[]
  /** Shown at the top of the open menu, under the trigger row. */
  header?: React.ReactNode
  /** Width in px the surface grows to when open (never narrower than the trigger). */
  openWidth?: number
  /** Which edge of the trigger the surface stays pinned to while it widens. */
  align?: "start" | "end"
  /** Extra classes for the root element. */
  className?: string
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
}

export type MorphDropdownMenuProps = MorphDropdownMenuOwnProps & Omit<React.ComponentProps<"div">, keyof MorphDropdownMenuOwnProps>

const Spring = { type: "spring", stiffness: 240, damping: 30, mass: 0.9 } as const
const DefaultOpenWidth = 264

/** The trigger is the menu: a surface grows from the button's own size to the full menu, in width and height, with the trigger row staying put on top. */
function MorphDropdownMenu({
  trigger,
  items,
  header,
  openWidth = DefaultOpenWidth,
  align = "start",
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: MorphDropdownMenuProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const [active, setActive] = React.useState<string | null>(null)
  const [slot, setSlot] = React.useState({ width: 0, height: 0 })
  const slotRef = React.useRef<HTMLDivElement>(null)
  const id = React.useId()
  const optionId = (v: string) => `${id}-item-${v}`

  React.useEffect(() => {
    const el = slotRef.current
    if (!el) return
    const measure = () => setSlot({ width: el.offsetWidth, height: el.offsetHeight })
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!open) return
    function handlePointerDown(e: PointerEvent) {
      if (e.target instanceof Node && !slotRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open, setOpen])

  React.useEffect(() => {
    if (open && active) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open])

  function handleSelect(item: MorphMenuItem) {
    item.onSelect?.()
    setOpen(false)
  }

  function moveActive(step: number) {
    const index = items.findIndex((i) => i.value === active)
    const next = items[Math.min(Math.max(index + step, 0), items.length - 1)]
    if (next) setActive(next.value)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false)
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      if (!open) {
        setActive(items[0]?.value ?? null)
        return setOpen(true)
      }
      return moveActive(e.key === "ArrowDown" ? 1 : -1)
    }
    if (e.key === "Enter" && open) {
      const item = items.find((i) => i.value === active)
      if (item) {
        e.preventDefault()
        handleSelect(item)
      }
    }
  }

  // The surface widens to the right (align start), so the chevron rides its right edge by the same distance on the same spring.
  const chevronShift = align === "start" ? Math.max(openWidth, slot.width) - slot.width : 0

  return (
    // The slot keeps the trigger's size in the page flow; the surface behind it is what grows.
    <div data-slot="morph-dropdown-menu" data-state={open ? "open" : "closed"} {...props} ref={slotRef} className={cn("relative inline-block h-fit self-start", open && "z-50", className)}>
      <motion.div
        initial={false}
        animate={{
          width: slot.width ? (open ? Math.max(openWidth, slot.width) : slot.width) : "100%",
          height: open ? "auto" : slot.height || "100%",
          borderRadius: open ? 16 : 12,
          boxShadow: open ? "0 18px 36px -10px rgba(0,0,0,0.35)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={Spring}
        className={cn(
          "absolute top-0 overflow-hidden border bg-popover text-popover-foreground",
          align === "end" ? "right-0" : "left-0"
        )}
      >
        <div style={{ paddingTop: slot.height }}>
          <div
            role="menu"
            id={`${id}-menu`}
            className="border-t p-1.5"
            onMouseLeave={() => setActive(null)}
          >
            {header && <div className="border-b px-2.5 pt-1.5 pb-2.5 mb-1">{header}</div>}
            {items.map((item, i) => (
              <React.Fragment key={item.value}>
                {item.separatorBefore && <div className="mx-2 my-1 h-px bg-border" />}
                <motion.div
                  id={optionId(item.value)}
                  role="menuitem"
                  initial={false}
                  animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                  transition={{ delay: open ? 0.12 + 0.03 * i : 0, duration: 0.25, ease: "easeOut" }}
                  onMouseEnter={() => setActive(item.value)}
                  onClick={() => handleSelect(item)}
                  className={cn(
                    "relative flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-sm",
                    item.destructive && "text-destructive"
                  )}
                >
                  {active === item.value && (
                    <motion.span
                      layoutId={`${id}-highlight`}
                      transition={Spring}
                      className={cn("absolute inset-0 rounded-xl", item.destructive ? "bg-destructive/10" : "bg-muted")}
                    />
                  )}
                  {item.icon && (
                    <motion.span
                      className="relative"
                      animate={{ x: active === item.value ? 2 : 0 }}
                      transition={Spring}
                    >
                      {item.icon}
                    </motion.span>
                  )}
                  <span className="relative flex-1 truncate">{item.label}</span>
                  {item.shortcut && (
                    <span className="relative text-xs tracking-widest text-muted-foreground">{item.shortcut}</span>
                  )}
                </motion.div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.div>

      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        aria-activedescendant={open && active ? optionId(active) : undefined}
        onClick={() => {
          setActive(null)
          setOpen((o) => !o)
        }}
        onKeyDown={handleKeyDown}
        className="relative z-10 flex items-center gap-3 rounded-xl px-3 py-2 text-sm outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60"
      >
        {trigger}
        <motion.span animate={{ rotate: open ? 180 : 0, x: open ? chevronShift : 0 }} transition={Spring}>
          <ChevronDownIcon className="size-4 text-muted-foreground" />
        </motion.span>
      </button>
    </div>
  )
}

export { MorphDropdownMenu }
