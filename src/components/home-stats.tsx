import * as React from "react"
import { animate, motion, useInView, useReducedMotion } from "framer-motion"
import { Link } from "@tanstack/react-router"
import { ArrowUpRightIcon } from "lucide-react"

import { docsNav } from "@/lib/docs-nav"
import { Section, sectionBlurbs } from "@/lib/section-descriptions"
import { SectionPreview } from "@/components/section-previews"

const COUNT_UP_S = 1.4

const Stat = [
  { section: Section.Components, to: "/components", noun: "components", preview: "/docs/components/switch" },
  { section: Section.Agents, to: "/ai-agents", noun: "AI agent pieces", preview: "/docs/components/model-selector" },
  { section: Section.Blocks, to: "/blocks", noun: "block pages", preview: "/docs/blocks/empty-state-blocks" },
] as const

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

/** Tracks the pointer over a card as --x/--y so its CSS spotlight can follow. */
function trackSpotlight(event: React.PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`)
}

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

/** The home page's stats row: how many components, AI agent pieces and block pages exist, counting up on scroll and linking to each index. */
export function HomeStats() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 sm:grid-cols-3"
      >
        {Stat.map(({ section, to, noun, preview }) => {
          const count = docsNav.navMain.find((group) => group.title === section)?.items.length ?? 0
          return (
            <motion.li key={section} variants={item}>
              <Link
                to={to}
                onPointerMove={trackSpotlight}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-chart-1/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(240px_circle_at_var(--x,50%)_var(--y,50%),color-mix(in_oklch,var(--chart-1)_16%,transparent),transparent)]"
                />
                <div className="pointer-events-none [&>div]:h-36 [&>div]:bg-transparent">
                  <SectionPreview url={preview} />
                </div>
                <div className="relative flex flex-1 flex-col p-6">
                  <span className="flex items-end justify-between gap-2">
                    <span className="text-6xl leading-none font-semibold tracking-tight text-chart-1 sm:text-7xl">
                      <CountUp value={count} />
                    </span>
                    <ArrowUpRightIcon className="mb-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chart-1" />
                  </span>
                  <span className="mt-4 text-lg font-medium">{section}</span>
                  <span className="text-sm text-chart-1">{noun}</span>
                  <span className="mt-2 text-sm text-muted-foreground">{sectionBlurbs[section]}</span>
                </div>
              </Link>
            </motion.li>
          )
        })}
      </motion.ul>
    </section>
  )
}
