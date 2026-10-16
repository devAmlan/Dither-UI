import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { CalendarBlocksPage } from '@/pages/blocks/calendar-blocks'

export const Route = createFileRoute('/docs/blocks/calendar-blocks')({ head: () => buildBlockHead('calendar-blocks'), component: CalendarBlocksPage })
