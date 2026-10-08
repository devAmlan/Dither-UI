import { motion } from "framer-motion"
import { Link } from "@tanstack/react-router"
import { ArrowUpRightIcon, ArchiveIcon } from "lucide-react"

import { archiveItems, getArchiveUrl } from "@/lib/archive"
import { SectionPreview } from "@/components/section-previews"

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 26 } },
} as const

/** The archive: components, AI agent pieces and blocks retired from the docs, each still viewable here. */
export function ArchiveIndexPage() {
  return (
    <>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="flex items-center gap-1.5 text-sm font-medium text-chart-1">
          <ArchiveIcon className="size-4" />
          {archiveItems.length} archived
        </p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">Archive</h1>
        <p className="mt-2 text-muted-foreground">
          Retired from the main docs. They still work and keep their code, but they no longer appear in the components, AI agents or blocks sections.
        </p>
      </motion.div>

      <motion.ul variants={container} initial="hidden" animate="show" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {archiveItems.map((entry) => (
          <motion.li key={entry.slug} variants={item} className="h-full">
            <Link
              to={getArchiveUrl(entry.slug)}
              className="group relative flex h-full flex-col rounded-xl border bg-card transition-colors hover:bg-accent/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <SectionPreview url={entry.slug} />
              <div className="flex flex-1 flex-col gap-1 p-4">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-medium">{entry.title}</span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="text-sm text-muted-foreground">{entry.description}</span>
                <span className="mt-2 w-fit rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{entry.kind}</span>
              </div>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </>
  )
}
