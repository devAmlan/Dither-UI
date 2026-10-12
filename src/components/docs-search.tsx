import * as React from "react"
import { useNavigate } from "@tanstack/react-router"
import { BotIcon, CornerDownLeftIcon, LayoutGridIcon, PuzzleIcon, SearchIcon, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

import { DITHER_STACK_TITLE, docsNav } from "@/lib/docs-nav"
import { sectionDescriptions } from "@/lib/section-descriptions"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ditherui/motion-command"

const GroupIcons: Record<string, LucideIcon> = {
  "AI Agents": BotIcon,
  Components: PuzzleIcon,
  Blocks: LayoutGridIcon,
}

export function DocsSearch() {
  const [open, setOpen] = React.useState(false)
  const navigate = useNavigate()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <motion.button
        type="button"
        aria-label="Search components"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="ml-auto flex size-9 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <SearchIcon className="size-4" />
      </motion.button>

      <CommandDialog open={open} onOpenChange={setOpen} className="top-1/2 -translate-y-1/2 bezel-frame rounded-2xl! p-1.5! sm:max-w-2xl" title="Search" description="Search components and blocks">
        <Command className="bezel-surface rounded-xl! bg-background! p-0! [&_[data-slot=command-input-wrapper]]:p-3 [&_[data-slot=command-input-wrapper]]:pb-2">
          <CommandInput large placeholder="Search components, blocks..." />
          <CommandList className="max-h-96 px-2 pb-2">
            <CommandEmpty>No results found.</CommandEmpty>
            {docsNav.navMain
              .filter((group) => group.items.length > 0 && group.title !== DITHER_STACK_TITLE)
              .map((group) => {
                const Icon = GroupIcons[group.title] ?? PuzzleIcon
                return (
                <CommandGroup key={group.title} heading={group.title}>
                  {group.items.map((item) => (
                    <CommandItem
                      key={item.url}
                      value={`${group.title} ${item.title} ${item.description ?? sectionDescriptions[item.url] ?? ""}`}
                      onSelect={() => {
                        setOpen(false)
                        navigate({ to: item.url })
                      }}
                    >
                      <span className="bezel-chip flex size-8 shrink-0 items-center justify-center rounded-lg! text-muted-foreground transition-colors group-data-selected/command-item:text-foreground">
                        <Icon className="size-4" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-medium">{item.title}</span>
                        <span className="truncate text-xs text-muted-foreground">{item.description ?? sectionDescriptions[item.url]}</span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground group-data-selected/command-item:flex">
                        Open <CornerDownLeftIcon className="size-3" />
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
                )
              })}
          </CommandList>
          <div className="flex items-center gap-4 border-t px-4 py-2.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><kbd className="bezel-chip rounded-md! px-1.5 font-mono">&uarr;&darr;</kbd> Navigate</span>
            <span className="flex items-center gap-1.5"><kbd className="bezel-chip rounded-md! px-1.5 font-mono">&crarr;</kbd> Open</span>
            <span className="ml-auto flex items-center gap-1.5"><kbd className="bezel-chip rounded-md! px-1.5 font-mono">esc</kbd> Close</span>
          </div>
        </Command>
      </CommandDialog>
    </>
  )
}
