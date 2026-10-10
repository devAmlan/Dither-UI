import { motion, type HTMLMotionProps } from "framer-motion"

import { cn } from "@/lib/utils"

export {
  Table,
  TableHeader,
  TableHead,
  TableCell,
  TableCaption,
  TableFooter,
} from "@/components/ui/table"

export type TableBodyProps = HTMLMotionProps<"tbody">

function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <motion.tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

export type TableRowProps = HTMLMotionProps<"tr">

function TableRow({ className, ...props }: TableRowProps) {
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

export { TableBody, TableRow }
