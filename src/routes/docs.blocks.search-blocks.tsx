import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { SearchBlocksPage } from '@/pages/blocks/search-blocks'

export const Route = createFileRoute('/docs/blocks/search-blocks')({ head: () => buildBlockHead('search-blocks'), component: SearchBlocksPage })
