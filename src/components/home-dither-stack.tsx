import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"

import { DITHER_STACK_TITLE, docsNav } from "@/lib/docs-nav"
import { SectionPreview } from "@/components/section-previews"

const FEATURED_COUNT = 6

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 26 } },
} as const

/** The home page's second section: live previews of the Dither Stack pieces, each linking to its docs page. */
export function HomeDitherStack() {
  const items = docsNav.navMain.find((group) => group.title === DITHER_STACK_TITLE)?.items.slice(0, FEATURED_COUNT) ?? []

  return (
    <section className="relative mx-auto max-w-screen-2xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className="max-w-2xl"
      >
        <p className="text-sm font-medium text-chart-1">The Dither Stack</p>
        <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Pixels with a pulse.</h2>
        <p className="mt-3 text-lg text-muted-foreground">
          Buttons, loaders, avatars and heroes drawn in ordered dither, each one alive. Hover, click and watch them move.
        </p>
      </motion.div>

      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((entry) => (
          <motion.li key={entry.url} variants={item} className="h-full">
            <div className="bezel-frame h-full">
            <div className="bezel-surface group relative flex h-full flex-col overflow-hidden transition-colors focus-within:ring-3 focus-within:ring-ring/50">
              <SectionPreview url={entry.url} />
              <div className="flex flex-1 flex-col p-4">
                <span className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-medium">
                    <Link to={entry.url} className="outline-none after:absolute after:inset-0">{entry.title}</Link>
                  </h3>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chart-1" />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{entry.description}</span>
              </div>
            </div>
            </div>
          </motion.li>
        ))}
      </motion.ul>

      <Link to="/dither-stack" className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-chart-1">
        Explore the whole stack
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  )
}
