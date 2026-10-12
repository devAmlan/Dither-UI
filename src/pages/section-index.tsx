import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Link } from "@tanstack/react-router"
import { ArrowUpRightIcon, SearchIcon, XIcon } from "lucide-react"

import { docsNav } from "@/lib/docs-nav"
import { Section, getVariantCount, sectionBlurbs, sectionDescriptions } from "@/lib/section-descriptions"
import { Bezel } from "@/components/bezel"
import { SectionPreview } from "@/components/section-previews"
import { SiteHeader } from "@/components/site-header"

const SECTION_NOUN: Record<Section, string> = {
  [Section.Agents]: "components",
  [Section.Components]: "components",
  [Section.Blocks]: "block pages",
  [Section.Dither]: "dither pieces",
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } }
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 26 } },
} as const

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-screen-2xl px-4 pb-20 pt-10">{children}</main>
    </div>
  )
}

const EmbeddedShell = ({ children }: { children: React.ReactNode }) => <div>{children}</div>

/** `embedded` renders just the gallery, for use inside the docs layout, which already has its own header and padding. */
export function SectionIndexPage({ section, embedded = false }: { section: Section; embedded?: boolean }) {
  const [query, setQuery] = React.useState("")
  const items = docsNav.navMain.find((group) => group.title === section)?.items ?? []
  const needle = query.trim().toLowerCase()
  const visible = items.filter(
    (entry) => entry.title.toLowerCase().includes(needle) || (sectionDescriptions[entry.url] ?? "").toLowerCase().includes(needle),
  )

  const Shell = embedded ? EmbeddedShell : PageShell
  return (
    <Shell>
        <div className="@container">
        <div className="flex flex-col gap-6 @2xl:flex-row @2xl:items-end @2xl:justify-between">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
          <p className="text-sm font-medium text-chart-1">{items.length} {SECTION_NOUN[section]}</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{section}</h1>
          <p className="mt-2 text-muted-foreground">{sectionBlurbs[section]}</p>
        </motion.div>

        <div className="bezel-frame-sm relative w-full shrink-0 focus-within:border-foreground/30 @2xl:w-80">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${section.toLowerCase()}...`}
            aria-label={`Search ${section}`}
            className="bezel-chip h-9 w-full rounded-lg! bg-transparent pl-9 pr-9 text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          <AnimatePresence>
            {query !== "" && (
              <motion.button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="absolute right-3 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <XIcon className="size-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        </div>
        </div>

        <motion.ul
          key={section}
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((entry) => (
            <motion.li key={entry.url} layout variants={item} exit={{ opacity: 0, scale: 0.96 }} className="h-full">
              <Bezel className="h-full">
              <div className="bezel-surface group relative flex h-full flex-col overflow-hidden focus-within:ring-3 focus-within:ring-ring/50">
                <SectionPreview url={entry.url} />
                <div className="flex flex-1 flex-col p-4">
                  <span className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-medium">
                      <Link to={entry.url} className="outline-none after:absolute after:inset-0 after:rounded-xl">{entry.title}</Link>
                    </h2>
                    <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chart-1" />
                  </span>
                  <span className="mt-1 flex-1 text-sm text-muted-foreground">{entry.description ?? sectionDescriptions[entry.url] ?? ""}</span>
                  <span className="bezel-chip mt-3 w-fit rounded-full! px-2.5 py-0.5 text-xs font-medium text-chart-1">
                    {getVariantCount(entry.url)} {getVariantCount(entry.url) === 1 ? "variant" : "variants"}
                  </span>
                </div>
              </div>
              </Bezel>
            </motion.li>
          ))}
          </AnimatePresence>
        </motion.ul>

        {visible.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 text-center text-sm text-muted-foreground">
            Nothing matches &ldquo;{query.trim()}&rdquo; in {section}.
          </motion.p>
        )}
    </Shell>
  )
}
