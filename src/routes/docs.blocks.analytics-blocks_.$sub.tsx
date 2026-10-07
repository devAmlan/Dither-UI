import { createFileRoute } from '@tanstack/react-router'
import { AnalyticsBlocksPage } from '@/pages/blocks/analytics-blocks'

export const Route = createFileRoute('/docs/blocks/analytics-blocks_/$sub')({
  component: AnalyticsBlocksPage,
})
