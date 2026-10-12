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
import fullCalendarCode from "@/components/full-calendar.tsx?raw"
import { DateRangePicker } from "@/components/date-range-picker"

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
                          "relative z-10 flex h-9 items-center justify-center text-sm transition-colors active:scale-[0.96]",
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
        description="Month and Week live in one sliding-pill toggle; switching between them crossfades, while paging through time (prev/next, Today) slides in the direction you're actually moving. Tapping a day no longer swaps out the whole calendar for a different view — it opens that day's agenda in a modal, list items checking in with a staggered entrance and each one disclosing its location on tap. New event (or Add event inside the modal) slides over to a create form — title, date, time, a category picker with a shared sliding ring, and an optional location — and confirming with Created! returns you to the agenda with the new event slotted in time order. Today breathes a soft pulsing ring, the selected cell's highlight glides between days via a shared layout animation, and the grid fills the full width of its container."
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
