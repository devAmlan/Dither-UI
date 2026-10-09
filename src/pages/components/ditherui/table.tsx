import * as React from "react"
import { Link } from "@tanstack/react-router"
import { AnimatePresence } from "framer-motion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ComponentDocSection } from "@/components/component-doc-section"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ditherui/motion-table"
import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { MotionButton } from "@/components/ditherui/motion-button"

const tableCode = `import { motion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

export {
  Table,
  TableHeader,
  TableHead,
  TableCell,
  TableCaption,
  TableFooter,
} from "@/components/ui/table"

function TableBody({ className, ...props }: HTMLMotionProps<"tbody">) {
  return (
    <motion.tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: HTMLMotionProps<"tr">) {
  return (
    <motion.tr
      data-slot="table-row"
      layout
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

export { TableBody, TableRow }`

const tableUsageCode = `import * as React from "react"
import { AnimatePresence } from "framer-motion"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ditherui/motion-table"
import { Checkbox } from "@/components/ditherui/motion-checkbox"
import { MotionButton } from "@/components/ditherui/motion-button"

const members = [
  { id: "1", name: "Ava Chen", email: "ava@ditherui.dev", role: "Admin" },
  { id: "2", name: "Liam Cole", email: "liam@ditherui.dev", role: "Editor" },
]

export function Example() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead className="w-10" />
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence initial={false}>
            {members.map((member, index) => (
              <TableRow
                key={member.id}
                data-state={selected.has(member.id) ? "selected" : undefined}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.2, delay: index * 0.04 }}
              >
                <TableCell>
                  <Checkbox
                    checked={selected.has(member.id)}
                    onCheckedChange={() => toggleRow(member.id)}
                  />
                </TableCell>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.role}</TableCell>
              </TableRow>
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  )
}`

const tableProps = [
  { name: "TableRow layout", type: "boolean", default: "true" },
  { name: "TableRow initial / animate / exit", type: "framer-motion variants", default: "—" },
  { name: "TableBody / TableRow", type: "HTMLMotionProps<\"tbody\"> / HTMLMotionProps<\"tr\">", default: "—" },
]

const stripedTableUsageCode = `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ditherui/motion-table"

const members = [
  { id: "1", name: "Ava Chen", email: "ava@ditherui.dev", role: "Admin" },
  { id: "2", name: "Liam Cole", email: "liam@ditherui.dev", role: "Editor" },
]

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-b-0 hover:bg-transparent">
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member, index) => (
          <TableRow
            key={member.id}
            className="border-b-0 odd:bg-muted/40"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06, ease: "easeOut" }}
          >
            <TableCell className="font-medium">{member.name}</TableCell>
            <TableCell className="text-muted-foreground">{member.email}</TableCell>
            <TableCell>{member.role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`

const stripedTableProps = [
  { name: "TableRow className", type: "string", default: "—" },
  { name: "odd:bg-muted/40", type: "Tailwind utility for the zebra stripe", default: "—" },
  { name: "TableRow initial / animate", type: "framer-motion variants", default: "—" },
  { name: "TableRow transition delay", type: "number (per-row stagger)", default: "index * 0.06" },
]

type Member = { id: string; name: string; email: string; role: string }

const initialMembers: Member[] = [
  { id: "1", name: "Ava Chen", email: "ava@ditherui.dev", role: "Admin" },
  { id: "2", name: "Liam Cole", email: "liam@ditherui.dev", role: "Editor" },
  { id: "3", name: "Maya Patel", email: "maya@ditherui.dev", role: "Viewer" },
  { id: "4", name: "Noah Reyes", email: "noah@ditherui.dev", role: "Editor" },
]

export function TablePage() {
  const [members, setMembers] = React.useState(initialMembers)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const allSelected = members.length > 0 && selected.size === members.length
  const someSelected = selected.size > 0 && !allSelected

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(members.map((m) => m.id)))
  }

  function toggleRow(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function removeRow(id: string) {
    setMembers((prev) => prev.filter((m) => m.id !== id))
    setSelected((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  function removeSelected() {
    setMembers((prev) => prev.filter((m) => !selected.has(m.id)))
    setSelected(new Set())
  }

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
            <BreadcrumbPage>Table</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <ComponentDocSection
        title="Table"
        description="The shadcn Table with staggered row entrance and exit animations, paired with the Checkbox and Button components for row selection and bulk actions."
        component="table"
        slug="motion-table"
        code={tableCode}
        filename="components/ditherui/motion-table.tsx"
        usageCode={tableUsageCode}
        props={tableProps}
        renderPreview={() => (
          <div className="w-full max-w-2xl space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {selected.size} of {members.length} selected
              </p>
              <MotionButton
                size="sm"
                variant="destructive"
                disabled={selected.size === 0}
                onClick={removeSelected}
              >
                Remove selected
              </MotionButton>
            </div>
            <div className="overflow-hidden rounded-lg border">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        checked={allSelected ? true : someSelected ? "indeterminate" : false}
                        onCheckedChange={toggleAll}
                        aria-label="Select all"
                      />
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {members.map((member, index) => (
                      <TableRow
                        key={member.id}
                        data-state={selected.has(member.id) ? "selected" : undefined}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.2, delay: index * 0.04 }}
                      >
                        <TableCell>
                          <Checkbox
                            checked={selected.has(member.id)}
                            onCheckedChange={() => toggleRow(member.id)}
                            aria-label={`Select ${member.name}`}
                          />
                        </TableCell>
                        <TableCell className="font-medium">{member.name}</TableCell>
                        <TableCell className="text-muted-foreground">{member.email}</TableCell>
                        <TableCell>{member.role}</TableCell>
                        <TableCell className="text-right">
                          <MotionButton size="sm" variant="ghost" onClick={() => removeRow(member.id)}>
                            Remove
                          </MotionButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      />

      <Separator />

      <ComponentDocSection
        title="Striped Table"
        description="A borderless, zebra-striped style for dense data — no outer box, alternating row tint instead of dividers. Rows fade and slide in with a staggered delay on mount."
        component="table-striped"
        code={tableCode}
        filename="components/ditherui/motion-table.tsx"
        usageCode={stripedTableUsageCode}
        props={stripedTableProps}
        renderPreview={() => (
          <div className="w-full max-w-2xl overflow-hidden rounded-lg">
            <Table>
              <TableHeader>
                <TableRow className="border-b-0 hover:bg-transparent">
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {initialMembers.map((member, index) => (
                  <TableRow
                    key={member.id}
                    className="border-b-0 odd:bg-muted/40"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.06, ease: "easeOut" }}
                  >
                    <TableCell className="font-medium">{member.name}</TableCell>
                    <TableCell className="text-muted-foreground">{member.email}</TableCell>
                    <TableCell>{member.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      />
    </div>
  )
}
