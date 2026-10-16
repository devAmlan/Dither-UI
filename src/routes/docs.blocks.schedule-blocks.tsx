import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { ScheduleBlocksPage } from '@/pages/blocks/schedule-blocks'

export const Route = createFileRoute('/docs/blocks/schedule-blocks')({ head: () => buildBlockHead('schedule-blocks'), component: ScheduleBlocksPage })
