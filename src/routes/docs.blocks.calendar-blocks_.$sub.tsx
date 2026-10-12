import { createFileRoute } from '@tanstack/react-router'
import { CalendarBlocksPage } from '@/pages/blocks/calendar-blocks'

export const Route = createFileRoute('/docs/blocks/calendar-blocks_/$sub')({
  component: CalendarBlocksPage,
})
