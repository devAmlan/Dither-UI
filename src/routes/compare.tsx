import { createFileRoute } from '@tanstack/react-router'
import { ComparePath } from '@/lib/compare'
import { buildPageHead } from '@/lib/page-head'
import { ComparePage } from '@/pages/compare'

export const Route = createFileRoute('/compare')({
  head: () => buildPageHead(ComparePath, 'Magic UI, Aceternity and React Bits Alternative', 'DitherUI compared with Magic UI, Aceternity UI and React Bits: install model, stack, focus and when to pick each animated shadcn-style library.'),
  component: ComparePage,
})
