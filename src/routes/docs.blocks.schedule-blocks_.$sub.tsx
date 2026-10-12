import { createFileRoute } from '@tanstack/react-router'
import { ScheduleBlocksPage } from '@/pages/blocks/schedule-blocks'

export const Route = createFileRoute('/docs/blocks/schedule-blocks_/$sub')({
  component: ScheduleBlocksPage,
})
