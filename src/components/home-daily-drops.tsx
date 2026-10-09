import * as React from "react"
import { animate, motion, useInView, useReducedMotion } from "framer-motion"
import { SiX } from "@icons-pack/react-simple-icons"
import { InfinityIcon } from "lucide-react"

import { docsNav } from "@/lib/docs-nav"
import { Section, getVariantCount } from "@/lib/section-descriptions"
import { FutureIncluded, XProfile } from "@/lib/site-links"
import { DitherWaves } from "@/components/dither-waves"
import { MotionButton } from "@/components/ditherui/motion-button"

const COUNT_UP_S = 1.4

const DAILY_CHIP = "+1 every day"

const SHIPPED_SECTIONS = [
  { section: Section.Components, noun: "components", chip: DAILY_CHIP },
  { section: Section.Agents, noun: "AI agent pieces", chip: undefined },
  { section: Section.Blocks, noun: "block pages", chip: DAILY_CHIP },
] as const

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

/** The highlighted "we ship daily, in public" section: the reason to buy now, and to keep the one-time payment in mind. */
export function HomeDailyDrops() {
  const itemsOf = (section: Section) => docsNav.navMain.find((group) => group.title === section)?.items ?? []
  const stats = SHIPPED_SECTIONS.map(({ section, noun, chip }) => {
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
        className="relative overflow-hidden rounded-3xl border border-chart-1/50 bg-card shadow-[0_0_0_1px_var(--chart-1)]"
      >
        <DitherWaves className="text-chart-1 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-chart-1/20 blur-3xl" />

        <div className="relative px-6 py-14 text-center sm:px-12">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-chart-1/40 bg-background/70 px-3 py-1 text-xs font-medium backdrop-blur"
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
            One component. One block.
            <br />
            <span className="text-chart-1">Every single day.</span>
          </motion.h2>

          <motion.p variants={item} className="mx-auto mt-5 max-w-2xl text-lg text-foreground/75 sm:text-xl">
            DitherUI is not a snapshot. We ship a fresh component and a fresh block daily, openly, and you can watch every one land on X.
          </motion.p>

          <motion.ul
            variants={item}
            className="mx-auto mt-10 grid max-w-3xl divide-y divide-chart-1/25 rounded-2xl border border-chart-1/40 bg-background/60 backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {stats.map(({ noun, chip, value, variants }) => (
              <li key={noun} className="relative px-6 py-6">
                <span className="absolute top-4 right-4 rounded-full border border-chart-1/40 bg-chart-1/10 px-2.5 py-0.5 text-xs font-medium tabular-nums">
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
          </motion.ul>

          <motion.p variants={item} className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2.5 text-sm sm:text-base">
            <InfinityIcon className="mt-0.5 size-4 shrink-0 text-chart-1" />
            <span>
              <span className="font-semibold">Pay once, get it all. </span>
              {FutureIncluded}
            </span>
          </motion.p>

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
      </motion.div>
    </section>
  )
}
