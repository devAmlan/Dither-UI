import { createFileRoute } from '@tanstack/react-router'
import { SearchBlocksPage } from '@/pages/blocks/search-blocks'

export const Route = createFileRoute('/docs/blocks/search-blocks_/$sub')({
  component: SearchBlocksPage,
})
