import { createFileRoute } from '@tanstack/react-router'
import { EmptyStateBlocksPage } from '@/pages/blocks/empty-state-blocks'

export const Route = createFileRoute('/docs/blocks/empty-state-blocks')({ component: EmptyStateBlocksPage })
