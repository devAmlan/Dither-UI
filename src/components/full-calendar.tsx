import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  addDays,
  addMinutes,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parse,
  startOfDay,
  startOfMonth,
  startOfToday,
  startOfWeek,
  subMonths,
} from "date-fns"
import { ArrowLeftIcon, CalendarXIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, MapPinIcon, MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ditherui/motion-date-picker"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ActionSwapButton } from "@/components/ditherui/action-swap-button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ditherui/motion-dialog"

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

const TIME_FORMAT = "h:mm a"

// Minutes after midnight on a given day -> "9:00 AM"
function formatTime(day: Date, minutes: number) {
  return format(addMinutes(startOfDay(day), minutes), TIME_FORMAT)
}

function buildEventsByDate(events: CalendarEvent[]) {
  const byDate = new Map<string, CalendarEvent[]>()
  for (const event of events) {
    const key = dateKey(event.date)
    byDate.set(key, [...(byDate.get(key) ?? []), event])
  }
  // Keep each day's agenda in clock order, whatever order events were created in.
  for (const [key, list] of byDate) {
    byDate.set(key, [...list].sort((a, b) => parse(a.time, TIME_FORMAT, a.date).getTime() - parse(b.time, TIME_FORMAT, b.date).getTime()))
  }
  return byDate
}

const Pane = { Agenda: "agenda", Create: "create" } as const
type Pane = (typeof Pane)[keyof typeof Pane]

const CONFIRM_CLOSE_MS = 900
const DEFAULT_MINUTES = 9 * 60
const TIME_STEP_MINUTES = 15
const MINUTES_PER_DAY = 24 * 60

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

type TimeStepperProps = { day: Date; minutes: number; onChange: (minutes: number) => void }

// Steps a time in 15-minute increments; the label rolls up or down in the direction you step.
function TimeStepper({ day, minutes, onChange }: TimeStepperProps) {
  const [direction, setDirection] = React.useState(1)
  const label = formatTime(day, minutes)

  function step(delta: number) {
    setDirection(delta)
    onChange((minutes + delta * TIME_STEP_MINUTES + MINUTES_PER_DAY) % MINUTES_PER_DAY)
  }

  return (
    <div className="flex h-8 items-center justify-between rounded-lg border bg-transparent px-1 dark:bg-input/30">
      <Button type="button" variant="ghost" size="icon-xs" aria-label="Earlier" onClick={() => step(-1)} className="active:scale-90">
        <MinusIcon />
      </Button>
      <span className="relative inline-block overflow-hidden text-sm tabular-nums">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.span
            key={label}
            custom={direction}
            variants={{
              enter: (d: number) => ({ y: d * 14, opacity: 0 }),
              center: { y: 0, opacity: 1 },
              exit: (d: number) => ({ y: d * -14, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="inline-block"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
      <Button type="button" variant="ghost" size="icon-xs" aria-label="Later" onClick={() => step(1)} className="active:scale-90">
        <PlusIcon />
      </Button>
    </div>
  )
}

type CreateEventFormProps = {
  initialDate: Date
  onCreate: (event: CalendarEvent) => void
  onBack: () => void
}

function CreateEventForm({ initialDate, onCreate, onBack }: CreateEventFormProps) {
  const [title, setTitle] = React.useState("")
  const [date, setDate] = React.useState(initialDate)
  const [minutes, setMinutes] = React.useState(DEFAULT_MINUTES)
  const [category, setCategory] = React.useState<Category>("meeting")
  const [location, setLocation] = React.useState("")

  const canCreate = title.trim() !== ""

  function handleCreate() {
    setTimeout(() => {
      onCreate({
        id: crypto.randomUUID(),
        date: startOfDay(date),
        time: formatTime(date, minutes),
        title: title.trim(),
        category,
        location: location.trim() || undefined,
      })
    }, CONFIRM_CLOSE_MS)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="event-title">Title</Label>
        <Input id="event-title" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Design review" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label>Date</Label>
          <DatePicker today={today} value={date} onValueChange={setDate} className="h-8 w-full" />
        </div>
        <div className="space-y-1.5">
          <Label>Time</Label>
          <TimeStepper day={date} minutes={minutes} onChange={setMinutes} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Category</Label>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(CATEGORIES) as Category[]).map((key) => {
            const item = CATEGORIES[key]
            const active = category === key
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(key)}
                className="relative flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:bg-muted/50 active:scale-[0.98]"
              >
                {active && (
                  <motion.span
                    layoutId="full-calendar-category-ring"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    className="pointer-events-none absolute -inset-px rounded-lg ring-2 ring-primary"
                  />
                )}
                <span className={cn("size-2 rounded-full", item.dot)} />
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="event-location">Location (optional)</Label>
        <Input id="event-location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Zoom, Main room…" />
      </div>

      <div className="flex justify-between gap-2 pt-1">
        <Button type="button" variant="ghost" onClick={onBack}>
          <ArrowLeftIcon /> Back
        </Button>
        <ActionSwapButton
          mode="pulse"
          idleLabel="Create event"
          activeLabel="Created!"
          idleIcon={<PlusIcon className="size-4" />}
          activeIcon={<CheckIcon className="size-4" />}
          resetAfter={1100}
          disabled={!canCreate}
          onClick={handleCreate}
        />
      </div>
    </div>
  )
}

type View = "month" | "week"
const VIEWS: View[] = ["month", "week"]

export type FullCalendarProps = React.ComponentProps<"div">

function FullCalendar({ className, ...props }: FullCalendarProps) {
  const [view, setView] = React.useState<View>("month")
  const [selectedDate, setSelectedDate] = React.useState(today)
  const [direction, setDirection] = React.useState(0)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [pane, setPane] = React.useState<Pane>(Pane.Agenda)
  const [events, setEvents] = React.useState(EVENTS)
  const eventsByDate = React.useMemo(() => buildEventsByDate(events), [events])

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
    openDialog(Pane.Agenda)
  }

  function openDialog(next: Pane) {
    setPane(next)
    setDialogOpen(true)
  }

  function handleCreate(event: CalendarEvent) {
    setEvents((prev) => [...prev, event])
    setDirection(event.date > selectedDate ? 1 : -1)
    setSelectedDate(event.date)
    setPane(Pane.Agenda)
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

  const dayEvents = eventsByDate.get(dateKey(selectedDate)) ?? []

  const title =
    view === "month"
      ? format(startOfMonth(selectedDate), "MMMM yyyy")
      : `${format(startOfWeek(selectedDate), "MMM d")} – ${format(endOfWeek(selectedDate), "MMM d, yyyy")}`

  const contentKey =
    view === "month"
      ? `month-${startOfMonth(selectedDate).toDateString()}`
      : `week-${startOfWeek(selectedDate).toDateString()}`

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
            <Button type="button" size="sm" onClick={() => openDialog(Pane.Create)} className="active:scale-95">
              <PlusIcon /> New event
            </Button>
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

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <AnimatePresence mode="wait" initial={false}>
            {pane === Pane.Agenda ? (
              <motion.div
                key={Pane.Agenda}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                <DialogHeader>
                  <DialogTitle>{format(selectedDate, "EEEE, MMMM d")}</DialogTitle>
                  <DialogDescription>
                    {dayEvents.length} event{dayEvents.length === 1 ? "" : "s"}
                  </DialogDescription>
                </DialogHeader>

                <div className="max-h-[50vh] overflow-y-auto">
                  <motion.div variants={agendaContainerVariants} initial="hidden" animate="visible" className="space-y-2">
                    {dayEvents.length === 0 ? (
                      <motion.div variants={agendaItemVariants} className="flex flex-col items-center gap-2 py-10 text-center">
                        <CalendarXIcon className="size-5 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">No events scheduled.</p>
                      </motion.div>
                    ) : (
                      dayEvents.map((event) => <AgendaItem key={event.id} event={event} />)
                    )}
                  </motion.div>
                </div>

                <Button type="button" variant="outline" className="w-full active:scale-[0.98]" onClick={() => setPane(Pane.Create)}>
                  <PlusIcon /> Add event
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key={Pane.Create}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                <DialogHeader>
                  <DialogTitle>New event</DialogTitle>
                  <DialogDescription>Add something to your calendar.</DialogDescription>
                </DialogHeader>
                <CreateEventForm initialDate={selectedDate} onCreate={handleCreate} onBack={() => setPane(Pane.Agenda)} />
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export { FullCalendar }
