import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { MotionCalendar } from "@/components/ditherui/motion-calendar"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"

const Durations = [15, 30, 60] as const
type Duration = (typeof Durations)[number]

const TimeSlots = ["9:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"] as const
const SpringTransition = { type: "spring", stiffness: 500, damping: 35 } as const

export function SchedulePlanner() {
  const [today] = useState(() => new Date())
  const [date, setDate] = useState<Date>(today)
  const [duration, setDuration] = useState<Duration>(30)
  const [time, setTime] = useState<string | undefined>()

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6 md:flex-row md:items-stretch">
      <MotionCalendar today={today} value={date} onValueChange={setDate} />

      <div className="flex w-full flex-1 flex-col justify-between gap-5 rounded-3xl border bg-card p-5">
        <div className="space-y-2">
          <p className="text-sm font-medium">Duration</p>
          <div className="flex gap-1 rounded-full bg-muted p-1">
            {Durations.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDuration(d)}
                className="relative flex-1 rounded-full py-1.5 text-sm"
              >
                {d === duration && (
                  <motion.span
                    layoutId="schedule-planner-duration"
                    transition={SpringTransition}
                    className="absolute inset-0 rounded-full bg-background shadow-sm"
                  />
                )}
                <span className="relative">{d} min</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">{format(date, "EEEE, MMM d")}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={date.toDateString()}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              variants={{ show: { transition: { staggerChildren: 0.04 } } }}
              className="grid grid-cols-2 gap-2"
            >
              {TimeSlots.map((slot) => (
                <motion.button
                  key={slot}
                  type="button"
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTime(slot)}
                  className={cn(
                    "relative rounded-xl border py-2 text-sm transition-colors",
                    slot !== time && "hover:bg-muted"
                  )}
                >
                  {slot === time && (
                    <motion.span
                      layoutId="schedule-planner-slot"
                      transition={SpringTransition}
                      className="absolute inset-0 rounded-xl bg-primary"
                    />
                  )}
                  <span className={cn("relative", slot === time && "text-primary-foreground")}>
                    {slot}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <ActionSwapButton
          mode="pulse"
          idleLabel={time ? `Schedule ${duration} min at ${time}` : "Pick a time"}
          activeLabel="Scheduled!"
          resetAfter={1600}
          disabled={!time}
          onClick={() => setTime(undefined)}
        />
      </div>
    </div>
  )
}
