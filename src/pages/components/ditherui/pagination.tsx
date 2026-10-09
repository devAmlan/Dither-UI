import * as React from "react"
import { Link } from "@tanstack/react-router"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Pagination } from "@/components/ditherui/motion-pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ditherui/motion-table"

const paginationCode = `import { motion } from "framer-motion"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { MotionButton } from "@/components/ditherui/motion-button"

export type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  siblingCount?: number
  className?: string
}

/** [1, "…", 4, 5, 6, "…", 20] — first, last, and a window around \`page\`. */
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

function Pagination({ page, totalPages, onPageChange, siblingCount = 1, className }: PaginationProps) {
  const pages = buildPageList(page, totalPages, siblingCount)

  return (
    <nav role="navigation" aria-label="pagination" data-slot="pagination" className={cn("flex items-center gap-0.5", className)}>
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
          <span key={\`ellipsis-\${index}\`} className="flex size-8 items-center justify-center text-muted-foreground">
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

export { Pagination }`

const paginationUsageCode = `import * as React from "react"
import { Pagination } from "@/components/ditherui/motion-pagination"

export function Example() {
  const [page, setPage] = React.useState(1)
  return <Pagination page={page} totalPages={12} onPageChange={setPage} />
}`

const paginationProps = [
  { name: "page", type: "number", default: "—" },
  { name: "totalPages", type: "number", default: "—" },
  { name: "onPageChange", type: "(page: number) => void", default: "—" },
  { name: "siblingCount", type: "number", default: "1" },
]

const rows = [
  { name: "Acme Inc.", plan: "Pro", mrr: "$490" },
  { name: "Globex", plan: "Team", mrr: "$120" },
  { name: "Initech", plan: "Pro", mrr: "$490" },
  { name: "Umbrella", plan: "Starter", mrr: "$29" },
  { name: "Soylent", plan: "Team", mrr: "$120" },
  { name: "Stark Ind.", plan: "Pro", mrr: "$490" },
  { name: "Wayne Ent.", plan: "Team", mrr: "$120" },
]
const pageSize = 3

export function PaginationPage() {
  const [page, setPage] = React.useState(1)
  const totalPages = Math.ceil(rows.length / pageSize)
  const visible = rows.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-10">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/docs">Components</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Pagination</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Pagination"
        description="Numbered pages with a shared layoutId pill sliding between the active number — the same technique behind the sidebar's active-tab highlight, applied here instead of a plain color swap."
        component="pagination"
        code={paginationCode}
        filename="components/ditherui/motion-pagination.tsx"
        usageCode={paginationUsageCode}
        props={paginationProps}
        renderPreview={() => (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.plan}</TableCell>
                    <TableCell className="text-right">{row.mrr}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} className="justify-center" />
          </div>
        )}
      />
    </div>
  )
}
