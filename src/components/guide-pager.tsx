import { Link } from "@tanstack/react-router"
import { motion } from "framer-motion"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Bezel } from "@/components/bezel"
import { GUIDES_TITLE, docsNav, type NavItem } from "@/lib/docs-nav"
import { cn } from "@/lib/utils"

const Direction = { Previous: "previous", Next: "next" } as const
type Direction = (typeof Direction)[keyof typeof Direction]

function PagerLink({ page, direction }: { page: NavItem; direction: Direction }) {
  const next = direction === Direction.Next
  return (
    <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 400, damping: 28 }} className={cn("flex-1", next && "text-right")}>
      <Bezel className="h-full">
        <Link to={page.url} className="bezel-surface group flex h-full flex-col gap-1 p-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
          <span className={cn("flex items-center gap-1.5 text-xs text-muted-foreground", next && "justify-end")}>
            {!next && <ArrowLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-0.5" />}
            {next ? "Next" : "Previous"}
            {next && <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
          </span>
          <span className="font-medium">{page.title}</span>
        </Link>
      </Bezel>
    </motion.div>
  )
}

/** Previous and next links for the Guides pages, in sidebar order. Renders nothing for a url outside Guides. */
export function GuidePager({ current }: { current: string }) {
  const guides = docsNav.navMain.find((group) => group.title === GUIDES_TITLE)?.items ?? []
  const index = guides.findIndex((guide) => guide.url === current)
  if (index === -1) return null
  const previous = guides[index - 1]
  const next = guides[index + 1]

  return (
    <nav aria-label="Guides" className="flex gap-4 pt-4">
      {previous ? <PagerLink page={previous} direction={Direction.Previous} /> : <div className="flex-1" />}
      {next ? <PagerLink page={next} direction={Direction.Next} /> : <div className="flex-1" />}
    </nav>
  )
}
