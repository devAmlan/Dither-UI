import * as React from "react"

import { BookingScheduler } from "@/components/booking-scheduler"

const Step = { PickDay: 0, PickSlot: 1, Book: 2 } as const
const StepCount = Object.keys(Step).length
const STEP_DELAY_MS = 1100
const BOOKED_HOLD_MS = 2200
const DAY_SELECTOR = "button[data-day]:not(:disabled):not([data-outside])"
const SLOT_SELECTOR = ".grid button:not(:disabled)"
const BOOK_SELECTOR = "[data-slot=action-swap-button]"

/** BookingScheduler that plays itself: picks a day, a time, books it, repeats. It drives the real controls, so the component stays untouched. Any hover or focus hands control to the visitor. */
export function HomeBookingSchedulerDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [step, setStep] = React.useState<number>(Step.PickDay)
  const [round, setRound] = React.useState(0)
  const [engaged, setEngaged] = React.useState(false)

  React.useEffect(() => {
    if (engaged) return
    const root = rootRef.current
    if (!root) return
    const timer = setTimeout(() => {
      if (step === Step.PickDay) {
        const days = root.querySelectorAll<HTMLElement>(DAY_SELECTOR)
        days[(round * 3 + 2) % Math.max(days.length, 1)]?.click()
      } else if (step === Step.PickSlot) {
        const slots = root.querySelectorAll<HTMLElement>(SLOT_SELECTOR)
        slots[(round * 5 + 1) % Math.max(slots.length, 1)]?.click()
      } else {
        root.querySelector<HTMLElement>(BOOK_SELECTOR)?.click()
        setRound((r) => r + 1)
      }
      setStep((s) => (s + 1) % StepCount)
    }, step === Step.PickDay && round > 0 ? BOOKED_HOLD_MS : STEP_DELAY_MS)
    return () => clearTimeout(timer)
  }, [step, round, engaged])

  return (
    <div ref={rootRef} className="w-full max-w-2xl" onPointerEnter={() => setEngaged(true)} onFocus={() => setEngaged(true)}>
      <BookingScheduler />
    </div>
  )
}
