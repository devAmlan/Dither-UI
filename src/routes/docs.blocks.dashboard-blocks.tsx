import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { DashboardBlocksPage } from '@/pages/blocks/dashboard-blocks'

export const Route = createFileRoute('/docs/blocks/dashboard-blocks')({ head: () => buildBlockHead('dashboard-blocks'), component: DashboardBlocksPage })
