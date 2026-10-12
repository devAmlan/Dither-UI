import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckIcon, UserCheckIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"

export type PickerPerson = { id: string; name: string; role: string }

type MorphPeoplePickerOwnProps = {
  /** People to choose from. */
  people?: PickerPerson[]
  /** Label on the closed pill. */
  triggerLabel?: string
  /** Heading of the open panel. */
  panelTitle?: string
  /** Label on the confirm button, and what it flips to once pressed. */
  confirmLabel?: string
  /** Label the confirm button shows once pressed. */
  doneLabel?: string
  /** Called with the chosen ids when the confirm button is pressed, just before the panel folds back into the pill. */
  onConfirm?: (ids: string[]) => void
  /** Extra classes for the root element. */
  className?: string
  /** Controlled chosen person ids. */
  value?: string[]
  /** Initial chosen ids when uncontrolled. */
  defaultValue?: string[]
  /** Called with the chosen person ids. */
  onValueChange?: (ids: string[]) => void
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
}

export type MorphPeoplePickerProps = MorphPeoplePickerOwnProps & Omit<React.ComponentProps<"div">, keyof MorphPeoplePickerOwnProps>

const DEFAULT_PEOPLE: PickerPerson[] = [
  { id: "ava", name: "Ava Chen", role: "Design lead" },
  { id: "marco", name: "Marco Rossi", role: "Backend" },
  { id: "lena", name: "Lena Park", role: "Product" },
  { id: "sam", name: "Sam Okafor", role: "QA" },
  { id: "noor", name: "Noor Haddad", role: "Security" },
]

// Tinted discs from the chart tokens, cycled by position.
const AVATAR_TINTS = ["bg-chart-1/20 text-chart-1", "bg-chart-2/20 text-chart-2", "bg-chart-3/20 text-chart-3", "bg-chart-4/20 text-chart-4", "bg-chart-5/20 text-chart-5"]
const MAX_HEADER_AVATARS = 3
const CREATED_HOLD_MS = 900
const Spring = { type: "spring", stiffness: 380, damping: 32 } as const

/** Pure: the list with `id` removed if it is there, appended if not. */
function toggleId(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id]
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function Disc({ person, tint, size, ring }: { person: PickerPerson; tint: string; size: string; ring: string }) {
  return (
    <span className={cn("flex items-center justify-center rounded-full text-xs font-medium ring-2", size, tint, ring)}>
      {getInitials(person.name)}
    </span>
  )
}

/** The copy of a profile that travels between the list and the header. Only one of its two homes is mounted at a time, which is what makes it fly. */
function FlyingDisc({ person, tint, size, ring }: { person: PickerPerson; tint: string; size: string; ring: string }) {
  return (
    <motion.span layoutId={`people-picker-avatar-${person.id}`} transition={Spring} className="block shrink-0">
      <Disc person={person} tint={tint} size={size} ring={ring} />
    </motion.span>
  )
}

/** A pill that morphs into a people picker. Pick someone and a copy of their avatar flies from the list up into the header (the profile stays in its row, and after three the rest fold into a +N chip), then the confirm button finishes and the panel folds back into the pill. The default story is requesting a code review; every label is a prop, so it works for assigning, sharing or inviting too. */
function MorphPeoplePicker({
  people = DEFAULT_PEOPLE,
  triggerLabel = "Request review",
  panelTitle = "Pick reviewers",
  confirmLabel = "Send request",
  doneLabel = "Request sent",
  onConfirm,
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: MorphPeoplePickerProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })
  const [selected, setSelected] = useControllableState<string[]>({ value: valueProp, defaultValue: defaultValue ?? [], onChange: onValueChange })
  const [created, setCreated] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const tintOf = (id: string) => AVATAR_TINTS[people.findIndex((p) => p.id === id) % AVATAR_TINTS.length]
  const chosen = selected.flatMap((id) => people.filter((p) => p.id === id))
  const shown = chosen.slice(0, MAX_HEADER_AVATARS)
  const hiddenCount = chosen.length - shown.length

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  React.useEffect(() => {
    if (!open) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  })

  function handleClose() {
    window.clearTimeout(timer.current)
    setOpen(false)
    setSelected([])
    setCreated(false)
  }

  function handleConfirm() {
    if (selected.length === 0 || created) return
    onConfirm?.(selected)
    setCreated(true)
    timer.current = window.setTimeout(handleClose, CREATED_HOLD_MS)
  }

  return (
    // A roomy fixed-height stage, so the surface grows around its own center instead of pushing the page.
    <div data-slot="morph-people-picker" data-state={open ? "open" : "closed"} {...props} className={cn("flex min-h-[30rem] items-center justify-center", className)}>
      <motion.div
        layout
        transition={Spring}
        style={{ borderRadius: open ? 32 : 24 }}
        className={cn("overflow-hidden border bg-card text-card-foreground shadow-lg", open ? "w-[22rem] p-3" : "w-fit")}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {!open ? (
            <motion.button
              key="closed"
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.1 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              whileTap={{ scale: 0.96 }}
              className="flex h-11 items-center gap-2 px-5 text-sm font-medium outline-none"
            >
              <UserCheckIcon className="size-4" />
              {triggerLabel}
            </motion.button>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.12 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="grid gap-3"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-11 flex-1 items-center justify-between rounded-full bg-muted px-4">
                  <span className="flex min-w-0 items-center gap-2 text-sm font-medium">
                    <UserCheckIcon className="size-4 shrink-0" />
                    <span className="truncate">{panelTitle}</span>
                  </span>
                  <span className="flex shrink-0 -space-x-2">
                    {shown.map((person) => (
                      <FlyingDisc key={person.id} person={person} tint={tintOf(person.id)} size="size-6" ring="ring-muted" />
                    ))}
                    <AnimatePresence>
                      {hiddenCount > 0 && (
                        <motion.span
                          key="more"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          transition={Spring}
                          className="flex size-6 items-center justify-center rounded-full bg-background text-[10px] font-medium tabular-nums ring-2 ring-muted"
                        >
                          +{hiddenCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </div>
                <motion.button
                  type="button"
                  aria-label="Close"
                  onClick={handleClose}
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted outline-none"
                >
                  <XIcon className="size-4" />
                </motion.button>
              </div>

              <ul className="grid gap-0.5">
                {people.map((person, i) => {
                  const isSelected = selected.includes(person.id)
                  return (
                    <motion.li
                      key={person.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.16 + i * 0.04 } }}
                    >
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelected((prev) => toggleId(prev, person.id))}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left outline-none transition-colors active:scale-[0.99]",
                          isSelected ? "bg-muted" : "hover:bg-muted/50"
                        )}
                      >
                        {/* The profile never leaves its row. A copy lifts off it and flies to the header when picked, and comes back when un-picked. */}
                        <span className="relative size-9 shrink-0">
                          <Disc person={person} tint={tintOf(person.id)} size="size-9" ring="ring-card" />
                          {!isSelected && (
                            <span className="absolute inset-0">
                              <FlyingDisc person={person} tint={tintOf(person.id)} size="size-9" ring="ring-card" />
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm">
                          <span className="font-medium">{person.name}</span> <span className="text-muted-foreground">{person.role}</span>
                        </span>
                        <motion.span
                          animate={{ scale: isSelected ? 1 : 0.92 }}
                          transition={Spring}
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isSelected && "border-foreground bg-foreground text-background"
                          )}
                        >
                          {isSelected && <CheckIcon className="size-3.5" />}
                        </motion.span>
                      </button>
                    </motion.li>
                  )
                })}
              </ul>

              <motion.button
                type="button"
                disabled={selected.length === 0}
                onClick={handleConfirm}
                whileTap={{ scale: 0.97 }}
                className="flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-foreground text-sm font-medium text-background outline-none transition-opacity disabled:opacity-40"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={created ? "done" : "confirm"}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-2"
                  >
                    {created ? (
                      <>
                        <CheckIcon className="size-4" />
                        {doneLabel}
                      </>
                    ) : (
                      <>
                        {confirmLabel}
                        <AnimatePresence mode="popLayout" initial={false}>
                          {selected.length > 0 && (
                            <motion.span
                              key={selected.length}
                              initial={{ scale: 0.4, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.4, opacity: 0 }}
                              transition={Spring}
                              className="flex size-5 items-center justify-center rounded-full bg-background/20 text-xs tabular-nums"
                            >
                              {selected.length}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export { MorphPeoplePicker }
