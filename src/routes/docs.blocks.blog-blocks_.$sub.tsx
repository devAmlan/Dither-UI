import { createFileRoute } from '@tanstack/react-router'
import { BlogBlocksPage } from '@/pages/blocks/blog-blocks'

export const Route = createFileRoute('/docs/blocks/blog-blocks_/$sub')({
  component: BlogBlocksPage,
})
