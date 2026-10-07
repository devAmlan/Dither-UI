import { createFileRoute } from '@tanstack/react-router'
import { CardBlocksPage } from '@/pages/blocks/card-blocks'

export const Route = createFileRoute('/docs/blocks/card-blocks_/$sub')({
  component: CardBlocksPage,
})
