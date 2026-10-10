import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export type MentionItem = {
  id: string
  label: string
  description?: string
  meta?: string
  /** Image URL. When set, an avatar replaces the trigger glyph in the menu. */
  avatar?: string
}

export type MentionSource = {
  /** Single character that opens the menu, e.g. "@" or "#". */
  trigger: string
  items: MentionItem[]
}

export type Mention = { trigger: string; id: string; label: string }

type MentionInputOwnProps = {
  /** Mention sources, each with a trigger character and its items. */
  sources: MentionSource[]
  /** Text shown while nothing is entered or selected. */
  placeholder?: string
  /** Extra classes for the root element. */
  className?: string
  /** Called with the text and its mentions on every edit. */
  onChange?: (value: string, mentions: Mention[]) => void
}

export type MentionInputProps = MentionInputOwnProps & Omit<React.ComponentProps<"div">, keyof MentionInputOwnProps>

type ActiveQuery = {
  source: MentionSource
  query: string
  node: Text
  start: number
  end: number
}

const ChipClass =
  "mx-0.5 inline-block animate-in rounded-md bg-primary/10 px-1.5 font-medium text-primary zoom-in-90 fade-in duration-200"
const TriggerPattern = /(?:^|\s)(\S)(\S*)$/

function findActiveQuery(root: HTMLElement, sources: MentionSource[]): ActiveQuery | null {
  const selection = window.getSelection()
  const node = selection?.anchorNode
  if (!selection || !selection.isCollapsed || !node) return null
  if (node.nodeType !== Node.TEXT_NODE || !root.contains(node)) return null

  const end = selection.anchorOffset
  const match = TriggerPattern.exec((node.textContent ?? "").slice(0, end))
  const source = sources.find((s) => s.trigger === match?.[1])
  if (!match || !source) return null

  return {
    source,
    query: match[2],
    node: node as Text,
    start: end - match[2].length - 1,
    end,
  }
}

function readMentions(root: HTMLElement): Mention[] {
  return Array.from(root.querySelectorAll<HTMLElement>("[data-mention-id]")).map((el) => ({
    trigger: el.dataset.mentionTrigger ?? "",
    id: el.dataset.mentionId ?? "",
    label: (el.textContent ?? "").slice(1),
  }))
}

function MentionInput({ sources, placeholder, className, onChange, ...props }: MentionInputProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState<ActiveQuery | null>(null)
  const [highlighted, setHighlighted] = React.useState(0)

  const results = React.useMemo(() => {
    if (!active) return []
    const needle = active.query.toLowerCase()
    return active.source.items.filter((item) => item.label.toLowerCase().includes(needle))
  }, [active])
  const isOpen = active !== null
  const hasResults = results.length > 0

  function sync() {
    const root = rootRef.current
    if (!root) return
    setActive(findActiveQuery(root, sources))
    setHighlighted(0)
    // browsers leave a stray <br> after clearing, which defeats the :empty placeholder
    if (!root.textContent) root.replaceChildren()
    onChange?.((root.textContent ?? "").replace(/\u00a0/g, " "), readMentions(root))
  }

  function insertMention(item: MentionItem) {
    const root = rootRef.current
    const selection = window.getSelection()
    if (!root || !active || !selection) return

    const range = document.createRange()
    range.setStart(active.node, active.start)
    range.setEnd(active.node, active.end)
    range.deleteContents()

    const chip = document.createElement("span")
    chip.contentEditable = "false"
    chip.dataset.mentionId = item.id
    chip.dataset.mentionTrigger = active.source.trigger
    chip.className = ChipClass
    chip.textContent = active.source.trigger + item.label
    const space = document.createTextNode("\u00a0")
    range.insertNode(space)
    range.insertNode(chip)

    selection.collapse(space, 1)
    sync()
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Enter") event.preventDefault()
    if (!isOpen) return
    if (event.key === "Escape") return setActive(null)
    if (!hasResults) return

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      const step = event.key === "ArrowDown" ? 1 : -1
      setHighlighted((i) => (i + step + results.length) % results.length)
    } else if (event.key === "Enter" || event.key === "Tab") {
      event.preventDefault()
      insertMention(results[highlighted])
    } else if (event.key === "Escape") {
      setActive(null)
    }
  }

  function handlePaste(event: React.ClipboardEvent) {
    event.preventDefault()
    document.execCommand("insertText", false, event.clipboardData.getData("text/plain"))
  }

  return (
    <div className="relative">
      <div {...props}
        ref={rootRef}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-multiline={false}
        contentEditable
        suppressContentEditableWarning
        data-slot="mention-input"
        data-placeholder={placeholder}
        onInput={sync}
        onKeyDown={handleKeyDown}
        onKeyUp={(e) => e.key.startsWith("Arrow") && !isOpen && sync()}
        onClick={sync}
        onBlur={() => setActive(null)}
        onPaste={handlePaste}
        className={cn(
          "min-h-10 w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm leading-6 outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)]",
          className
        )}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 420, damping: 30, staggerChildren: 0.025 },
            }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            className="absolute inset-x-0 top-full z-20 mt-2 origin-top overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg"
          >
            {!hasResults && (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                No {active?.source.trigger} matches{active?.query ? ` for "${active.query}"` : ""}
              </li>
            )}
            {results.map((item, index) => (
              <motion.li
                key={item.id}
                role="option"
                aria-selected={index === highlighted}
                variants={{ hidden: { opacity: 0, x: -6 }, shown: { opacity: 1, x: 0 } }}
                initial="hidden"
                animate="shown"
                onMouseDown={(e) => {
                  e.preventDefault()
                  insertMention(item)
                }}
                onMouseEnter={() => setHighlighted(index)}
                className="relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 active:scale-[0.98]"
              >
                {index === highlighted && (
                  <motion.span
                    layoutId="mention-highlight"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    className="absolute inset-0 rounded-lg bg-accent"
                  />
                )}
                {item.avatar ? (
                  <Avatar className="relative size-6">
                    <AvatarImage src={item.avatar} alt={item.label} />
                    <AvatarFallback>{item.label.charAt(0)}</AvatarFallback>
                  </Avatar>
                ) : (
                  <span className="relative w-6 text-center text-muted-foreground">
                    {active?.source.trigger}
                  </span>
                )}
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.label}</span>
                  {item.description && (
                    <span className="block truncate text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </span>
                {item.meta && (
                  <span className="relative text-xs text-muted-foreground tabular-nums">
                    {item.meta}
                  </span>
                )}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export { MentionInput }
