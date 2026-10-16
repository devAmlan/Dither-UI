import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { EmptyStateBlocksPage } from '@/pages/blocks/empty-state-blocks'

export const Route = createFileRoute('/docs/blocks/empty-state-blocks')({ head: () => buildBlockHead('empty-state-blocks'), component: EmptyStateBlocksPage })
