import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Loader2Icon, SearchIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { DEFAULT_SEARCH_ITEMS, filterItems, type SearchItem } from "@/lib/search"
import { SearchResults } from "@/components/search-results"

export type ExpandingSearchProps = {
  items?: SearchItem[]
  placeholder?: string
  /** Called when a result is chosen with Enter or a click; its title is also put into the field. */
  onSelect?: (item: SearchItem) => void
  className?: string
}

const SEARCH_MS = 380
const Spring = { type: "spring", stiffness: 420, damping: 34 } as const

/** Animates its own height to whatever its children measure, so the tray grows open and glides between the placeholder, result and empty states instead of snapping. */
function AutoHeight({ reduceMotion, children }: { reduceMotion: boolean | null; children: React.ReactNode }) {
  const innerRef = React.useRef<HTMLDivElement>(null)
  const [height, setHeight] = React.useState(0)

  React.useLayoutEffect(() => {
    const node = innerRef.current
    if (!node) return
    const measure = () => setHeight(node.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      initial={false}
      animate={{ height }}
      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 32 }}
      className="overflow-hidden"
    >
      <div ref={innerRef}>{children}</div>
    </motion.div>
  )
}

/** A search pill that opens a results tray under it. While you type it shows a spinner and shimmering placeholder rows, then the matches stagger in with the typed text highlighted, a highlight slides between them, and arrow keys, Enter and Escape all work. */
function ExpandingSearch({ items = DEFAULT_SEARCH_ITEMS, placeholder = "Search the docs", onSelect, className }: ExpandingSearchProps) {
  const reduceMotion = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const timer = React.useRef<number | undefined>(undefined)
  const highlightId = React.useId()
  const [query, setQuery] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  const [searching, setSearching] = React.useState(false)
  // After a result is chosen the tray stays shut until the person focuses or edits the field again.
  const [dismissed, setDismissed] = React.useState(false)
  const [activeId, setActiveId] = React.useState<string | undefined>(undefined)
  const results = filterItems(items, query)
  const activeResult = results.find((r) => r.id === activeId) ?? results[0]
  const open = !dismissed && (focused || query !== "")
  const transition = reduceMotion ? { duration: 0 } : Spring

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleChange(next: string) {
    setDismissed(false)
    setQuery(next)
    window.clearTimeout(timer.current)
    if (next.trim() === "") return setSearching(false)
    setSearching(true)
    timer.current = window.setTimeout(() => setSearching(false), SEARCH_MS)
  }

  function handleClear() {
    handleChange("")
    inputRef.current?.focus()
  }

  function handleChoose(item: SearchItem) {
    onSelect?.(item)
    window.clearTimeout(timer.current)
    setSearching(false)
    setQuery(item.title)
    setDismissed(true)
    inputRef.current?.blur()
  }

  function moveActive(step: number) {
    if (results.length === 0) return
    const index = results.findIndex((r) => r.id === activeResult?.id)
    setActiveId(results[(index + step + results.length) % results.length].id)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      moveActive(e.key === "ArrowDown" ? 1 : -1)
    } else if (e.key === "Enter" && activeResult && !searching) {
      e.preventDefault()
      handleChoose(activeResult)
    } else if (e.key === "Escape") {
      if (query !== "") handleChange("")
      else inputRef.current?.blur()
    }
  }

  return (
    <div
      ref={rootRef}
      onFocus={() => {
        setFocused(true)
        setDismissed(false)
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget)) setFocused(false)
      }}
      className={cn("w-full max-w-md", className)}
    >
      <motion.div
        animate={{ scale: focused ? 1.015 : 1 }}
        transition={transition}
        className={cn(
          "flex h-14 items-center gap-3 rounded-full border bg-card px-5 shadow-sm transition-colors",
          focused && "border-foreground/20"
        )}
      >
        <span className="relative flex size-5 shrink-0 items-center justify-center text-muted-foreground">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={searching ? "searching" : "idle"}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.12 }}
              className="flex"
            >
              {searching ? <Loader2Icon className="size-5 animate-spin" /> : <SearchIcon className="size-5" />}
            </motion.span>
          </AnimatePresence>
        </span>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={placeholder}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${highlightId}-results`}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <AnimatePresence>
          {query !== "" && (
            <motion.button
              type="button"
              aria-label="Clear search"
              onClick={handleClear}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.85 }}
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground outline-none"
            >
              <XIcon className="size-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id={`${highlightId}-results`}
            initial={{ opacity: 0, y: -8, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, scale: 0.98, filter: "blur(6px)" }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 origin-top overflow-hidden rounded-3xl border bg-card shadow-lg"
          >
            <AutoHeight reduceMotion={reduceMotion}>
              <div className="p-2">
                <SearchResults
                  query={query}
                  results={results}
                  searching={searching}
                  activeId={activeResult?.id}
                  highlightId={highlightId}
                  transition={transition}
                  onActiveChange={setActiveId}
                  onChoose={handleChoose}
                />
              </div>
            </AutoHeight>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { ExpandingSearch }
