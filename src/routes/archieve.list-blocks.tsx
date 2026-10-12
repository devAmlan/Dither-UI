import { createFileRoute } from '@tanstack/react-router'
import { ListBlocksPage } from '@/pages/archieve/list-blocks'

export const Route = createFileRoute('/archieve/list-blocks')({ component: ListBlocksPage })
