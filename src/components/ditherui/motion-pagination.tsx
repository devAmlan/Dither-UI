import { motion } from "framer-motion"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"

type PaginationOwnProps = {
  /** Current page, 1-based. */
  page: number
  /** Total number of pages. */
  totalPages: number
  /** Called with the page to go to. */
  onPageChange: (page: number) => void
  /** Pages shown on each side of the current one. */
  siblingCount?: number
  /** Extra classes for the root element. */
  className?: string
}

export type PaginationProps = PaginationOwnProps & Omit<React.ComponentProps<"nav">, keyof PaginationOwnProps>

/** [1, "…", 4, 5, 6, "…", 20] — first, last, and a window around `page`. */
function buildPageList(page: number, totalPages: number, siblingCount: number) {
  const totalVisible = siblingCount * 2 + 5
  if (totalPages <= totalVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const left = Math.max(page - siblingCount, 2)
  const right = Math.min(page + siblingCount, totalPages - 1)

  const pages: (number | "ellipsis")[] = [1]
  if (left > 2) pages.push("ellipsis")
  for (let p = left; p <= right; p++) pages.push(p)
  if (right < totalPages - 1) pages.push("ellipsis")
  pages.push(totalPages)
  return pages
}

function Pagination({ page, totalPages, onPageChange, siblingCount = 1, className, ...props }: PaginationProps) {
  const pages = buildPageList(page, totalPages, siblingCount)

  return (
    <nav {...props} role="navigation" aria-label="pagination" data-slot="pagination" className={cn("flex items-center gap-0.5", className)}>
      <MotionButton
        variant="ghost"
        size="icon"
        aria-label="Go to previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon />
      </MotionButton>

      {pages.map((p, index) =>
        p === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="flex size-8 items-center justify-center text-muted-foreground">
            <MoreHorizontalIcon className="size-4" />
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className="relative flex size-8 items-center justify-center rounded-lg text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {p === page && (
              <motion.span
                layoutId="pagination-active-pill"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
                className="absolute inset-0 rounded-lg border bg-background shadow-sm dark:border-input dark:bg-input/30"
              />
            )}
            <span className={cn("relative z-10", p === page ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
              {p}
            </span>
          </button>
        )
      )}

      <MotionButton
        variant="ghost"
        size="icon"
        aria-label="Go to next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRightIcon />
      </MotionButton>
    </nav>
  )
}

export { Pagination }
