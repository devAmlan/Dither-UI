import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { format, startOfToday } from "date-fns"
import { ClockIcon, CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"

const HOST = {
  name: "Ava Chen",
  title: "Product Designer",
  duration: "30 min intro call",
  initials: "AC",
  available: true,
}

const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
]

function getUnavailableSlots(date: Date) {
  const seed = date.getDate()
  return new Set(TIME_SLOTS.filter((_, i) => (seed + i) % 5 === 0))
}

function AnimatedDayButton(props: React.ComponentProps<typeof CalendarDayButton>) {
  return (
    <CalendarDayButton
      {...props}
      className={cn(props.className, "transition-transform duration-150 active:scale-90")}
    />
  )
}

export type BookingSchedulerProps = React.ComponentProps<"div">

function BookingScheduler({ className, ...props }: BookingSchedulerProps) {
  const [month, setMonth] = React.useState(startOfToday())
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(startOfToday())
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null)

  const unavailable = React.useMemo(
    () => (selectedDate ? getUnavailableSlots(selectedDate) : new Set<string>()),
    [selectedDate]
  )

  function handleSelectDate(date: Date | undefined) {
    setSelectedDate(date)
    setSelectedTime(null)
  }

  function handleBook() {
    window.setTimeout(() => setSelectedTime(null), 1600)
  }

  return (
    <div
      data-slot="booking-scheduler"
      className={cn("@container w-full rounded-2xl border bg-background p-4", className)}
      {...props}
    >
      <div className="mb-4 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 border-b pb-4 @md:grid-cols-[auto_1fr_auto]">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,_oklch(0.78_0.13_250),_oklch(0.5_0.22_288)_75%)] text-sm font-medium text-white/95">
          {HOST.initials}
          {HOST.available && (
            <span className="absolute -right-0.5 -bottom-0.5 flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-good opacity-75" />
              <span className="relative inline-flex size-3 rounded-full bg-status-good ring-2 ring-background" />
            </span>
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{HOST.name}</p>
          <p className="truncate text-sm text-muted-foreground">{HOST.title}</p>
        </div>
        <span className="col-span-full flex w-full items-center justify-center gap-1.5 rounded-full border bg-muted/50 px-2.5 py-1 @md:col-span-1 @md:w-fit text-xs text-muted-foreground">
          <ClockIcon className="size-3.5 shrink-0" />
          {HOST.duration}
        </span>
      </div>

      <div className="flex flex-col gap-6 @lg:flex-row">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={month.toDateString()}
            className="w-full @lg:w-auto"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <Calendar
              mode="single"
              month={month}
              onMonthChange={setMonth}
              selected={selectedDate}
              onSelect={handleSelectDate}
              disabled={{ before: startOfToday() }}
              components={{ DayButton: AnimatedDayButton }}
              classNames={{ root: "w-full @lg:w-fit" }}
              className="rounded-xl border p-3"
            />
          </motion.div>
        </AnimatePresence>

        <div className="min-w-0 flex-1 @lg:border-l @lg:pl-6">
          <p className="text-sm font-medium">
            {selectedDate ? format(selectedDate, "EEEE, MMM d") : "Pick a date"}
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {selectedDate && (
              <motion.div
                key={selectedDate.toDateString()}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.02 } },
                }}
                className="mt-3 grid grid-cols-2 gap-2"
              >
                {TIME_SLOTS.map((slot) => {
                  const isUnavailable = unavailable.has(slot)
                  const isSelected = selectedTime === slot

                  return (
                    <motion.button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      onClick={() => setSelectedTime(slot)}
                      variants={{
                        hidden: { opacity: 0, y: 4 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      whileHover={!isUnavailable ? { y: -2 } : undefined}
                      whileTap={!isUnavailable ? { scale: 0.95 } : undefined}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={cn(
                        "relative rounded-lg border px-3 py-1.5 text-sm transition-colors",
                        isUnavailable
                          ? "cursor-not-allowed border-transparent text-muted-foreground/50 line-through"
                          : "hover:border-foreground/40"
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="booking-slot-highlight"
                          className="absolute inset-0 rounded-lg bg-primary"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                      <span className={cn("relative z-10", isSelected && "text-primary-foreground")}>
                        {slot}
                      </span>
                    </motion.button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t pt-4">
        <p className="text-sm text-muted-foreground">
          {selectedDate && selectedTime
            ? `${format(selectedDate, "EEE, MMM d")} · ${selectedTime}`
            : "Select a date and time"}
        </p>
        <ActionSwapButton
          mode="pulse"
          idleLabel="Book"
          activeLabel="Booked!"
          activeIcon={<CheckIcon className="size-4" />}
          resetAfter={1600}
          disabled={!selectedDate || !selectedTime}
          onClick={handleBook}
        />
      </div>
    </div>
  )
}

export { BookingScheduler }
