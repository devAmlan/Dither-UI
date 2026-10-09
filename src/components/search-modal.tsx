import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Loader2Icon, SearchIcon, XIcon } from "lucide-react"

import { DEFAULT_SEARCH_ITEMS, filterItems, type SearchItem } from "@/lib/search"
import { SearchResults } from "@/components/search-results"
import {
  CenterMorphDialogContent,
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ditherui/motion-dialog"

export type SearchModalProps = {
  items?: SearchItem[]
  placeholder?: string
  /** Called when a result is chosen with Enter or a click; the modal then closes. */
  onSelect?: (item: SearchItem) => void
  /** Also open on Ctrl or Cmd + K. Off by default so it does not fight a page that already binds the shortcut. */
  shortcut?: boolean
  className?: string
}

const SEARCH_MS = 380
const Spring = { type: "spring", stiffness: 420, damping: 34 } as const

/** A search icon that opens a center morph modal: the modal unfolds from its centre with the field focused, shows suggestions, and searches with a spinner and shimmering rows before the matches stagger in. */
function SearchModal({ items = DEFAULT_SEARCH_ITEMS, placeholder = "Search the docs", onSelect, shortcut = false, className }: SearchModalProps) {
  const reduceMotion = useReducedMotion()
  const highlightId = React.useId()
  const timer = React.useRef<number | undefined>(undefined)
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [searching, setSearching] = React.useState(false)
  const [activeId, setActiveId] = React.useState<string | undefined>(undefined)
  const results = filterItems(items, query)
  const activeResult = results.find((r) => r.id === activeId) ?? results[0]
  const transition = reduceMotion ? { duration: 0 } : Spring

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  React.useEffect(() => {
    if (!shortcut) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [shortcut])

  function handleChange(next: string) {
    setQuery(next)
    window.clearTimeout(timer.current)
    if (next.trim() === "") return setSearching(false)
    setSearching(true)
    timer.current = window.setTimeout(() => setSearching(false), SEARCH_MS)
  }

  // The field is reset on the way out, so it is already clean however the modal opens next (icon, shortcut).
  function handleOpenChange(next: boolean) {
    if (!next) {
      window.clearTimeout(timer.current)
      setQuery("")
      setSearching(false)
      setActiveId(undefined)
    }
    setOpen(next)
  }

  function handleChoose(item: SearchItem) {
    onSelect?.(item)
    handleOpenChange(false)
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
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <motion.button
          type="button"
          aria-label="Search"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={Spring}
          className={`flex size-11 items-center justify-center rounded-full border bg-card text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 ${className ?? ""}`}
        >
          <SearchIcon className="size-5" />
        </motion.button>
      </DialogTrigger>
      <CenterMorphDialogContent className="gap-0 p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">Type to search, use the arrow keys to move and Enter to open a result.</DialogDescription>

        <div className="flex h-16 items-center gap-3 border-b pr-14 pl-5">
          <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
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
            autoFocus
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <AnimatePresence>
            {query !== "" && (
              <motion.button
                type="button"
                aria-label="Clear search"
                onClick={() => handleChange("")}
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
        </div>

        {/* Fixed height, so the modal holds still while the content inside changes. */}
        <div className="h-96 overflow-y-auto p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
      </CenterMorphDialogContent>
    </Dialog>
  )
}

export { SearchModal }
