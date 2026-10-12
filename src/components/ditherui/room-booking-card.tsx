import * as React from "react"
import {
  ArmchairIcon,
  BanIcon,
  CalendarClockIcon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  ClockIcon,
  CoffeeIcon,
  PresentationIcon,
  VideoIcon,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { MorphSelect, type MorphSelectOption } from "@/components/ditherui/morph-select"

const iconClass = "size-4 text-muted-foreground"

const roomOptions: MorphSelectOption[] = [
  { value: "atlas", label: "Atlas", group: "Floor 2", description: "8 seats · whiteboard wall", icon: <PresentationIcon className={iconClass} /> },
  { value: "borealis", label: "Borealis", group: "Floor 2", description: "4 seats · video wall", icon: <VideoIcon className={iconClass} /> },
  { value: "cobalt", label: "Cobalt", group: "Floor 3", description: "12 seats · projector", icon: <PresentationIcon className={iconClass} /> },
  { value: "delta", label: "Delta", group: "Floor 3", description: "2 seats · phone booth", icon: <VideoIcon className={iconClass} /> },
  { value: "lounge", label: "Sunroom", group: "Roof", description: "Informal · coffee bar", icon: <CoffeeIcon className={iconClass} /> },
  { value: "nook", label: "The Nook", group: "Roof", description: "Informal · sofas", icon: <ArmchairIcon className={iconClass} /> },
]

const durationOptions: MorphSelectOption[] = [
  { value: "15", label: "15 minutes", group: "Quick", icon: <ClockIcon className={iconClass} /> },
  { value: "30", label: "30 minutes", group: "Quick", icon: <ClockIcon className={iconClass} /> },
  { value: "60", label: "1 hour", group: "Long", icon: <ClockIcon className={iconClass} /> },
  { value: "90", label: "90 minutes", group: "Long", icon: <ClockIcon className={iconClass} /> },
  { value: "120", label: "2 hours", group: "Long", icon: <ClockIcon className={iconClass} /> },
]

const repeatOptions: MorphSelectOption[] = [
  { value: "never", label: "Does not repeat", icon: <BanIcon className={iconClass} /> },
  { value: "daily", label: "Daily", icon: <CalendarDaysIcon className={iconClass} /> },
  { value: "weekly", label: "Weekly", icon: <CalendarRangeIcon className={iconClass} /> },
  { value: "monthly", label: "Monthly", icon: <CalendarClockIcon className={iconClass} /> },
]

const labelOf = (options: MorphSelectOption[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value

type Field = {
  label: string
  options: MorphSelectOption[]
  value: string
  onChange: (value: string) => void
  wide?: boolean
}

/** A meeting-room booking card: three Morph Selects whose choices roll up into live summary chips. */
export type RoomBookingCardProps = React.ComponentProps<"div">

function RoomBookingCard({ className, ...props }: RoomBookingCardProps) {
  const [room, setRoom] = React.useState("atlas")
  const [duration, setDuration] = React.useState("30")
  const [repeat, setRepeat] = React.useState("never")
  const fields: Field[] = [
    { label: "Room", options: roomOptions, value: room, onChange: setRoom, wide: true },
    { label: "Duration", options: durationOptions, value: duration, onChange: setDuration },
    { label: "Repeat", options: repeatOptions, value: repeat, onChange: setRepeat },
  ]

  return (
    <div data-slot="room-booking-card" {...props} className={cn("mx-auto w-full max-w-xl rounded-3xl border bg-card p-6 text-card-foreground", className)}>
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
          <CalendarClockIcon className="size-5" />
        </div>
        <div>
          <h3 className="font-medium">Book a room</h3>
          <p className="text-sm text-muted-foreground">Product sync · Thursday at 2:00 PM</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
        {fields.map((f) => (
          <div key={f.label} className={cn("space-y-2", f.wide && "col-span-2")}>
            <p className="text-xs font-medium text-muted-foreground">{f.label}</p>
            <MorphSelect
              options={f.options}
              value={f.value}
              onValueChange={f.onChange}
              className="w-full"
              align={f.label === "Repeat" ? "end" : "start"}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t pt-4">
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {fields.map((f) => {
            const text = labelOf(f.options, f.value)
            return (
              <AnimatePresence key={f.label} mode="wait" initial={false}>
                <motion.span
                  key={text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="rounded-full bg-muted px-2.5 py-1 text-xs"
                >
                  {text}
                </motion.span>
              </AnimatePresence>
            )
          })}
        </div>
        <ActionSwapButton mode="pulse" idleLabel="Book room" activeLabel="Booked!" resetAfter={1600} size="sm" className="shrink-0" />
      </div>
    </div>
  )
}

export { RoomBookingCard }
