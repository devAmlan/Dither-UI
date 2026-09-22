import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { ComponentDocSection } from "@/components/component-doc-section"
import { FullCalendar } from "@/components/full-calendar"
import { DateRangePicker } from "@/components/date-range-picker"

const fullCalendarCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfToday,
  startOfWeek,
  subMonths,
} from "date-fns"
import { CalendarXIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, MapPinIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"

const CATEGORIES = {
  meeting: { label: "Meeting", dot: "bg-sky-500", chip: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  design: { label: "Design", dot: "bg-violet-500", chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  personal: { label: "Personal", dot: "bg-emerald-500", chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  deadline: { label: "Deadline", dot: "bg-rose-500", chip: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
} as const

type Category = keyof typeof CATEGORIES

type CalendarEvent = {
  id: string
  date: Date
  time: string
  title: string
  category: Category
  location?: string
}

const today = startOfToday()
const WEEKDAY_LABELS = Array.from({ length: 7 }, (_, i) => format(addDays(startOfWeek(today), i), "EEE"))

const EVENTS: CalendarEvent[] = [
  { id: "1", date: addDays(today, -9), time: "10:00 AM", title: "Vendor call", category: "meeting" },
  { id: "2", date: addDays(today, -5), time: "2:00 PM", title: "Design crit", category: "design", location: "Figma · Crit room" },
  { id: "3", date: addDays(today, -3), time: "9:30 AM", title: "1:1 with manager", category: "meeting" },
  { id: "4", date: addDays(today, -1), time: "11:00 AM", title: "Gym", category: "personal" },
  { id: "5", date: today, time: "9:00 AM", title: "Design review", category: "design", location: "Zoom" },
  { id: "6", date: today, time: "1:00 PM", title: "Sprint planning", category: "meeting", location: "Main room" },
  { id: "7", date: today, time: "4:00 PM", title: "Ship Q3 report", category: "deadline" },
  { id: "8", date: addDays(today, 2), time: "3:30 PM", title: "Dentist", category: "personal" },
  { id: "9", date: addDays(today, 4), time: "10:00 AM", title: "Product demo", category: "design", location: "Main stage" },
  { id: "10", date: addDays(today, 4), time: "2:00 PM", title: "Client call", category: "meeting" },
  { id: "11", date: addDays(today, 4), time: "5:00 PM", title: "Grocery run", category: "personal" },
  { id: "12", date: addDays(today, 8), time: "11:59 PM", title: "Invoice due", category: "deadline" },
  { id: "13", date: addDays(today, 13), time: "10:00 AM", title: "Team offsite", category: "personal", location: "Rooftop" },
]

function dateKey(date: Date) {
  return format(date, "yyyy-MM-dd")
}

const eventsByDate = new Map<string, CalendarEvent[]>()
for (const event of EVENTS) {
  const key = dateKey(event.date)
  eventsByDate.set(key, [...(eventsByDate.get(key) ?? []), event])
}

const CHIP_LIMIT = 2

const gridVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -24 }),
}

const agendaContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const agendaItemVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 500, damping: 32 } },
}

function DayCell({
  day,
  events,
  isCurrentPeriod,
  isSelected,
  chipLimit,
  size,
  onSelect,
}: {
  day: Date
  events: CalendarEvent[]
  isCurrentPeriod: boolean
  isSelected: boolean
  chipLimit: number
  size: "month" | "week"
  onSelect: (day: Date) => void
}) {
  const isTodayDate = isToday(day)
  const visibleChips = events.slice(0, chipLimit)
  const overflow = events.length - visibleChips.length

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={format(day, "EEEE, MMMM d, yyyy")}
      onClick={() => onSelect(day)}
      className={cn(
        "group relative flex flex-col gap-1 rounded-lg p-1.5 text-left transition-colors hover:bg-muted/60 active:scale-95",
        isCurrentPeriod ? "text-foreground" : "text-muted-foreground/40",
        size === "month" ? "min-h-16 @[420px]:min-h-24" : "min-h-28 @[420px]:min-h-36"
      )}
    >
      {isSelected && (
        <motion.span
          layoutId="full-calendar-selected-cell"
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className="absolute inset-0 rounded-lg bg-primary/10 ring-1 ring-inset ring-primary/30"
        />
      )}

      <span
        className={cn(
          "relative z-10 flex size-6 items-center justify-center rounded-full text-xs font-medium",
          isTodayDate && "bg-primary text-primary-foreground"
        )}
      >
        {format(day, "d")}
        {isTodayDate && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full ring-2 ring-primary/60"
            animate={{ opacity: [0.7, 0, 0.7], scale: [1, 1.35, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </span>

      {events.length > 0 && (
        <div className="relative z-10 flex gap-0.5 @[420px]:hidden">
          {events.slice(0, 3).map((event) => (
            <span key={event.id} className={cn("size-1 rounded-full", CATEGORIES[event.category].dot)} />
          ))}
        </div>
      )}

      {events.length > 0 && (
        <div className="relative z-10 hidden flex-col gap-0.5 @[420px]:flex">
          {visibleChips.map((event) => (
            <span
              key={event.id}
              className={cn("truncate rounded px-1 py-0.5 text-[10px] font-medium", CATEGORIES[event.category].chip)}
            >
              {event.title}
            </span>
          ))}
          {overflow > 0 && <span className="px-1 text-[10px] text-muted-foreground">+{overflow} more</span>}
        </div>
      )}
    </button>
  )
}

function AgendaItem({ event }: { event: CalendarEvent }) {
  const [open, setOpen] = React.useState(false)
  const category = CATEGORIES[event.category]
  const hasDetails = Boolean(event.location)

  return (
    <motion.div variants={agendaItemVariants} className="overflow-hidden rounded-lg border">
      <button
        type="button"
        disabled={!hasDetails}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors",
          hasDetails ? "cursor-pointer hover:bg-muted/50" : "cursor-default"
        )}
      >
        <span className={cn("size-2 shrink-0 rounded-full", category.dot)} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{event.title}</p>
          <p className="text-xs text-muted-foreground">{event.time}</p>
        </div>
        {hasDetails && (
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="shrink-0 text-muted-foreground"
          >
            <ChevronDownIcon className="size-4" />
          </motion.span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && hasDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="overflow-hidden border-t"
          >
            <p className="flex items-center gap-1.5 px-3 py-2.5 text-xs text-muted-foreground">
              <MapPinIcon className="size-3.5 shrink-0" />
              {event.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

type View = "month" | "week"
const VIEWS: View[] = ["month", "week"]

export type FullCalendarProps = React.ComponentProps<"div">

function FullCalendar({ className, ...props }: FullCalendarProps) {
  const [view, setView] = React.useState<View>("month")
  const [selectedDate, setSelectedDate] = React.useState(today)
  const [direction, setDirection] = React.useState(0)
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const monthDays = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(selectedDate))
    const end = endOfWeek(endOfMonth(selectedDate))
    return eachDayOfInterval({ start, end })
  }, [selectedDate])

  const weekDays = React.useMemo(() => {
    const start = startOfWeek(selectedDate)
    return eachDayOfInterval({ start, end: addDays(start, 6) })
  }, [selectedDate])

  function switchView(next: View) {
    setDirection(0)
    setView(next)
  }

  function selectDay(day: Date) {
    setDirection(day > selectedDate ? 1 : -1)
    setSelectedDate(day)
    if (eventsByDate.has(dateKey(day))) {
      setSheetOpen(true)
    }
  }

  function goPrev() {
    setDirection(-1)
    setSelectedDate((d) => (view === "month" ? subMonths(d, 1) : addDays(d, -7)))
  }

  function goNext() {
    setDirection(1)
    setSelectedDate((d) => (view === "month" ? addMonths(d, 1) : addDays(d, 7)))
  }

  function goToday() {
    setDirection(selectedDate > today ? -1 : selectedDate < today ? 1 : 0)
    setSelectedDate(today)
  }

  const sheetEvents = eventsByDate.get(dateKey(selectedDate)) ?? []

  const title =
    view === "month"
      ? format(startOfMonth(selectedDate), "MMMM yyyy")
      : \`\${format(startOfWeek(selectedDate), "MMM d")} – \${format(endOfWeek(selectedDate), "MMM d, yyyy")}\`

  const contentKey =
    view === "month"
      ? \`month-\${startOfMonth(selectedDate).toDateString()}\`
      : \`week-\${startOfWeek(selectedDate).toDateString()}\`

  return (
    <div
      data-slot="full-calendar"
      className={cn("@container w-full rounded-2xl border bg-background p-4 @lg:p-6", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-semibold tracking-tight">{title}</p>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative inline-flex items-center gap-0.5 rounded-lg bg-muted p-[3px]">
            {VIEWS.map((v) => {
              const active = view === v
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => switchView(v)}
                  className={cn(
                    "relative z-10 rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="full-calendar-view-pill"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      className="absolute inset-0 -z-10 rounded-md bg-background shadow-sm"
                    />
                  )}
                  {v}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <Button type="button" variant="outline" size="sm" onClick={goToday}>
              Today
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Previous" onClick={goPrev}>
              <ChevronLeftIcon className="size-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon-sm" aria-label="Next" onClick={goNext}>
              <ChevronRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {Object.values(CATEGORIES).map((category) => (
          <span key={category.label} className="flex items-center gap-1">
            <span className={cn("size-1.5 rounded-full", category.dot)} />
            {category.label}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-muted-foreground uppercase">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label}>{label}</div>
        ))}
      </div>

      <div className="relative mt-1">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={contentKey}
            custom={direction}
            variants={gridVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="grid grid-cols-7 gap-1"
          >
            {(view === "month" ? monthDays : weekDays).map((day) => (
              <DayCell
                key={dateKey(day)}
                day={day}
                events={eventsByDate.get(dateKey(day)) ?? []}
                isCurrentPeriod={view === "month" ? isSameMonth(day, selectedDate) : true}
                isSelected={isSameDay(day, selectedDate)}
                chipLimit={view === "month" ? CHIP_LIMIT : 4}
                size={view}
                onSelect={selectDay}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>{format(selectedDate, "EEEE, MMMM d")}</SheetTitle>
            <SheetDescription>
              {sheetEvents.length} event{sheetEvents.length === 1 ? "" : "s"}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <motion.div variants={agendaContainerVariants} initial="hidden" animate="visible" className="space-y-2">
              {sheetEvents.length === 0 ? (
                <motion.div variants={agendaItemVariants} className="flex flex-col items-center gap-2 py-12 text-center">
                  <CalendarXIcon className="size-5 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No events scheduled.</p>
                </motion.div>
              ) : (
                sheetEvents.map((event) => <AgendaItem key={event.id} event={event} />)
              )}
            </motion.div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export { FullCalendar }`

const fullCalendarUsageCode = `import { FullCalendar } from "@/components/full-calendar"

export function Example() {
  return <FullCalendar />
}`

const fullCalendarProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

const dateRangePickerCode = `import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  nextFriday,
  startOfMonth,
  startOfToday,
  startOfWeek,
  subMonths,
} from "date-fns"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const today = startOfToday()
const WEEKDAY_LABELS = Array.from({ length: 7 }, (_, i) => format(addDays(startOfWeek(today), i), "EEEEE"))

type Preset = "weekend" | "3nights" | "1week" | "2weeks"

const PRESETS: { id: Preset; label: string }[] = [
  { id: "weekend", label: "Weekend" },
  { id: "3nights", label: "3 nights" },
  { id: "1week", label: "1 week" },
  { id: "2weeks", label: "2 weeks" },
]

function presetRange(preset: Preset): { from: Date; to: Date } {
  if (preset === "weekend") {
    const from = nextFriday(today)
    return { from, to: addDays(from, 2) }
  }
  const nights = preset === "3nights" ? 3 : preset === "1week" ? 7 : 14
  return { from: today, to: addDays(today, nights) }
}

const gridVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -24 }),
}

// The shape reshapes on a quick spring; the color trails a beat behind on a
// slower tween, so a preset switch reads as one thing moving, not several.
const fillTransition = {
  layout: { type: "spring" as const, stiffness: 500, damping: 40 },
  opacity: { duration: 0.45, ease: "easeOut" as const },
}

export type DateRangePickerProps = React.ComponentProps<"div">

function DateRangePicker({ className, ...props }: DateRangePickerProps) {
  const [month, setMonth] = React.useState(() => startOfMonth(today))
  const [direction, setDirection] = React.useState(0)
  const [from, setFrom] = React.useState<Date | null>(today)
  const [to, setTo] = React.useState<Date | null>(addDays(today, 6))
  const [hoverDate, setHoverDate] = React.useState<Date | null>(null)
  const [activePreset, setActivePreset] = React.useState<Preset | null>(null)

  const previewing = Boolean(from && !to && hoverDate)
  const rangeStart = previewing && hoverDate! < from! ? hoverDate : from
  const rangeEnd = previewing ? (hoverDate! < from! ? from : hoverDate) : to

  const weeks = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(month))
    const end = endOfWeek(endOfMonth(month))
    const days = eachDayOfInterval({ start, end })
    const rows: Date[][] = []
    for (let i = 0; i < days.length; i += 7) rows.push(days.slice(i, i + 7))
    return rows
  }, [month])

  function goToMonth(next: Date, dir: number) {
    setDirection(dir)
    setMonth(next)
  }

  function pickDay(day: Date) {
    setActivePreset(null)
    if (!from || (from && to)) {
      setFrom(day)
      setTo(null)
      return
    }
    if (day < from) {
      setTo(from)
      setFrom(day)
    } else {
      setTo(day)
    }
  }

  function applyPreset(preset: Preset) {
    const range = presetRange(preset)
    setFrom(range.from)
    setTo(range.to)
    setActivePreset(preset)
    if (!isSameMonth(range.from, month)) {
      goToMonth(startOfMonth(range.from), range.from > month ? 1 : -1)
    }
  }

  function clearRange() {
    setFrom(null)
    setTo(null)
    setActivePreset(null)
  }

  const nights = from && to ? differenceInCalendarDays(to, from) : null

  return (
    <div
      data-slot="date-range-picker"
      className={cn("w-full max-w-sm rounded-2xl border bg-background p-4", className)}
      {...props}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Trip dates</p>
        <AnimatePresence>
          {nights !== null && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
            >
              {nights} night{nights === 1 ? "" : "s"}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="relative mt-3 grid grid-cols-2 divide-x rounded-xl border">
        <div className="p-3">
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">Check-in</p>
          <p className="mt-0.5 text-sm font-semibold">{from ? format(from, "MMM d") : "Select date"}</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">Check-out</p>
          <p className="mt-0.5 text-sm font-semibold">{to ? format(to, "MMM d") : "Select date"}</p>
        </div>
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className={cn("absolute bottom-0 h-0.5 w-1/2 bg-primary", from && !to ? "left-1/2" : "left-0")}
        />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm font-medium">{format(month, "MMMM yyyy")}</p>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Previous month"
            onClick={() => goToMonth(subMonths(month, 1), -1)}
          >
            <ChevronLeftIcon className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Next month"
            onClick={() => goToMonth(addMonths(month, 1), 1)}
          >
            <ChevronRightIcon className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 text-center text-[10px] font-medium text-muted-foreground uppercase">
        {WEEKDAY_LABELS.map((label, i) => (
          <div key={i}>{label}</div>
        ))}
      </div>

      <div className="relative mt-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={month.toDateString()}
            custom={direction}
            variants={gridVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="grid grid-cols-7"
          >
            {weeks.map((week, rowIndex) => {
              let fillSpan: { startCol: number; endCol: number } | null = null
              if (rangeStart && rangeEnd) {
                const flags = week.map((d) => d >= rangeStart! && d <= rangeEnd!)
                const startCol = flags.indexOf(true)
                if (startCol !== -1) fillSpan = { startCol, endCol: flags.lastIndexOf(true) }
              }

              return (
                <React.Fragment key={rowIndex}>
                  <AnimatePresence>
                    {fillSpan && (
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={fillTransition}
                        style={{
                          gridColumn: \`\${fillSpan.startCol + 1} / \${fillSpan.endCol + 2}\`,
                          gridRow: rowIndex + 1,
                        }}
                        className="pointer-events-none z-0 my-0.5 rounded-full bg-primary/15"
                      />
                    )}
                  </AnimatePresence>

                  {week.map((day, colIndex) => {
                    const inCurrentMonth = isSameMonth(day, month)
                    const isStart = rangeStart ? isSameDay(day, rangeStart) : false
                    const isEnd = rangeEnd ? isSameDay(day, rangeEnd) : false
                    // Solid = an actually committed pick (from/to); a hovered preview day only gets a ring.
                    const isFilledKnob = (from && isSameDay(day, from)) || (to && isSameDay(day, to))
                    const isTodayDate = isToday(day)

                    return (
                      <button
                        key={day.toDateString()}
                        type="button"
                        aria-label={format(day, "EEEE, MMMM d, yyyy")}
                        style={{ gridRow: rowIndex + 1, gridColumn: colIndex + 1 }}
                        onClick={() => pickDay(day)}
                        onMouseEnter={() => setHoverDate(day)}
                        onMouseLeave={() => setHoverDate(null)}
                        className={cn(
                          "relative z-10 flex h-9 items-center justify-center text-sm transition-colors active:scale-90",
                          inCurrentMonth ? "text-foreground" : "text-muted-foreground/30"
                        )}
                      >
                        {(isStart || isEnd) && (
                          <motion.span
                            layoutId={isStart ? "date-range-start-knob" : "date-range-end-knob"}
                            transition={{ type: "spring", stiffness: 500, damping: 35 }}
                            className={cn("absolute inset-1 rounded-full", isFilledKnob ? "bg-primary" : "ring-2 ring-primary")}
                          />
                        )}
                        <span className={cn("relative z-10", isFilledKnob && "text-primary-foreground")}>
                          {format(day, "d")}
                        </span>
                        {isTodayDate && !isStart && !isEnd && (
                          <span className="absolute bottom-1 z-10 size-1 rounded-full bg-primary" />
                        )}
                      </button>
                    )
                  })}
                </React.Fragment>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.id)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
              activePreset === preset.id
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-transparent text-muted-foreground hover:bg-muted"
            )}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={clearRange}
          className="ml-auto text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Clear
        </button>
      </div>
    </div>
  )
}

export { DateRangePicker }`

const dateRangePickerUsageCode = `import { DateRangePicker } from "@/components/date-range-picker"

export function Example() {
  return <DateRangePicker />
}`

const dateRangePickerProps = [
  { name: "className / ...div props", type: 'React.ComponentProps<"div">', default: "—" },
]

export function CalendarBlocksPage() {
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
            <BreadcrumbPage>Calendar Blocks</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Calendar Blocks</h1>
        <p className="text-muted-foreground">
          Scheduling surfaces built on existing components, ready to drop into a page.
        </p>
      </div>

      <ComponentDocSection
        title="Full Calendar"
        description="Month and Week live in one sliding-pill toggle; switching between them crossfades, while paging through time (prev/next, Today) slides in the direction you're actually moving. Tapping a day no longer swaps out the whole calendar for a different view — it opens that day's agenda in a Sheet sliding in from the edge, list items checking in with a staggered entrance and each one disclosing its location on tap. Today breathes a soft pulsing ring, the selected cell's highlight glides between days via a shared layout animation, and the grid fills the full width of its container."
        component="full-calendar"
        code={fullCalendarCode}
        filename="components/full-calendar.tsx"
        usageCode={fullCalendarUsageCode}
        props={fullCalendarProps}
        renderPreview={() => <FullCalendar />}
      />

      <Separator />

      <ComponentDocSection
        title="Date Range Picker"
        description="A booking calendar — tap two days, or take a shortcut like Weekend or 2 weeks. Every preset switch reshapes the same handful of elements instead of swapping them: the two knobs glide to their new days via a shared layout animation, the connecting fill bar (placed with CSS grid-column, not pixel math) reflows on a quick spring, and its color trails a beat behind on a slower tween — so it reads as one continuous move, not four things updating at once. Hovering a day after picking check-in previews the range with a hollow ring before it's committed, and the check-in/check-out underline slides to whichever field is next."
        component="date-range-picker"
        code={dateRangePickerCode}
        filename="components/date-range-picker.tsx"
        usageCode={dateRangePickerUsageCode}
        props={dateRangePickerProps}
        renderPreview={() => <DateRangePicker />}
      />
    </div>
  )
}
