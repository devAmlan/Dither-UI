import { createFileRoute } from '@tanstack/react-router'
import { DashboardBlocksPage } from '@/pages/blocks/dashboard-blocks'

export const Route = createFileRoute('/docs/blocks/dashboard-blocks_/$sub')({
  component: DashboardBlocksPage,
})
