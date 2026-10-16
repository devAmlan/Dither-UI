import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"
import { ArrowUpRightIcon } from "lucide-react"

import { Bezel } from "@/components/bezel"
import { SectionPreview } from "@/components/section-previews"
import { DITHER_STACK_TITLE, docsNav, type NavItem } from "@/lib/docs-nav"
import { sectionDescriptions } from "@/lib/section-descriptions"

const SUGGESTION_COUNT = 3

/** Pure: the next `count` items after `url` in its sidebar group, wrapping around, never `url` itself. */
function getSuggestions(url: string, count: number): NavItem[] {
  const group = docsNav.navMain.find((g) => g.title !== DITHER_STACK_TITLE && g.items.some((item) => item.url === url))
  if (!group) return []
  const index = group.items.findIndex((item) => item.url === url)
  const others = [...group.items.slice(index + 1), ...group.items.slice(0, index)]
  return others.slice(0, count)
}

/** "Suggested components" under a docs page: the next few siblings from the same sidebar group, each with its live preview. */
function SuggestedComponents({ pageUrl }: { pageUrl: string }) {
  const suggestions = getSuggestions(pageUrl, SUGGESTION_COUNT)
  if (suggestions.length === 0) return null

  return (
    <section className="space-y-6 pb-6">
      <h2 className="text-lg font-semibold">Suggested components</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {suggestions.map((entry, i) => (
          <motion.li
            key={entry.url}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 28, delay: i * 0.06 }}
          >
            <Bezel className="h-full">
              <Link to={entry.url} className="bezel-surface group relative flex h-full flex-col overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <div className="pointer-events-none">
                  <SectionPreview url={entry.url} />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <span className="flex items-start justify-between gap-2 font-medium">
                    {entry.title}
                    <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="text-sm text-muted-foreground">{entry.description ?? sectionDescriptions[entry.url]}</span>
                </div>
              </Link>
            </Bezel>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

export { SuggestedComponents }
