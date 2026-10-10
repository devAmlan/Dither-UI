import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { MotionCalendar } from "@/components/ditherui/motion-calendar"

const CloseDelayMs = 600

function RollingPart({ text }: { text: string }) {
  return (
    <span className="relative inline-block overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Each part keys on its own text, so only the month, day or year that changed rolls.
function RollingDate({ date }: { date: Date }) {
  return (
    <span className="inline-flex gap-[0.25em]">
      <RollingPart text={format(date, "MMMM")} />
      <span className="inline-flex">
        <RollingPart text={format(date, "do")} />,
      </span>
      <RollingPart text={format(date, "yyyy")} />
    </span>
  )
}

type DatePickerOwnProps = {
  today: Date
  value?: Date
  onValueChange?: (date: Date) => void
  placeholder?: string
  className?: string
}

export type DatePickerProps = DatePickerOwnProps & Omit<React.ComponentProps<typeof Button>, keyof DatePickerOwnProps>

export function DatePicker({
  today,
  value,
  onValueChange,
  placeholder = "Pick a date",
  className,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button {...props}
          variant="outline"
          className={cn(
            "w-60 justify-start gap-2 font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          {value ? <RollingDate date={value} /> : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto rounded-3xl border-0 bg-transparent p-0 shadow-none ring-0">
        <MotionCalendar
          today={today}
          value={value}
          onValueChange={(date) => {
            onValueChange?.(date)
            setTimeout(() => setOpen(false), CloseDelayMs)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
