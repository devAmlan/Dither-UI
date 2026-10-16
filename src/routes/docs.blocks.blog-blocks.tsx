import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { BlogBlocksPage } from '@/pages/blocks/blog-blocks'

export const Route = createFileRoute('/docs/blocks/blog-blocks')({ head: () => buildBlockHead('blog-blocks'), component: BlogBlocksPage })
