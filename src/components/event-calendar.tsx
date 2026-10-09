import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { addDays, format, startOfToday } from "date-fns"
import { CalendarXIcon, ChevronDownIcon, MapPinIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
import { AvatarStack } from "@/components/ditherui/avatar-stack"

const EVENT_CATEGORIES = {
  meeting: {
    label: "Meeting",
    dot: "bg-sky-500",
    border: "border-l-sky-500",
    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  design: {
    label: "Design",
    dot: "bg-violet-500",
    border: "border-l-violet-500",
    badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  personal: {
    label: "Personal",
    dot: "bg-emerald-500",
    border: "border-l-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
} as const

type EventCategory = keyof typeof EVENT_CATEGORIES

type CalendarEvent = {
  id: string
  date: Date
  time: string
  duration: string
  title: string
  category: EventCategory
  attendees: string[]
  location?: string
  description?: string
}

const today = startOfToday()

const EVENTS: CalendarEvent[] = [
  {
    id: "1",
    date: today,
    time: "9:00 AM",
    duration: "45 min",
    title: "Design review",
    category: "design",
    attendees: ["Ava Chen", "Marcus Reid"],
    location: "Figma · Design Sync room",
    description: "Walk through the new onboarding flow before it ships.",
  },
  {
    id: "2",
    date: today,
    time: "1:00 PM",
    duration: "30 min",
    title: "1:1 with manager",
    category: "meeting",
    attendees: ["Priya Nair"],
  },
  {
    id: "3",
    date: addDays(today, 1),
    time: "11:00 AM",
    duration: "1 hr",
    title: "Sprint planning",
    category: "meeting",
    attendees: ["Ava Chen", "Nora Wilder", "Marco Bellini"],
    location: "Zoom",
  },
  {
    id: "4",
    date: addDays(today, 3),
    time: "3:30 PM",
    duration: "30 min",
    title: "Dentist appointment",
    category: "personal",
    attendees: [],
  },
  {
    id: "5",
    date: addDays(today, 5),
    time: "10:00 AM",
    duration: "45 min",
    title: "Product demo",
    category: "design",
    attendees: ["Priya Nair", "Marco Bellini"],
    location: "Main stage",
    description: "Live walkthrough of the Q3 release for stakeholders.",
  },
  {
    id: "6",
    date: addDays(today, 5),
    time: "2:00 PM",
    duration: "30 min",
    title: "Client call",
    category: "meeting",
    attendees: ["Ava Chen"],
  },
]

function dateKey(date: Date) {
  return format(date, "yyyy-MM-dd")
}

const eventsByDate = new Map<string, CalendarEvent[]>()
for (const event of EVENTS) {
  const key = dateKey(event.date)
  eventsByDate.set(key, [...(eventsByDate.get(key) ?? []), event])
}

function AnimatedDayButton(props: React.ComponentProps<typeof CalendarDayButton>) {
  return (
    <CalendarDayButton
      {...props}
      className={cn(props.className, "transition-transform duration-150 active:scale-90")}
    />
  )
}

function EventCard({ event }: { event: CalendarEvent }) {
  const [expanded, setExpanded] = React.useState(false)
  const category = EVENT_CATEGORIES[event.category]
  const hasDetails = Boolean(event.location || event.description)

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 4 }, visible: { opacity: 1, y: 0 } }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className="overflow-hidden rounded-lg border"
    >
      <button
        type="button"
        disabled={!hasDetails}
        onClick={() => setExpanded((prev) => !prev)}
        className={cn(
          "flex w-full items-start gap-3 border-l-2 px-3 py-2.5 text-left transition-colors",
          hasDetails ? "cursor-pointer hover:bg-muted/50" : "cursor-default",
          category.border
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium">{event.title}</p>
            <span className={cn("shrink-0 rounded-full px-1.5 py-0.5 text-[0.7rem] font-medium", category.badge)}>
              {category.label}
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {event.time} · {event.duration}
          </p>
          {event.attendees.length > 0 && (
            <AvatarStack className="mt-2" items={event.attendees.map((name) => ({ name }))} />
          )}
        </div>

        {hasDetails && (
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="mt-1 shrink-0 text-muted-foreground"
          >
            <ChevronDownIcon className="size-4" />
          </motion.span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {expanded && hasDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="overflow-hidden border-t"
          >
            <div className="space-y-1.5 px-3 py-2.5 text-sm text-muted-foreground">
              {event.location && (
                <p className="flex items-center gap-1.5">
                  <MapPinIcon className="size-3.5 shrink-0" />
                  {event.location}
                </p>
              )}
              {event.description && <p>{event.description}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export type EventCalendarProps = React.ComponentProps<"div">

function EventCalendar({ className, ...props }: EventCalendarProps) {
  const [month, setMonth] = React.useState(today)
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(today)

  const selectedEvents = selectedDate ? (eventsByDate.get(dateKey(selectedDate)) ?? []) : []

  return (
    <div
      data-slot="event-calendar"
      className={cn("@container w-full rounded-2xl border bg-background p-4", className)}
      {...props}
    >
      <div className="flex flex-col gap-6 @lg:flex-row">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={month.toDateString()}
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
              onSelect={setSelectedDate}
              modifiers={{ hasEvents: (date) => eventsByDate.has(dateKey(date)) }}
              modifiersClassNames={{
                hasEvents:
                  "after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-primary after:content-['']",
              }}
              components={{ DayButton: AnimatedDayButton }}
              className="rounded-xl border p-3"
            />
          </motion.div>
        </AnimatePresence>

        <div className="min-w-0 flex-1 @lg:border-l @lg:pl-6">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">
              {selectedDate ? format(selectedDate, "EEEE, MMM d") : "Pick a day"}
            </p>
            <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
              {Object.values(EVENT_CATEGORIES).map((category) => (
                <span key={category.label} className="flex items-center gap-1">
                  <span className={cn("size-1.5 rounded-full", category.dot)} />
                  {category.label}
                </span>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedDate ? selectedDate.toDateString() : "empty"}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
              }}
              className="mt-3 space-y-2"
            >
              {selectedEvents.length === 0 ? (
                <motion.div
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  className="flex flex-col items-center gap-2 py-8 text-center"
                >
                  <CalendarXIcon className="size-5 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No events on this day.</p>
                </motion.div>
              ) : (
                selectedEvents.map((event) => <EventCard key={event.id} event={event} />)
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export { EventCalendar }
