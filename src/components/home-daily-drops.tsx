import * as React from "react"
import { animate, motion, useInView, useReducedMotion } from "motion/react"
import { SiX } from "@icons-pack/react-simple-icons"
import { InfinityIcon } from "lucide-react"

import { docsNav } from "@/lib/docs-nav"
import { Section, getVariantCount } from "@/lib/section-descriptions"
import { PreLaunch } from "@/lib/launch-flags"
import { FutureIncluded, XProfile } from "@/lib/site-links"
import { DitherWaves } from "@/components/dither-waves"
import { MotionButton } from "@/components/ditherui/motion-button"

const COUNT_UP_S = 1.4

const WEEKLY_CHIP = "New every week"

const SHIPPED_SECTIONS = [
  { section: Section.Components, noun: "components", chip: WEEKLY_CHIP },
  { section: Section.Agents, noun: "AI agent pieces", chip: undefined },
  { section: Section.Blocks, noun: "block pages", chip: WEEKLY_CHIP },
] as const

// PRE-LAUNCH: the AI Agents section is hidden, so it is not counted. See LAUNCH-LOG.md.
const VisibleShippedSections = PreLaunch ? SHIPPED_SECTIONS.filter(({ section }) => section !== Section.Agents) : SHIPPED_SECTIONS

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

function CountUp({ value }: { value: number }) {
  const reduceMotion = useReducedMotion()
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [shown, setShown] = React.useState(0)

  React.useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: reduceMotion ? 0 : COUNT_UP_S, ease: "easeOut", onUpdate: (latest) => setShown(Math.round(latest)) })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return <span ref={ref} className="tabular-nums">{shown}</span>
}

/** The highlighted "we ship weekly, in public" section: the reason to buy now, and to keep the one-time payment in mind. */
export function HomeDailyDrops() {
  const itemsOf = (section: Section) => docsNav.navMain.find((group) => group.title === section)?.items ?? []
  const stats = VisibleShippedSections.map(({ section, noun, chip }) => {
    const items = itemsOf(section)
    return { noun, chip, value: items.length, variants: items.reduce((sum, entry) => sum + getVariantCount(entry.url), 0) }
  })

  return (
    <section className="mx-auto max-w-screen-2xl px-4 py-16">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="bezel-frame"
      >
        <div className="bezel-surface overflow-hidden">
        <DitherWaves className="text-chart-1 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-chart-1/20 blur-3xl" />

        <div className="relative px-6 py-14 text-center sm:px-12">
          <motion.span
            variants={item}
            className="bezel-chip inline-flex items-center gap-2 rounded-full! px-3 py-1 text-xs font-medium"
          >
            <span className="relative flex size-2">
              <motion.span
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                className="absolute inline-flex size-full rounded-full bg-chart-1"
              />
              <span className="relative inline-flex size-2 rounded-full bg-chart-1" />
            </span>
            Building in public
          </motion.span>

          <motion.h2 variants={item} className="mx-auto mt-5 max-w-3xl text-4xl font-semibold sm:text-6xl">
            New drops
            <br />
            <span className="text-chart-1">every single week.</span>
          </motion.h2>

          <motion.p variants={item} className="mx-auto mt-5 max-w-2xl text-lg text-foreground/75 sm:text-xl">
            DitherUI is not a snapshot. New drops land every week, a fresh component and a fresh block, shipped openly. Watch every one arrive on X.
          </motion.p>

          <motion.div variants={item} className="bezel-frame mx-auto mt-10 max-w-3xl">
          <ul className="bezel-surface grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map(({ noun, chip, value, variants }) => (
              <li key={noun} className="relative px-6 py-6">
                <span className="bezel-chip absolute top-4 right-4 rounded-full! px-2.5 py-0.5 text-xs font-medium tabular-nums">
                  {variants} variants
                </span>
                <p className="text-5xl font-semibold tracking-tight text-chart-1">
                  <CountUp value={value} />
                </p>
                <p className="mt-2 font-medium">{noun}</p>
                <p className="mt-2 h-6">
                  {chip && <span className="rounded-full bg-chart-1/15 px-2.5 py-0.5 text-xs font-medium text-chart-1">{chip}</span>}
                </p>
              </li>
            ))}
          </ul>
          </motion.div>

          {/* PRE-LAUNCH: no payment promise. See LAUNCH-LOG.md. */}
          {!PreLaunch && (
            <motion.p variants={item} className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2.5 text-sm sm:text-base">
              <InfinityIcon className="mt-0.5 size-4 shrink-0 text-chart-1" />
              <span>
                <span className="font-semibold">Pay once, get it all. </span>
                {FutureIncluded}
              </span>
            </motion.p>
          )}

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <MotionButton
              ripple
              className="h-12 gap-2.5 rounded-xl bg-chart-1 px-7 text-base font-semibold text-black hover:bg-chart-1/85 [&_svg]:size-4"
              onClick={() => window.open(XProfile.url, "_blank", "noopener,noreferrer")}
            >
              <SiX /> Follow @{XProfile.handle} on X
            </MotionButton>
          </motion.div>
        </div>
        </div>
      </motion.div>
    </section>
  )
}
