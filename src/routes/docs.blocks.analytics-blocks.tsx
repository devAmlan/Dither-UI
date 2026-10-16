import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { AnalyticsBlocksPage } from '@/pages/blocks/analytics-blocks'

export const Route = createFileRoute('/docs/blocks/analytics-blocks')({ head: () => buildBlockHead('analytics-blocks'), component: AnalyticsBlocksPage })
