import { createFileRoute } from '@tanstack/react-router'
import { buildBlockHead } from '@/lib/block-seo'
import { CardBlocksPage } from '@/pages/blocks/card-blocks'

export const Route = createFileRoute('/docs/blocks/card-blocks')({ head: () => buildBlockHead('card-blocks'), component: CardBlocksPage })
