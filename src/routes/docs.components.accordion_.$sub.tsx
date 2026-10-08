import { createFileRoute } from '@tanstack/react-router'
import { AccordionPage } from '@/pages/components/ditherui/accordion'

export const Route = createFileRoute('/docs/components/accordion_/$sub')({
  component: AccordionPage,
})
