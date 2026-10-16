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
import { ComponentGuide } from "@/components/component-guide"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Pagination } from "@/components/ditherui/motion-pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ditherui/motion-table"
import paginationCode from "@/components/ditherui/motion-pagination.tsx?raw"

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
      <ComponentGuide slug="pagination" />
    </div>
  )
}
