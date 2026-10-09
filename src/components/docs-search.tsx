import * as React from "react"
import { useNavigate } from "@tanstack/react-router"
import { BotIcon, LayoutGridIcon, PuzzleIcon, SearchIcon, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

import { DITHER_STACK_TITLE, docsNav } from "@/lib/docs-nav"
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

      <CommandDialog open={open} onOpenChange={setOpen} className="sm:max-w-2xl" title="Search" description="Search components and blocks">
        <Command>
          <CommandInput large placeholder="Search components, blocks..." />
          <CommandList>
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
                      value={`${group.title} ${item.title}`}
                      onSelect={() => {
                        setOpen(false)
                        navigate({ to: item.url })
                      }}
                    >
                      <Icon />
                      {item.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
                )
              })}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
