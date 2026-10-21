import { motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"

import { DITHER_STACK_TITLE, SectionPath, docsNav } from "@/lib/docs-nav"
import { Section } from "@/lib/section-descriptions"
import { DitherSpotlight } from "@/components/dither-spotlight"
import { SectionPreview } from "@/components/section-previews"

const DitherStackPath = "/dither-stack"

type InsideCard = {
  id: string
  section: Section
  to: string
  noun: string
  heading: string
  blurb: string
  samples: { title: string; url: string }[]
}

const CARDS: InsideCard[] = [
  {
    id: "components",
    section: Section.Components,
    to: SectionPath.Components,
    noun: "components",
    heading: "Components that move",
    blurb: "Buttons, inputs, dialogs and menus with springs and shared highlights already built in.",
    samples: [
      { title: "Switch", url: "/docs/components/switch" },
      { title: "Tabs", url: "/docs/components/tabs" },
    ],
  },
  {
    id: "blocks",
    section: Section.Blocks,
    to: SectionPath.Blocks,
    noun: "block pages",
    heading: "Whole screens, ready to paste",
    blurb: "Real compositions of the components: dashboards, sign-up, schedules and empty states.",
    samples: [
      { title: "Analytics", url: "/docs/blocks/analytics-blocks" },
      { title: "Schedule", url: "/docs/blocks/schedule-blocks" },
    ],
  },
  {
    id: "agents",
    section: Section.Agents,
    to: SectionPath.Agents,
    noun: "AI agent pieces",
    heading: "Interfaces for AI agents",
    blurb: "Chat, tool calls, reasoning and runs: the screens every agent product ends up building.",
    samples: [
      { title: "Prompt Input", url: "/docs/components/prompt-input" },
      { title: "Agent Task List", url: "/docs/components/agent-task-list" },
    ],
  },
  {
    id: "dither",
    section: Section.Dither,
    to: DitherStackPath,
    noun: "dithered pieces",
    heading: "The Dither Stack",
    blurb: "Buttons, loaders, avatars and heroes drawn in ordered dither. Our signature look.",
    samples: [
      { title: "Dither Button", url: "/docs/components/dither-button" },
      { title: "Dither Loader", url: "/docs/components/dither-loader" },
    ],
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

function getSectionCount(section: Section) {
  const title = section === Section.Dither ? DITHER_STACK_TITLE : section
  return docsNav.navMain.find((group) => group.title === title)?.items.length ?? 0
}

/** A sample slot: the component's default preview in a frame, with its name below. Preview only, the whole card is the link. */
function SampleSlot({ title, url }: { title: string; url: string }) {
  return (
    <div className="pointer-events-none">
      <div className="overflow-hidden rounded-xl border bg-background/60 [&>div]:rounded-t-none [&>div]:border-b-0">
        <SectionPreview url={url} />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{title}</p>
    </div>
  )
}

function InsideCardView({ card }: { card: InsideCard }) {
  return (
    <motion.li variants={item} className="h-full">
      <div className="bezel-frame h-full">
        <div className="bezel-surface group relative flex h-full flex-col overflow-hidden focus-within:ring-3 focus-within:ring-ring/50 active:scale-[0.995]">
          <DitherSpotlight className="text-chart-1 opacity-40" />
          <div className="relative flex flex-1 flex-col p-6">
            <p className="text-sm font-medium text-chart-1">{getSectionCount(card.section)} {card.noun}</p>
            <h3 className="mt-1 text-2xl font-semibold">
              <Link to={card.to} className="outline-none after:absolute after:inset-0">{card.heading}</Link>
            </h3>
            <p className="mt-2 text-muted-foreground">{card.blurb}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {card.samples.map((sample) => (
                <SampleSlot key={sample.url} title={sample.title} url={sample.url} />
              ))}
            </div>
            <span className="mt-6 flex items-center gap-1.5 text-sm font-medium text-chart-1">
              Browse all {card.section.toLowerCase()}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

/** The home page's one catalogue section: four cards (Components, Blocks, AI Agents, Dither Stack) with a live preview of two pieces each. */
export function HomeInside() {
  return (
    <section className="mx-auto max-w-screen-2xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-medium text-chart-1">What&apos;s inside</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Everything you need to ship a polished UI.</h2>
      </motion.div>
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-10 grid gap-4 md:grid-cols-2"
      >
        {CARDS.map((card) => (
          <InsideCardView key={card.id} card={card} />
        ))}
      </motion.ul>
    </section>
  )
}
