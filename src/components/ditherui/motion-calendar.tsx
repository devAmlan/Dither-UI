import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  addDays,
  addMonths,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useControllableState } from "@/lib/use-controllable-state"

const WeekdayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const
const GridDays = 42

const Direction = { Prev: -1, Next: 1 } as const
type Direction = (typeof Direction)[keyof typeof Direction]

type MotionCalendarOwnProps = {
  /** The date treated as today. */
  today: Date
  /** Controlled selected date. */
  value?: Date
  /** Initial selected date when uncontrolled. */
  defaultValue?: Date
  /** Called with the next value when it changes. */
  onValueChange?: (date: Date) => void
  /** Extra classes for the root element. */
  className?: string
}

export type MotionCalendarProps = MotionCalendarOwnProps & Omit<React.ComponentProps<"div">, keyof MotionCalendarOwnProps>

function buildMonthGrid(month: Date) {
  const start = startOfWeek(startOfMonth(month))
  return Array.from({ length: GridDays }, (_, i) => addDays(start, i))
}

export function MotionCalendar({
  today,
  value: valueProp,
  defaultValue,
  onValueChange,
  className,
  ...props
}: MotionCalendarProps) {
  const [value, setValue] = useControllableState<Date | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (date) => date && onValueChange?.(date),
  })
  const [month, setMonth] = useState(startOfMonth(value ?? today))
  const [direction, setDirection] = useState<Direction>(Direction.Next)

  const goTo = (target: Date) => {
    const next = startOfMonth(target)
    setDirection(next < month ? Direction.Prev : Direction.Next)
    setMonth(next)
  }

  const select = (day: Date) => {
    if (!isSameMonth(day, month)) goTo(day)
    setValue(day)
  }

  return (
    <div data-slot="calendar" {...props} className={cn("w-[min(100%,22rem)] rounded-3xl border bg-card p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <div className="relative h-7 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.h3
              key={month.toISOString()}
              custom={direction}
              initial={{ y: direction * 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: direction * -16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="text-base font-medium"
            >
              {format(month, "MMMM yyyy")}
            </motion.h3>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => goTo(today)}
            className="rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Today
          </button>
          {[
            { label: "Previous month", step: -1, Icon: ChevronLeftIcon },
            { label: "Next month", step: 1, Icon: ChevronRightIcon },
          ].map(({ label, step, Icon }) => (
            <motion.button
              key={label}
              type="button"
              aria-label={label}
              whileTap={{ scale: 0.96 }}
              onClick={() => goTo(addMonths(month, step))}
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" />
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 pb-2 text-center text-xs text-muted-foreground">
        {WeekdayLabels.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={month.toISOString()}
            custom={direction}
            initial={{ x: direction * 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 36 }}
            className="grid grid-cols-7 gap-y-1"
          >
            {buildMonthGrid(month).map((day) => {
              const selected = value ? isSameDay(day, value) : false
              const inMonth = isSameMonth(day, month)
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => select(day)}
                  className={cn(
                    "relative mx-auto flex size-10 flex-col items-center justify-center rounded-full text-sm transition-colors active:scale-[0.96]",
                    inMonth ? "text-foreground" : "text-muted-foreground/40",
                    !selected && "hover:bg-muted"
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
                  <span className={cn("relative", selected && "text-primary-foreground")}>
                    {format(day, "d")}
                  </span>
                  {isSameDay(day, today) && (
                    <span
                      className={cn(
                        "absolute bottom-1 size-1 rounded-full",
                        selected ? "bg-primary-foreground" : "bg-foreground"
                      )}
                    />
                  )}
                </button>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
