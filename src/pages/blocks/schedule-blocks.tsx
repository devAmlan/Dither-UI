import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import { BookingScheduler } from "@/components/booking-scheduler"
import { EventCalendar } from "@/components/event-calendar"
import { SchedulePlanner } from "@/components/schedule-planner"
import schedulePlannerCode from "@/components/schedule-planner.tsx?raw"
import { RoomBookingCard } from "@/components/ditherui/room-booking-card"
import roomBookingCardCode from "@/components/ditherui/room-booking-card.tsx?raw"

const bookingSchedulerCode = `import * as React from "react"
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
      className={cn(props.className, "transition-transform duration-150 active:scale-[0.96]")}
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
                      whileTap={!isUnavailable ? { scale: 0.96 } : undefined}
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
            ? \`\${format(selectedDate, "EEE, MMM d")} · \${selectedTime}\`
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

export { BookingScheduler }`

const bookingSchedulerUsageCode = `import { BookingScheduler } from "@/components/booking-scheduler"

export function Example() {
  return <BookingScheduler />
}`

const bookingSchedulerProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const eventCalendarCode = `import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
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
      className={cn(props.className, "transition-transform duration-150 active:scale-[0.96]")}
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

export { EventCalendar }`

const eventCalendarUsageCode = `import { EventCalendar } from "@/components/event-calendar"

export function Example() {
  return <EventCalendar />
}`

const eventCalendarProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const schedulePlannerUsageCode = `import { SchedulePlanner } from "@/components/schedule-planner"

export function Example() {
  return <SchedulePlanner />
}`

const roomBookingUsageCode = `import { RoomBookingCard } from "@/components/ditherui/room-booking-card"

export function Example() {
  return <RoomBookingCard />
}`

export function ScheduleBlocksPage() {
  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Blocks</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Schedule Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Shadcn Schedule Blocks</h1>
        <p className="text-muted-foreground">
          Calendar views for events and bookings — day/week/month grids,
          availability pickers, and booking flows built on shadcn primitives.
        </p>
      </div>

      <ComponentDocSection
        title="Booking Scheduler"
        description="shadcn's Calendar as the base, with the micro-interactions it doesn't ship: a host profile up top (with a pulsing available-now indicator) so you know who you're booking, a crossfade between months, a press-squish on every day cell, a staggered entrance for the time-slot grid, a sliding highlight on the selected slot, and a Book → Booked! confirmation before it resets."
        component="booking-scheduler"
        code={bookingSchedulerCode}
        filename="components/booking-scheduler.tsx"
        usageCode={bookingSchedulerUsageCode}
        props={bookingSchedulerProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <BookingScheduler />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Event Calendar"
        description="The other half of 'calendar views' — an agenda view instead of a booking flow. Days with events get a small dot, picking a day crossfades in its agenda with a staggered entrance, and each event card gets a category color-bar and badge, an attendee stack, and — when there's a location or description — expands in place with a rotating chevron instead of needing a separate dialog."
        component="event-calendar"
        code={eventCalendarCode}
        filename="components/event-calendar.tsx"
        usageCode={eventCalendarUsageCode}
        props={eventCalendarProps}
        renderPreview={() => (
          <div className="w-full max-w-xl">
            <EventCalendar />
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Schedule Planner"
        description="Built on Calendar: pick a day, a duration and a time, then confirm. The duration and time selections share sliding highlights, the time slots stagger in whenever the day changes, and the button swaps to Scheduled! before resetting."
        component="schedule-planner"
        code={schedulePlannerCode}
        filename="components/schedule-planner.tsx"
        usageCode={schedulePlannerUsageCode}
        props={[]}
        renderPreview={() => <SchedulePlanner />}
      />

      <Separator />

      <ComponentDocSection
        title="Room Booking"
        description="A meeting-room booking card. Room, duration and repeat are each a Morph Select — the trigger grows into a grouped, scrollable list with keyboard and type-ahead — and the choices roll up into a live summary line."
        component="room-booking-card"
        code={roomBookingCardCode}
        filename="components/ditherui/room-booking-card.tsx"
        usageCode={roomBookingUsageCode}
        props={[]}
        renderPreview={() => (
          <div className="flex w-full justify-center">
            <RoomBookingCard />
          </div>
        )}
      />
    </div>
  )
}
