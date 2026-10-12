import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { splitMatch, type SearchItem } from "@/lib/search"
import { EmptyResultsFigure } from "@/components/empty-state-figures"
import { Skeleton } from "@/components/ditherui/motion-skeleton"

const SKELETON_ROWS = 3

export type SearchResultsProps = {
  query: string
  results: SearchItem[]
  searching: boolean
  activeId: string | undefined
  /** Id for the sliding highlight; must be unique per search on the page. */
  highlightId: string
  transition: object
  onActiveChange: (id: string | undefined) => void
  onChoose: (item: SearchItem) => void
}

/** The body of a search: a heading, then shimmering rows while searching, the no-results figure on a miss, or the matches staggering in with the query highlighted and a highlight sliding between them. */
function SearchResults({ query, results, searching, activeId, highlightId, transition, onActiveChange, onChoose }: SearchResultsProps) {
  return (
    <>
      <p className="px-3 pt-1.5 pb-1 text-xs font-medium text-muted-foreground">{query.trim() === "" ? "Suggested" : "Results"}</p>
      <AnimatePresence mode="wait" initial={false}>
        {searching ? (
          <motion.ul
            key="searching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="grid gap-1"
            aria-label="Searching"
          >
            {Array.from({ length: SKELETON_ROWS }, (_, i) => (
              <li key={i} className="px-3 py-3">
                <Skeleton className="h-4 rounded-full" style={{ width: `${78 - i * 16}%` }} />
              </li>
            ))}
          </motion.ul>
        ) : results.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-1 px-3 pt-2 pb-6 text-center text-sm text-muted-foreground"
          >
            <div className="w-36">
              <EmptyResultsFigure />
            </div>
            <p>
              No results for <span className="font-medium text-foreground">&ldquo;{query.trim()}&rdquo;</span>
            </p>
          </motion.div>
        ) : (
          <motion.ul
            key="results"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
            role="listbox"
            className="grid gap-0.5"
            onMouseLeave={() => onActiveChange(undefined)}
          >
            {results.map((item) => {
              const active = item.id === activeId
              return (
                <motion.li
                  key={item.id}
                  role="option"
                  aria-selected={active}
                  variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                  className="relative"
                >
                  {active && <motion.span layoutId={`${highlightId}-active`} transition={transition} className="absolute inset-0 rounded-2xl bg-muted" />}
                  <button
                    type="button"
                    onMouseEnter={() => onActiveChange(item.id)}
                    onClick={() => onChoose(item)}
                    className="relative flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left outline-none"
                  >
                    <span className="min-w-0 truncate">
                      {splitMatch(item.title, query).map((run, i) => (
                        <span key={i} className={cn(run.hit && "rounded-sm bg-chart-1/25 text-foreground")}>
                          {run.text}
                        </span>
                      ))}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">{item.section}</span>
                  </button>
                </motion.li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  )
}

export { SearchResults }
