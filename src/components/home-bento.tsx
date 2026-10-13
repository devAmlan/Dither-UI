import { motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { SectionPath, docsNav } from "@/lib/docs-nav"
import { isHiddenPreLaunch, PreLaunch } from "@/lib/launch-flags"
import { Section } from "@/lib/section-descriptions"
import { DitherSpotlight } from "@/components/dither-spotlight"
import { SectionPreview } from "@/components/section-previews"

type Tile = { title: string; url: string; className?: string }

type BentoSection = {
  section: Section
  to: string
  eyebrowNoun: string
  heading: string
  blurb: string
  tiles: Tile[]
}

const Wide = "lg:col-span-2"
const Tall = "lg:row-span-2"
const Feature = "lg:col-span-2 lg:row-span-2"

// Four columns on lg; each list below fills a 4x2 grid exactly.
const SECTIONS: BentoSection[] = [
  {
    section: Section.Components,
    to: SectionPath.Components,
    eyebrowNoun: "components",
    heading: "Components that move.",
    blurb: "Every primitive ships with springs, shared highlights and micro-interactions already built in.",
    tiles: [
      { title: "Command Menu", url: "/docs/components/command-menu", className: Wide },
      { title: "Calendar", url: "/docs/components/calendar", className: Tall },
      { title: "Multi Select", url: "/docs/components/multi-select" },
      { title: "Accordion", url: "/docs/components/accordion" },
      { title: "Switch", url: "/docs/components/switch" },
      { title: "Tabs", url: "/docs/components/tabs" },
    ],
  },
  {
    section: Section.Agents,
    to: SectionPath.Agents,
    eyebrowNoun: "AI agent pieces",
    heading: "Interfaces for AI agents.",
    blurb: "Chat, tool calls, reasoning and runs: the screens every agent product ends up building, done.",
    tiles: [
      { title: "Agent Flow", url: "/docs/components/agent-flow", className: Feature },
      { title: "Prompt Input", url: "/docs/components/prompt-input", className: Wide },
      { title: "Agent Task List", url: "/docs/components/agent-task-list" },
      { title: "Model Selector", url: "/docs/components/model-selector" },
    ],
  },
  {
    section: Section.Blocks,
    to: SectionPath.Blocks,
    eyebrowNoun: "block pages",
    heading: "Whole screens, ready to paste.",
    blurb: "Real compositions of the components: dashboards, sign-up, schedules and empty states.",
    tiles: [
      { title: "Dashboard", url: "/docs/blocks/dashboard-blocks", className: Feature },
      { title: "Auth", url: "/docs/blocks/auth-blocks" },
      { title: "Cards", url: "/docs/blocks/card-blocks" },
      { title: "Schedule", url: "/docs/blocks/schedule-blocks" },
      { title: "Empty States", url: "/docs/blocks/empty-state-blocks" },
    ],
  },
]

// PRE-LAUNCH: no AI Agents section, and no tile that links to a hidden page. See LAUNCH-LOG.md.
const VisibleSections = PreLaunch
  ? SECTIONS.filter((s) => s.section !== Section.Agents).map((s) => ({ ...s, tiles: s.tiles.filter((tile) => !isHiddenPreLaunch(tile.url)) }))
  : SECTIONS

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

function BentoTile({ tile }: { tile: Tile }) {
  return (
    <motion.li variants={item} className={cn("min-h-60", tile.className)}>
      <div className="bezel-frame h-full">
      <Link
        to={tile.url}
        className="bezel-surface group relative flex h-full flex-col overflow-hidden focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99]"
      >
        <DitherSpotlight className="text-chart-1 opacity-60" />
        {/* Preview only: the landing page never shows source, and the tile is one big link so the demo itself is not interactive. */}
        <div className="pointer-events-none relative min-h-0 flex-1 overflow-hidden [&>div]:h-full [&>div]:rounded-none [&>div]:border-0 [&>div]:bg-transparent">
          <SectionPreview url={tile.url} />
        </div>
        {/* Fixed height and shrink-0, so a tall preview can never squeeze the footer: every card's footer is identical. */}
        <div className="relative flex h-12 shrink-0 items-center justify-between border-t bg-card/80 px-4 backdrop-blur">
          <span className="truncate text-sm font-medium">{tile.title}</span>
          <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chart-1" />
        </div>
      </Link>
      </div>
    </motion.li>
  )
}

/** The landing page's three catalogue sections (Components, AI Agents, Blocks), each a bento grid of live previews linking to the docs. */
export function HomeBento() {
  return (
    <>
      {VisibleSections.map((s) => {
        const count = docsNav.navMain.find((group) => group.title === s.section)?.items.length ?? 0
        return (
          <section key={s.section} className="mx-auto max-w-screen-2xl px-4 py-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              className="flex flex-wrap items-end justify-between gap-4"
            >
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-chart-1">
                  {count} {s.eyebrowNoun}
                </p>
                <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">{s.heading}</h2>
                <p className="mt-3 text-lg text-muted-foreground">{s.blurb}</p>
              </div>
              <Link to={s.to} className="group flex items-center gap-1.5 text-sm font-medium text-chart-1">
                Browse all {s.section.toLowerCase()}
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.ul
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-8 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {s.tiles.map((tile) => (
                <BentoTile key={tile.url} tile={tile} />
              ))}
            </motion.ul>
          </section>
        )
      })}
    </>
  )
}
