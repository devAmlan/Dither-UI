import { createFileRoute } from '@tanstack/react-router'
import { ListBlocksPage } from '@/pages/blocks/list-blocks'

export const Route = createFileRoute('/docs/blocks/list-blocks')({ component: ListBlocksPage })
