import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BellIcon,
  BookOpenIcon,
  BriefcaseIcon,
  CalendarIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  EyeIcon,
  HeartPulseIcon,
  ListTodoIcon,
  PlusIcon,
  RocketIcon,
  SquarePenIcon,
  TargetIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ditherui/motion-tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ditherui/motion-dropdown-menu"

/* ----------------------------------------------------------------- data */

const Category = { All: "all", Health: "health", Career: "career", Growth: "growth" } as const
type Category = (typeof Category)[keyof typeof Category]
const CATEGORIES = Object.values(Category)

const Tone = { Rose: "rose", Sky: "sky", Emerald: "emerald", Amber: "amber", Violet: "violet" } as const
type Tone = (typeof Tone)[keyof typeof Tone]

// Full class names so Tailwind can see them.
const TONES: Record<Tone, { chip: string; text: string; bar: string; wash: string }> = {
  rose: { chip: "bg-rose-500/10 text-rose-600 dark:text-rose-400", text: "text-rose-600 dark:text-rose-400", bar: "bg-rose-500/60", wash: "bg-rose-500/10" },
  sky: { chip: "bg-sky-500/10 text-sky-600 dark:text-sky-400", text: "text-sky-600 dark:text-sky-400", bar: "bg-sky-500/60", wash: "bg-sky-500/10" },
  emerald: { chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", text: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500/60", wash: "bg-emerald-500/10" },
  amber: { chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400", text: "text-amber-600 dark:text-amber-400", bar: "bg-amber-500/60", wash: "bg-amber-500/10" },
  violet: { chip: "bg-violet-500/10 text-violet-600 dark:text-violet-400", text: "text-violet-600 dark:text-violet-400", bar: "bg-violet-500/60", wash: "bg-violet-500/10" },
}

const QUARTERS = ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026"]



const TARGETS = [
  {
    title: "Health & Longevity",
    sub: "Physical pillar",
    category: Category.Health,
    tone: Tone.Rose,
    icon: HeartPulseIcon,
    percent: 78,
    caption: "VO2 Max target",
    weeks: [
      [8, 9, 7, 11, 10, 13, 12, 15, 14, 18],
      [6, 8, 9, 8, 12, 11, 14, 16, 15, 17],
      [9, 7, 10, 12, 11, 14, 13, 17, 19, 18],
    ],
  },
  {
    title: "Financial Freedom",
    sub: "Wealth pillar",
    category: Category.Career,
    tone: Tone.Emerald,
    icon: BriefcaseIcon,
    percent: 45,
    caption: "Portfolio growth",
    weeks: [[4, 6, 5, 8, 7, 9, 12, 10, 14, 13, 16, 15, 19, 17, 21, 20]],
  },
  {
    title: "Learn Spanish",
    sub: "Mind pillar",
    category: Category.Growth,
    tone: Tone.Violet,
    icon: BookOpenIcon,
    percent: 62,
    caption: "Conversation hours",
    weeks: [[5, 6, 6, 8, 9, 9, 11, 12, 13, 15]],
  },
]

const PILLARS = [
  { name: "Health", sub: "2 active goals", grade: "A+", tone: Tone.Rose, icon: HeartPulseIcon },
  { name: "Career", sub: "1 active goal", grade: "B+", tone: Tone.Sky, icon: BriefcaseIcon },
  { name: "Relationships", sub: "Focus area", grade: "A-", tone: Tone.Amber, icon: UsersIcon },
  { name: "Growth", sub: "0 active goals", grade: "B-", tone: Tone.Emerald, icon: TrendingUpIcon },
]

const STATS = [
  { value: "2", label: "Active goals", tone: Tone.Sky, icon: TargetIcon },
  { value: "4", label: "Completed tasks", tone: Tone.Emerald, icon: ListTodoIcon },
  { value: "3", label: "Total pillars", tone: Tone.Violet, icon: HeartPulseIcon },
  { value: "78%", label: "Avg. progress", tone: Tone.Amber, icon: TrendingUpIcon },
]

const VISIONS = [
  { title: "Build My Dream Career", body: "Build a top 1% career in UI/UX design and development, working on meaningful projects.", status: "In progress", when: "Q4 2026", tone: Tone.Sky, icon: RocketIcon },
  { title: "Be 1% Better Every Day", body: "Stay fit, build a consistent workout routine, eat clean, and have more energy for the things I love.", status: "Planned", when: "2029", tone: Tone.Violet, icon: BookOpenIcon },
  { title: "Financial Freedom", body: "Grow multiple income streams, invest wisely, and reach financial freedom within five years.", status: "In progress", when: "Q4 2026", tone: Tone.Emerald, icon: BriefcaseIcon },
]

const SPRING = { type: "spring", stiffness: 400, damping: 30 } as const

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }
const itemVariants = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: SPRING } }

/** Pure: maps values onto a width×height viewBox, higher value = higher on screen. */
function buildLinePath(values: number[], width: number, height: number) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = max - min || 1
  return values
    .map((value, i) => {
      const x = (i / (values.length - 1)) * width
      const y = height - ((value - min) / range) * (height - 4) - 2
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(" ")
}

/* ----------------------------------------------------------------- hero */

function Mountains() {
  const layer = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { ...SPRING, delay: 0.15 + i * 0.12 },
  })
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMaxYMax slice" className="absolute inset-y-0 right-0 h-full w-3/4 @2xl:w-3/5" aria-hidden>
      <motion.circle
        cx={300}
        cy={52}
        r={20}
        className="fill-amber-400/60"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path d="M120 200 L220 70 L270 120 L320 40 L400 130 L400 200Z" className="fill-sky-500/20" {...layer(0)} />
      <motion.path d="M320 40 L345 78 L330 72 L320 84 L308 70 L296 78Z" className="fill-white/80" {...layer(1)} />
      <motion.path d="M60 200 L170 100 L230 160 L300 90 L400 200Z" className="fill-violet-500/25" {...layer(2)} />
      <motion.path d="M200 200 L290 140 L340 175 L400 130 L400 200Z" className="fill-emerald-500/35" {...layer(3)} />
    </svg>
  )
}

/* --------------------------------------------------------------- charts */

function TargetChart({ values, bars, tone }: { values: number[]; bars: boolean; tone: Tone }) {
  if (bars) {
    const max = Math.max(...values)
    return (
      <div className="flex h-12 items-end gap-0.5">
        {values.map((value, i) => (
          <motion.span
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${(value / max) * 100}%` }}
            transition={{ ...SPRING, delay: i * 0.025 }}
            className={cn("flex-1 rounded-t-sm", TONES[tone].bar)}
          />
        ))}
      </div>
    )
  }
  return (
    <svg viewBox="0 0 100 36" preserveAspectRatio="none" className={cn("h-12 w-full overflow-visible", TONES[tone].text)} aria-hidden>
      <motion.path
        d={buildLinePath(values, 100, 36)}
        fill="none"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-current"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </svg>
  )
}

function TargetCard({ target }: { target: (typeof TARGETS)[number] }) {
  const [week, setWeek] = React.useState(0)
  const Icon = target.icon
  const isBars = target.weeks.length === 1 && target.category === Category.Career

  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={SPRING} className="space-y-3 rounded-xl border bg-card p-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold">{target.title}</p>
          <p className="text-[10px] tracking-wide text-muted-foreground uppercase">{target.sub}</p>
        </div>
        <span className={cn("flex size-6 items-center justify-center rounded-md", TONES[target.tone].chip)}><Icon className="size-3.5" /></span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className={cn("text-2xl font-semibold tabular-nums", TONES[target.tone].text)}>{target.percent}%</p>
          <p className="text-[10px] text-muted-foreground">{target.caption}</p>
        </div>
        {target.weeks.length > 1 && (
          <div className="flex gap-0.5 rounded-md bg-muted p-0.5">
            {target.weeks.map((_, i) => (
              <button key={i} type="button" onClick={() => setWeek(i)} className={cn("relative rounded px-1.5 py-0.5 text-[9px] transition-colors", week === i ? "text-primary-foreground" : "text-muted-foreground")}>
                {week === i && <motion.span layoutId={`hearth-week-${target.title}`} transition={SPRING} className="absolute inset-0 rounded bg-primary" />}
                <span className="relative">W{i + 1}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={week} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          <TargetChart values={target.weeks[week]} bars={isBars} tone={target.tone} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

/* ------------------------------------------------------------ dashboard */

export type HearthDashboardProps = React.ComponentProps<"div">

function HearthDashboard({ className, ...props }: HearthDashboardProps) {
  const [filter, setFilter] = React.useState<Category>(Category.All)
  const [quarter, setQuarter] = React.useState(QUARTERS[2])
  const targets = filter === Category.All ? TARGETS : TARGETS.filter((t) => t.category === filter)

  return (
    <div data-slot="hearth-dashboard" className={cn("@container flex w-full max-w-6xl overflow-hidden rounded-2xl border bg-background font-mono", className)} {...props}>
      <main className="min-w-0 flex-1 space-y-4 p-4 @3xl:p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            <ChevronLeftIcon className="size-3" /> Goals
          </span>
          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="icon-sm"><BellIcon /></Button>
            <Button type="button" size="sm"><SquarePenIcon /> New</Button>
          </div>
        </div>

        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={SPRING} className="relative overflow-hidden rounded-2xl border bg-muted/30">
          <Mountains />
          <div className="relative space-y-3 p-5 @2xl:p-6">
            <p className="text-[10px] font-medium tracking-widest text-sky-600 uppercase dark:text-sky-400">Welcome back</p>
            <h2 className="text-2xl font-semibold tracking-tight">Life Goals</h2>
            <p className="max-w-52 text-xs text-muted-foreground">Strategic alignment and quarterly targets.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button type="button" size="sm"><PlusIcon /> New Goal</Button>
              <Button type="button" variant="outline" size="sm"><EyeIcon /> Vision Board</Button>
            </div>
          </div>
        </motion.section>

        <div className="flex items-center justify-between gap-3">
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <Tabs className="w-max" value={filter} onValueChange={(next) => setFilter(next as Category)}>
              <TabsList variant="morph">
                {CATEGORIES.map((item) => (
                  <TabsTrigger key={item} value={item} className="px-3 text-xs capitalize">
                    {item === Category.All ? "All Goals" : item}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm" className="shrink-0">
                <CalendarIcon /> {quarter} <ChevronDownIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {QUARTERS.map((q) => (
                <DropdownMenuItem key={q} onSelect={() => setQuarter(q)}>{q}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="grid gap-4 @4xl:grid-cols-[1fr_15rem]">
          <div className="min-w-0 space-y-4">
            <section className="space-y-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold"><TargetIcon className="size-3.5" /> Active Targets</h3>
              <motion.div layout className="grid gap-3 @2xl:grid-cols-2">
                <AnimatePresence mode="popLayout" initial={false}>
                  {targets.map((target) => <TargetCard key={target.title} target={target} />)}
                </AnimatePresence>
              </motion.div>
            </section>

            <section className="space-y-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold"><EyeIcon className="size-3.5" /> Vision Board</h3>
              <motion.div variants={listVariants} initial="hidden" animate="visible" className="grid gap-3 @2xl:grid-cols-3">
                {VISIONS.map((vision) => {
                  const Icon = vision.icon
                  return (
                    <motion.div key={vision.title} variants={itemVariants} whileHover={{ y: -3 }} className="space-y-2 rounded-xl border bg-card p-2.5">
                      <div className={cn("flex h-20 items-center justify-center rounded-lg", TONES[vision.tone].chip)}>
                        <Icon className="size-8" />
                      </div>
                      <p className="text-xs font-semibold">{vision.title}</p>
                      <p className="line-clamp-3 text-[10px] text-muted-foreground">{vision.body}</p>
                      <p className="flex justify-between text-[10px] text-muted-foreground">
                        <span>{vision.status}</span>
                        <span>{vision.when}</span>
                      </p>
                    </motion.div>
                  )
                })}
              </motion.div>
            </section>
          </div>

          <div className="space-y-4">
            <section className="space-y-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold"><HeartPulseIcon className="size-3.5" /> Life Pillars</h3>
              <motion.div variants={listVariants} initial="hidden" animate="visible" className="space-y-1 rounded-xl border bg-card p-1.5">
                {PILLARS.map(({ name, sub, grade, tone, icon: Icon }) => (
                  <motion.div key={name} variants={itemVariants} whileHover={{ x: 3 }} className="flex items-center gap-2 rounded-lg p-2 hover:bg-muted/60">
                    <span className={cn("flex size-7 items-center justify-center rounded-md", TONES[tone].chip)}><Icon className="size-3.5" /></span>
                    <div className="min-w-0 flex-1 leading-tight">
                      <p className="text-xs font-medium">{name}</p>
                      <p className="text-[10px] text-muted-foreground">{sub}</p>
                    </div>
                    <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-medium", TONES[tone].chip)}>{grade}</span>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            <section className="space-y-2">
              <h3 className="text-xs font-semibold">Quick Stats</h3>
              <motion.div variants={listVariants} initial="hidden" animate="visible" className="grid grid-cols-2 gap-2">
                {STATS.map(({ value, label, tone, icon: Icon }) => (
                  <motion.div key={label} variants={itemVariants} className="flex items-center gap-2 rounded-xl border bg-card p-2">
                    <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-md", TONES[tone].chip)}><Icon className="size-3.5" /></span>
                    <div className="leading-tight">
                      <p className="text-sm font-semibold tabular-nums">{value}</p>
                      <p className="text-[9px] text-muted-foreground">{label}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

export { HearthDashboard }
