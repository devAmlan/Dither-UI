import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRightIcon, FlameIcon, MoonIcon, SparklesIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { AvatarStack, type AvatarStackItem } from "@/components/ditherui/avatar-stack"
import { ArrowFillButton } from "@/components/ditherui/arrow-fill-button"
import { Switch } from "@/components/ditherui/motion-switch"
import { TextShimmer } from "@/components/ditherui/text-shimmer"

const MEMBERS: AvatarStackItem[] = [
  { name: "Ada Lovelace" },
  { name: "Grace Hopper" },
  { name: "Alan Turing" },
  { name: "Linus Torvalds" },
  { name: "Margaret Hamilton" },
]

type FloatingChip = {
  id: string
  icon: LucideIcon
  label: string
  value: string
  position: string
  delay: number
}

const CHIPS: FloatingChip[] = [
  { id: "growth", icon: MoonIcon, label: "Deep sleep", value: "2h 14m", position: "-left-4 top-10 sm:-left-10", delay: 0 },
  { id: "speed", icon: FlameIcon, label: "Streak", value: "12 nights", position: "-right-3 bottom-12 sm:-right-10", delay: 1.2 },
]

const STAGES = [
  { id: "light-1", weight: 2, tone: "bg-primary/30" },
  { id: "deep-1", weight: 3, tone: "bg-primary" },
  { id: "rem-1", weight: 2, tone: "bg-primary/60" },
  { id: "deep-2", weight: 3, tone: "bg-primary" },
  { id: "rem-2", weight: 2, tone: "bg-primary/60" },
  { id: "light-2", weight: 1, tone: "bg-primary/30" },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 320, damping: 28 } },
}

export type HeroSectionProps = React.ComponentProps<"section">

function HeroSection({ className, ...props }: HeroSectionProps) {
  const reduceMotion = useReducedMotion()
  const [alarmOn, setAlarmOn] = React.useState(true)

  return (
    <section
      data-slot="hero-section"
      className={cn("relative w-full overflow-hidden rounded-2xl border bg-background px-6 py-16 sm:px-10 sm:py-20", className)}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-64 max-w-xl rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left"
        >
          <motion.button
            type="button"
            variants={itemVariants}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/30 bg-linear-to-r from-primary/15 via-primary/5 to-transparent p-1 pr-3 text-xs font-medium text-foreground shadow-[0_0_24px_-6px] shadow-primary/40 outline-none transition-colors hover:border-primary/60 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-primary-foreground">
              <SparklesIcon className="size-3 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              New
            </span>
            <TextShimmer>Smart wake-up is here</TextShimmer>
            <ArrowRightIcon className="size-3.5 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </motion.button>

          <motion.h1 variants={itemVariants} className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Sleep deeper, <span className="text-primary">wake up brighter.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="max-w-md text-base text-muted-foreground text-pretty">
            Lumen learns your nightly rhythm and gently wakes you in your lightest sleep phase — no more groggy mornings.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-2 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <ArrowFillButton className="h-12 gap-5 pl-5 text-sm [&>span:last-child]:size-9">Start free trial</ArrowFillButton>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-3 flex items-center gap-3">
            <AvatarStack items={MEMBERS} max={4} />
            <p className="text-sm text-muted-foreground">
              Trusted by <span className="font-medium text-foreground">40,000+</span> early risers
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 26, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="rounded-2xl border bg-card p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Smart alarm</p>
              <Switch checked={alarmOn} onCheckedChange={setAlarmOn} aria-label="Smart alarm" />
            </div>
            <motion.div animate={{ opacity: alarmOn ? 1 : 0.35 }} transition={{ duration: 0.2 }} className="mt-3">
              <p className="text-5xl font-semibold tracking-tight tabular-nums">
                6:45<span className="ml-1 text-lg font-medium text-muted-foreground">AM</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Wakes you between 6:30 – 7:00</p>
            </motion.div>
            <div className="mt-6 flex h-10 items-center gap-1">
              {STAGES.map((stage, index) => (
                <motion.div
                  key={stage.id}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 22, delay: 0.6 + index * 0.08 }}
                  style={{ flexGrow: stage.weight }}
                  className={cn("h-full origin-left rounded-md", stage.tone)}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>11:10 PM</span>
              <span>Light phase</span>
              <span>6:45 AM</span>
            </div>
          </div>

          {CHIPS.map((chip) => (
            <motion.div
              key={chip.id}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.3, delay: 0.9 },
                scale: { type: "spring", stiffness: 400, damping: 22, delay: 0.9 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
              }}
              className={cn("absolute flex items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-lg", chip.position)}
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <chip.icon className="size-4" />
              </span>
              <span className="text-xs leading-tight">
                <span className="block text-muted-foreground">{chip.label}</span>
                <span className="block font-semibold">{chip.value}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export { HeroSection }
