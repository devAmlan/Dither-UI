import { AnimatePresence, motion } from "framer-motion"
import { ClockIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const CloseDelayMs = 600
const MinuteStep = 5
const Hours12 = Array.from({ length: 12 }, (_, i) => i + 1)
const Minutes = Array.from({ length: 60 / MinuteStep }, (_, i) => i * MinuteStep)

const Meridiem = { Am: "AM", Pm: "PM" } as const
type Meridiem = (typeof Meridiem)[keyof typeof Meridiem]

/** A time of day in 24-hour form, so the picker never depends on a Date or the clock. */
export type TimeValue = { hour: number; minute: number }

function getMeridiem(hour: number): Meridiem {
  return hour >= 12 ? Meridiem.Pm : Meridiem.Am
}

function getHour12(hour: number) {
  return hour % 12 || 12
}

function buildHour24(hour12: number, meridiem: Meridiem) {
  return (hour12 % 12) + (meridiem === Meridiem.Pm ? 12 : 0)
}

function pad(n: number) {
  return n.toString().padStart(2, "0")
}

function RollingPart({ text }: { text: string }) {
  return (
    <span className="relative inline-block overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Each part keys on its own text, so only the hour, minute or period that changed rolls.
function RollingTime({ time }: { time: TimeValue }) {
  return (
    <span className="inline-flex gap-[0.25em]">
      <span className="inline-flex">
        <RollingPart text={getHour12(time.hour).toString()} />:<RollingPart text={pad(time.minute)} />
      </span>
      <RollingPart text={getMeridiem(time.hour)} />
    </span>
  )
}

type CellProps = {
  label: string
  selected: boolean
  onSelect: () => void
  className?: string
}

// Same pop-and-ripple selection as the calendar's day cells.
function Cell({ label, selected, onSelect, className }: CellProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "relative mx-auto flex size-10 items-center justify-center rounded-full text-sm transition-colors active:scale-[0.96]",
        !selected && "hover:bg-muted",
        className
      )}
    >
      {selected && (
        <>
          <motion.span
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            className="absolute inset-0 rounded-full bg-primary"
          />
          <motion.span
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-primary"
          />
        </>
      )}
      <span className={cn("relative", selected && "text-primary-foreground")}>{label}</span>
    </button>
  )
}

type MotionTimePanelOwnProps = {
  /** The time treated as now; the Now button jumps to it. */
  now: Date
  /** Controlled time. */
  value?: TimeValue
  /** Initial time when uncontrolled. */
  defaultValue?: TimeValue
  /** Called with the next value when it changes. */
  onValueChange?: (time: TimeValue) => void
  /** Fires when the minute is picked, i.e. the time is complete. */
  onComplete?: () => void
  /** Extra classes for the root element. */
  className?: string
}

export type MotionTimePanelProps = MotionTimePanelOwnProps & Omit<React.ComponentProps<"div">, keyof MotionTimePanelOwnProps>

export function MotionTimePanel({ now, value: valueProp, defaultValue, onValueChange, onComplete, className, ...props }: MotionTimePanelProps) {
  const [value, setValue] = useControllableState<TimeValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (time) => time && onValueChange?.(time),
  })
  const base: TimeValue = value ?? { hour: 9, minute: 0 }
  const meridiem = getMeridiem(base.hour)

  return (
    <div data-slot="time-panel" {...props} className={cn("w-[min(100%,22rem)] rounded-3xl border bg-card p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <div className="relative h-7 overflow-hidden text-base font-medium">
          {value ? <RollingTime time={value} /> : <span className="text-muted-foreground">Pick a time</span>}
        </div>
        <button
          type="button"
          onClick={() => setValue({ hour: now.getHours(), minute: Math.floor(now.getMinutes() / MinuteStep) * MinuteStep })}
          className="rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          Now
        </button>
      </div>

      <p className="pb-2 text-xs text-muted-foreground">Hour</p>
      <div className="grid grid-cols-6 gap-y-1">
        {Hours12.map((h) => (
          <Cell
            key={h}
            label={h.toString()}
            selected={value ? getHour12(value.hour) === h : false}
            onSelect={() => setValue({ hour: buildHour24(h, meridiem), minute: base.minute })}
          />
        ))}
      </div>

      <p className="pt-4 pb-2 text-xs text-muted-foreground">Minute</p>
      <div className="grid grid-cols-6 gap-y-1">
        {Minutes.map((m) => (
          <Cell
            key={m}
            label={pad(m)}
            selected={value ? value.minute === m : false}
            onSelect={() => {
              setValue({ hour: base.hour, minute: m })
              onComplete?.()
            }}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {Object.values(Meridiem).map((p) => (
          <Cell
            key={p}
            label={p}
            selected={value ? meridiem === p : false}
            onSelect={() => setValue({ hour: buildHour24(getHour12(base.hour), p), minute: base.minute })}
            className="w-full"
          />
        ))}
      </div>
    </div>
  )
}

type TimePickerOwnProps = {
  /** The time treated as now; the Now button jumps to it. */
  now: Date
  /** Controlled time. */
  value?: TimeValue
  /** Initial time when uncontrolled. */
  defaultValue?: TimeValue
  /** Called with the next value when it changes. */
  onValueChange?: (time: TimeValue) => void
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Extra classes for the root element. */
  className?: string
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
}

export type TimePickerProps = TimePickerOwnProps & Omit<React.ComponentProps<typeof Button>, keyof TimePickerOwnProps>

export function TimePicker({ now, value: valueProp, defaultValue, onValueChange, placeholder = "Pick a time", className, open: openProp, defaultOpen = false, onOpenChange, ...props }: TimePickerProps) {
  const [value, setValue] = useControllableState<TimeValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (time) => time && onValueChange?.(time),
  })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button data-slot="time-picker" {...props}
          variant="outline"
          className={cn("w-60 justify-start gap-2 font-normal", !value && "text-muted-foreground", className)}
        >
          <ClockIcon className="size-4" />
          {value ? <RollingTime time={value} /> : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto rounded-3xl border-0 bg-transparent p-0 shadow-none ring-0">
        <MotionTimePanel
          now={now}
          value={value}
          onValueChange={setValue}
          onComplete={() => setTimeout(() => setOpen(false), CloseDelayMs)}
        />
      </PopoverContent>
    </Popover>
  )
}
