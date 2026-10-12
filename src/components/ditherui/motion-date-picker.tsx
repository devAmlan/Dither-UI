import { AnimatePresence, motion } from "framer-motion"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { MotionCalendar } from "@/components/ditherui/motion-calendar"

const CloseDelayMs = 600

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

// Each part keys on its own text, so only the month, day or year that changed rolls.
function RollingDate({ date }: { date: Date }) {
  return (
    <span className="inline-flex gap-[0.25em]">
      <RollingPart text={format(date, "MMMM")} />
      <span className="inline-flex">
        <RollingPart text={format(date, "do")} />,
      </span>
      <RollingPart text={format(date, "yyyy")} />
    </span>
  )
}

type DatePickerOwnProps = {
  /** The date treated as today. */
  today: Date
  /** Controlled selected date. */
  value?: Date
  /** Initial selected date when uncontrolled. */
  defaultValue?: Date
  /** Called with the next value when it changes. */
  onValueChange?: (date: Date) => void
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

export type DatePickerProps = DatePickerOwnProps & Omit<React.ComponentProps<typeof Button>, keyof DatePickerOwnProps>

export function DatePicker({
  today,
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  className,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: DatePickerProps) {
  const [value, setValue] = useControllableState<Date | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (date) => date && onValueChange?.(date),
  })
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange })

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button data-slot="date-picker" {...props}
          variant="outline"
          className={cn(
            "w-60 justify-start gap-2 font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          {value ? <RollingDate date={value} /> : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto rounded-3xl border-0 bg-transparent p-0 shadow-none ring-0">
        <MotionCalendar
          today={today}
          value={value}
          onValueChange={(date) => {
            setValue(date)
            setTimeout(() => setOpen(false), CloseDelayMs)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
